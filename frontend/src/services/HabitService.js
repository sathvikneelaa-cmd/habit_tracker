import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/habits';

const HabitService = {
  // Create a new habit
  createHabit: (habitData) => {
    return axios.post(API_BASE_URL, habitData);
  },

  // Get all habits for today
  getTodayHabits: () => {
    return axios.get(`${API_BASE_URL}/today`);
  },

  // Get habits for a specific date
  getHabitsByDate: (date) => {
    return axios.get(`${API_BASE_URL}/date`, {
      params: { date }
    });
  },

  // Get a specific habit by ID
  getHabitById: (id) => {
    return axios.get(`${API_BASE_URL}/${id}`);
  },

  // Update habit progress
  updateProgress: (id, progress) => {
    return axios.put(`${API_BASE_URL}/${id}/progress`, { progress });
  },

  // Mark habit as completed
  markAsCompleted: (id) => {
    return axios.put(`${API_BASE_URL}/${id}/complete`);
  },

  // Mark habit as incomplete
  markAsIncomplete: (id) => {
    return axios.put(`${API_BASE_URL}/${id}/incomplete`);
  },

  // Update a habit
  updateHabit: (id, habitData) => {
    return axios.put(`${API_BASE_URL}/${id}`, habitData);
  },

  // Delete a habit
  deleteHabit: (id) => {
    return axios.delete(`${API_BASE_URL}/${id}`);
  },

  // Get daily progress for today
  getTodayProgress: () => {
    return axios.get(`${API_BASE_URL}/progress/today`);
  },

  // Get daily progress for a specific date
  getProgressByDate: (date) => {
    return axios.get(`${API_BASE_URL}/progress/date`, {
      params: { date }
    });
  }
};

export default HabitService;
