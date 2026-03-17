package com.habittracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HabitDTO {

    private Long id;
    private String name;
    private String description;
    private String dailyGoal;
    private Double currentProgress;
    private LocalDate date;
    private Boolean completed;
    private LocalDate createdAt;

}
