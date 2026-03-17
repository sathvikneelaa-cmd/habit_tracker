import React, { useState } from 'react';
import './HabitCard.css';
import ProgressBar from './ProgressBar';
import HabitService from '../services/HabitService';

const HabitCard = ({ habit, onUpdateHabit, onDeleteHabit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedHabit, setEditedHabit] = useState(habit);
  const [isLoadingProgress, setIsLoadingProgress] = useState(false);

  const handleProgressChange = async (e) => {
    const newProgress = parseFloat(e.target.value);
    setIsLoadingProgress(true);
    try {
      const response = await HabitService.updateProgress(habit.id, newProgress);
      onUpdateHabit(response.data);
    } catch (error) {
      console.error('Error updating progress:', error);
    }
    setIsLoadingProgress(false);
  };

  const handleToggleComplete = async () => {
    try {
      // Clicking the circle will increment progress in chunks (e.g., +20%)
      // and mark the habit completed once it reaches 100%.
      const increment = 20;
      const newProgress = Math.min(100, (habit.currentProgress || 0) + increment);

      const response = await HabitService.updateProgress(habit.id, newProgress);
      onUpdateHabit(response.data);
    } catch (error) {
      console.error('Error updating habit progress:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      try {
        await HabitService.deleteHabit(habit.id);
        onDeleteHabit(habit.id);
      } catch (error) {
        console.error('Error deleting habit:', error);
      }
    }
  };

  const handleEditSave = async () => {
    try {
      const response = await HabitService.updateHabit(habit.id, editedHabit);
      onUpdateHabit(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating habit:', error);
    }
  };

  return (
    <div className={`habit-card ${habit.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="habit-edit-form">
          <input
            type="text"
            value={editedHabit.name}
            onChange={(e) => setEditedHabit({ ...editedHabit, name: e.target.value })}
            placeholder="Habit name"
          />
          <textarea
            value={editedHabit.description}
            onChange={(e) => setEditedHabit({ ...editedHabit, description: e.target.value })}
            placeholder="Description"
          />
          <input
            type="text"
            value={editedHabit.dailyGoal}
            onChange={(e) => setEditedHabit({ ...editedHabit, dailyGoal: e.target.value })}
            placeholder="Daily goal"
          />
          <div className="edit-buttons">
            <button onClick={handleEditSave} className="btn-save">Save</button>
            <button onClick={() => { setIsEditing(false); setEditedHabit(habit); }} className="btn-cancel">Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <div className="habit-header">
            <h3>{habit.name}</h3>
            <button
              className={`btn-complete ${habit.completed ? 'active' : ''}`}
              onClick={handleToggleComplete}
              title={habit.completed ? 'Habit completed ✅' : 'Click to add progress'}
            >
              {habit.completed ? '✓' : '○'}
            </button>
          </div>
          
          {habit.description && (
            <p className="habit-description">{habit.description}</p>
          )}

          <div className="habit-goal">
            <strong>Goal:</strong> {habit.dailyGoal}
          </div>

          <div className="habit-progress-section">
            <label htmlFor={`progress-${habit.id}`}>Progress: {habit.currentProgress}%</label>
            <input
              id={`progress-${habit.id}`}
              type="range"
              min="0"
              max="100"
              value={habit.currentProgress}
              onChange={handleProgressChange}
              disabled={isLoadingProgress}
              className="progress-slider"
            />
            <ProgressBar percentage={habit.currentProgress} />
          </div>

          <div className="habit-actions">
            <button onClick={() => setIsEditing(true)} className="btn-edit">Edit</button>
            <button onClick={handleDelete} className="btn-delete">Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default HabitCard;
