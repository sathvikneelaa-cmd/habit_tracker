package com.habittracker.service;

import com.habittracker.dto.DailyProgressDTO;
import com.habittracker.dto.HabitDTO;
import com.habittracker.entity.Habit;
import com.habittracker.repository.HabitRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class HabitService {

    @Autowired
    private HabitRepository habitRepository;

    // Create a new habit
    public HabitDTO createHabit(HabitDTO habitDTO) {
        Habit habit = new Habit();
        habit.setName(habitDTO.getName());
        habit.setDescription(habitDTO.getDescription());
        habit.setDailyGoal(habitDTO.getDailyGoal());
        habit.setCurrentProgress(0.0);
        habit.setDate(LocalDate.now());
        habit.setCompleted(false);

        Habit savedHabit = habitRepository.save(habit);
        return convertToDTO(savedHabit);
    }

    // Get all habits for today
    public List<HabitDTO> getTodayHabits() {
        return habitRepository.findByDate(LocalDate.now())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Get all habits for a specific date
    public List<HabitDTO> getHabitsByDate(LocalDate date) {
        return habitRepository.findByDate(date)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Get a habit by ID
    public HabitDTO getHabitById(Long id) {
        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habit not found with id: " + id));
        return convertToDTO(habit);
    }

    // Update habit progress
    public HabitDTO updateProgress(Long id, Double progress) {
        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habit not found with id: " + id));

        // Clamp progress between 0 and 100 and update completion status
        double clampedProgress = Math.max(0.0, Math.min(100.0, progress));
        habit.setCurrentProgress(clampedProgress);
        habit.setCompleted(clampedProgress >= 100.0);

        Habit updatedHabit = habitRepository.save(habit);
        return convertToDTO(updatedHabit);
    }

    // Mark habit as completed
    public HabitDTO markAsCompleted(Long id) {
        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habit not found with id: " + id));
        habit.setCompleted(true);
        habit.setCurrentProgress(100.0);
        Habit updatedHabit = habitRepository.save(habit);
        return convertToDTO(updatedHabit);
    }

    // Mark habit as incomplete
    public HabitDTO markAsIncomplete(Long id) {
        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habit not found with id: " + id));
        habit.setCompleted(false);
        habit.setCurrentProgress(0.0);
        Habit updatedHabit = habitRepository.save(habit);
        return convertToDTO(updatedHabit);
    }

    // Update an entire habit
    public HabitDTO updateHabit(Long id, HabitDTO habitDTO) {
        Habit habit = habitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Habit not found with id: " + id));
        habit.setName(habitDTO.getName());
        habit.setDescription(habitDTO.getDescription());
        habit.setDailyGoal(habitDTO.getDailyGoal());
        habit.setCurrentProgress(habitDTO.getCurrentProgress());
        habit.setCompleted(habitDTO.getCompleted());

        Habit updatedHabit = habitRepository.save(habit);
        return convertToDTO(updatedHabit);
    }

    // Delete a habit
    public void deleteHabit(Long id) {
        if (!habitRepository.existsById(id)) {
            throw new RuntimeException("Habit not found with id: " + id);
        }
        habitRepository.deleteById(id);
    }

    // Get daily progress for today
    public DailyProgressDTO getTodayProgress() {
        return getProgressByDate(LocalDate.now());
    }

    // Get daily progress for a specific date
    public DailyProgressDTO getProgressByDate(LocalDate date) {
        List<Habit> allHabits = habitRepository.findByDate(date);
        List<Habit> completedHabits = habitRepository.findByDateAndCompleted(date, true);

        Integer totalHabits = allHabits.size();
        Integer completedCount = completedHabits.size();

        // Compute the overall average progress (0-100) across all habits.
        double averageProgress = 0.0;
        if (totalHabits > 0) {
            double sumProgress = allHabits.stream()
                    .mapToDouble(Habit::getCurrentProgress)
                    .sum();
            averageProgress = sumProgress / totalHabits;
        }

        return new DailyProgressDTO(
                totalHabits,
                completedCount,
                Math.round(averageProgress * 100.0) / 100.0
        );
    }

    // Convert Habit entity to HabitDTO
    private HabitDTO convertToDTO(Habit habit) {
        HabitDTO dto = new HabitDTO();
        dto.setId(habit.getId());
        dto.setName(habit.getName());
        dto.setDescription(habit.getDescription());
        dto.setDailyGoal(habit.getDailyGoal());
        dto.setCurrentProgress(habit.getCurrentProgress());
        dto.setDate(habit.getDate());
        dto.setCompleted(habit.getCompleted());
        dto.setCreatedAt(habit.getCreatedAt());
        return dto;
    }

}
