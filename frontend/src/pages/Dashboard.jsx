import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import HabitForm from '../components/HabitForm';
import HabitCard from '../components/HabitCard';
import DailyProgressCard from '../components/DailyProgressCard';
import HabitService from '../services/HabitService';

const Dashboard = ({ user, onLogout }) => {
  const [habits, setHabits] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch habits and progress on component mount
  useEffect(() => {
    fetchHabitsAndProgress();
    // Set up auto-refresh every 5 seconds
    const interval = setInterval(fetchHabitsAndProgress, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchHabitsAndProgress = async () => {
    try {
      setError('');
      console.log('Fetching habits from API...');
      const habitsResponse = await HabitService.getTodayHabits();
      console.log('Habits fetched:', habitsResponse.data);
      setHabits(habitsResponse.data || []);
      
      try {
        const progressResponse = await HabitService.getTodayProgress();
        console.log('Progress fetched:', progressResponse.data);
        setProgress(progressResponse.data);
      } catch (progressErr) {
        console.warn('Progress fetch failed (non-critical):', progressErr);
        setProgress(null);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Unknown error';
      setError(`Failed to load habits: ${errorMsg}`);
      console.error('Error fetching data:', err);
      setHabits([]);
    } finally {
      setLoading(false);
    }
  };

  const handleHabitCreated = (newHabit) => {
    setHabits([...habits, newHabit]);
    fetchHabitsAndProgress(); // Refresh progress
  };

  const handleUpdateHabit = (updatedHabit) => {
    setHabits(habits.map(h => h.id === updatedHabit.id ? updatedHabit : h));
    fetchHabitsAndProgress(); // Refresh progress
  };

  const handleDeleteHabit = (habitId) => {
    setHabits(habits.filter(h => h.id !== habitId));
    fetchHabitsAndProgress(); // Refresh progress
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>🎯 Habit Tracker</h1>
            <p>Track your daily habits and monitor your progress</p>
          </div>
          <div className="header-user">
            <span className="user-name">👤 {user?.name || 'User'}</span>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {!loading && <DailyProgressCard progress={progress} />}

        <HabitForm onHabitCreated={handleHabitCreated} />

        <div className="habits-section">
          <h2>
            Today's Habits {!loading && `(${habits.length})`}
          </h2>

          {loading && (
            <div className="loading-message">
              ⏳ Loading your habits...
            </div>
          )}
          
          {!loading && habits.length === 0 && (
            <div className="empty-state">
              <p>📝 No habits for today yet.</p>
              <p>Create your first habit to get started! ✨</p>
            </div>
          )}
          
          {!loading && habits.length > 0 && (
            <div className="habits-list">
              {habits.map(habit => {
                console.log('Rendering habit:', habit);
                return (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    onUpdateHabit={handleUpdateHabit}
                    onDeleteHabit={handleDeleteHabit}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
