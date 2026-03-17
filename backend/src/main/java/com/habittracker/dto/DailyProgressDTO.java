package com.habittracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DailyProgressDTO {

    private Integer totalHabits;
    private Integer completedHabits;
    private Double completionPercentage;

}
