import React from 'react';
import './DailyProgressCard.css';

const DailyProgressCard = ({ progress }) => {
  if (!progress) {
    return (
      <div className="daily-progress-card loading">
        <p>Loading progress data...</p>
      </div>
    );
  }

  const { totalHabits, completedHabits, completionPercentage } = progress;

  return (
    <div className="daily-progress-card">
      <h2>Today's Progress</h2>
      
      <div className="progress-stats">
        <div className="stat">
          <div className="stat-label">Habits Completed</div>
          <div className="stat-value">{completedHabits}/{totalHabits}</div>
        </div>
        
        <div className="stat">
          <div className="stat-label">Avg. Daily Progress</div>
          <div className="stat-value">{completionPercentage}%</div>
        </div>
      </div>

      <div className="overall-progress-container">
        <div className="progress-bar-label">Daily Progress</div>
        <div className="overall-progress-bar">
          <div
            className="overall-progress-fill"
            style={{ width: `${completionPercentage}%` }}
          >
            <span className="overall-progress-fill-text">{completionPercentage}%</span>
          </div>
        </div>
        <div className="progress-text">{completionPercentage}% Complete</div>
      </div>

      {totalHabits === 0 && (
        <div className="no-habits-message">
          No habits for today yet. Add one to get started!
        </div>
      )}
    </div>
  );
};

export default DailyProgressCard;
