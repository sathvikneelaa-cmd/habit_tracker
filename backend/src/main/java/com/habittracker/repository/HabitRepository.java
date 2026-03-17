package com.habittracker.repository;

import com.habittracker.entity.Habit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface HabitRepository extends JpaRepository<Habit, Long> {

    // Find all habits for a specific date
    List<Habit> findByDate(LocalDate date);

    // Find completed habits for a specific date
    List<Habit> findByDateAndCompleted(LocalDate date, Boolean completed);

    // Find all habits sorted by date
    List<Habit> findAllByOrderByDateDesc();

}
