import React, { useState } from 'react';
import './HabitForm.css';
import HabitService from '../services/HabitService';

const HabitForm = ({ onHabitCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    dailyGoal: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Habit name is required');
      return;
    }

    setLoading(true);
    try {
      const response = await HabitService.createHabit(formData);
      onHabitCreated(response.data);
      setFormData({
        name: '',
        description: '',
        dailyGoal: ''
      });
    } catch (err) {
      setError('Error creating habit. Please try again.');
      console.error('Error creating habit:', err);
    }
    setLoading(false);
  };

  return (
    <div className="habit-form-container">
      <h2>Add New Habit</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="habit-form">
        <div className="form-group">
          <label htmlFor="name">Habit Name *</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Reading, Workout, Meditation"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Optional: Add details about this habit"
            rows={3}
            disabled={loading}
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="dailyGoal">Daily Goal</label>
          <input
            id="dailyGoal"
            type="text"
            name="dailyGoal"
            value={formData.dailyGoal}
            onChange={handleChange}
            placeholder="e.g., 30 minutes, 2 liters, 10 pages"
            disabled={loading}
          />
        </div>

        <button 
          type="submit" 
          className="btn-submit"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Habit'}
        </button>
      </form>
    </div>
  );
};

export default HabitForm;
