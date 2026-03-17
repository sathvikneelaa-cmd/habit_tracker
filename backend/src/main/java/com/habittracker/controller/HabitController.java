package com.habittracker.controller;

import com.habittracker.dto.DailyProgressDTO;
import com.habittracker.dto.HabitDTO;
import com.habittracker.service.HabitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/habits")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3002", "http://localhost:3001"})
public class HabitController {

    @Autowired
    private HabitService habitService;

    // Create a new habit
    @PostMapping
    public ResponseEntity<HabitDTO> createHabit(@RequestBody HabitDTO habitDTO) {
        HabitDTO createdHabit = habitService.createHabit(habitDTO);
        return new ResponseEntity<>(createdHabit, HttpStatus.CREATED);
    }

    // Get all habits for today
    @GetMapping("/today")
    public ResponseEntity<List<HabitDTO>> getTodayHabits() {
        List<HabitDTO> habits = habitService.getTodayHabits();
        return new ResponseEntity<>(habits, HttpStatus.OK);
    }

    // Get habits for a specific date
    @GetMapping("/date")
    public ResponseEntity<List<HabitDTO>> getHabitsByDate(
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<HabitDTO> habits = habitService.getHabitsByDate(date);
        return new ResponseEntity<>(habits, HttpStatus.OK);
    }

    // Get a habit by ID
    @GetMapping("/{id}")
    public ResponseEntity<HabitDTO> getHabitById(@PathVariable("id") Long id) {
        HabitDTO habit = habitService.getHabitById(id);
        return new ResponseEntity<>(habit, HttpStatus.OK);
    }

    // Update progress of a habit
    @PutMapping("/{id}/progress")
    public ResponseEntity<HabitDTO> updateProgress(
            @PathVariable("id") Long id,
            @RequestBody Map<String, Double> request) {
        Double progress = request.get("progress");
        HabitDTO updatedHabit = habitService.updateProgress(id, progress);
        return new ResponseEntity<>(updatedHabit, HttpStatus.OK);
    }

    // Mark habit as completed
    @PutMapping("/{id}/complete")
    public ResponseEntity<HabitDTO> markAsCompleted(@PathVariable("id") Long id) {
        HabitDTO updatedHabit = habitService.markAsCompleted(id);
        return new ResponseEntity<>(updatedHabit, HttpStatus.OK);
    }

    // Mark habit as incomplete
    @PutMapping("/{id}/incomplete")
    public ResponseEntity<HabitDTO> markAsIncomplete(@PathVariable("id") Long id) {
        HabitDTO updatedHabit = habitService.markAsIncomplete(id);
        return new ResponseEntity<>(updatedHabit, HttpStatus.OK);
    }

    // Update a habit
    @PutMapping("/{id}")
    public ResponseEntity<HabitDTO> updateHabit(
            @PathVariable("id") Long id,
            @RequestBody HabitDTO habitDTO) {
        HabitDTO updatedHabit = habitService.updateHabit(id, habitDTO);
        return new ResponseEntity<>(updatedHabit, HttpStatus.OK);
    }

    // Delete a habit
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteHabit(@PathVariable Long id) {
        habitService.deleteHabit(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Habit deleted successfully");
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // Get daily progress for today
    @GetMapping("/progress/today")
    public ResponseEntity<DailyProgressDTO> getTodayProgress() {
        DailyProgressDTO progress = habitService.getTodayProgress();
        return new ResponseEntity<>(progress, HttpStatus.OK);
    }

    // Get daily progress for a specific date
    @GetMapping("/progress/date")
    public ResponseEntity<DailyProgressDTO> getProgressByDate(
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        DailyProgressDTO progress = habitService.getProgressByDate(date);
        return new ResponseEntity<>(progress, HttpStatus.OK);
    }

}
