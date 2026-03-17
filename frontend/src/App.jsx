import React, { useState, useEffect } from 'react';
import './App.css';

// Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.error('Error:', error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', textAlign: 'center', color: 'red' }}>
          <h1>⚠️ Error Loading App</h1>
          <p>Check F12 console for details</p>
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Login
function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin({ email, name: email.split('@')[0] });
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '400px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
      }}>
        <h1 style={{ textAlign: 'center', color: '#667eea', margin: '0 0 30px 0' }}>🎯 Habit Tracker</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '16px',
              border: '2px solid #e0e0e0',
              borderRadius: '6px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '20px',
              border: '2px solid #e0e0e0',
              borderRadius: '6px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
            required
          />
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Sign In
          </button>
          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: '#999' }}>
            Demo: any email & password
          </p>
        </form>
      </div>
    </div>
  );
}

// Dashboard
function Dashboard({ user, onLogout }) {
  const [habits, setHabits] = useState([]);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newHabitName, setNewHabitName] = useState('');
  const [calendarData, setCalendarData] = useState(null);

  useEffect(() => {
    fetchHabitsAndProgress();
    fetchCalendarData();
  }, []);

  const fetchCalendarData = async () => {
    try {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();
      
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const daysInMonth = lastDay.getDate();
      const startingDayOfWeek = firstDay.getDay(); // 0 is Sunday
      
      const dates = [];
      for(let i=1; i<=daysInMonth; i++) {
        const dStr = `${year}-${String(month+1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        dates.push(dStr);
      }
      
      const promises = dates.map(date => 
        fetch(`http://localhost:8080/api/habits/progress/date?date=${date}`)
          .then(res => res.ok ? res.json() : null)
          .then(data => ({
            date,
            pct: data ? data.completionPercentage : 0,
            hasHabits: data ? data.totalHabits > 0 : false
          }))
          .catch(() => ({ date, pct: 0, hasHabits: false }))
      );
      
      const results = await Promise.all(promises);
      setCalendarData({
        daysInMonth,
        startingDayOfWeek,
        results
      });
    } catch (err) {
      console.error('Error fetching calendar', err);
    }
  };

  const fetchHabitsAndProgress = async () => {
    try {
      setLoading(true);
      setError('');
      // get habits
      const resp = await fetch('http://localhost:8080/api/habits/today');
      if (!resp.ok) throw new Error(`API Error: ${resp.status}`);
      const data = await resp.json();
      setHabits(Array.isArray(data) ? data : []);
      // get progress
      const progResp = await fetch('http://localhost:8080/api/habits/progress/today');
      if (progResp.ok) {
        const progData = await progResp.json();
        setProgress(progData);
      } else {
        console.warn('Progress fetch failed with', progResp.status);
        setProgress(null);
      }
    } catch (err) {
      setError(`Error: ${err.message}`);
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const addHabit = async (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;

    try {
      const response = await fetch('http://localhost:8080/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newHabitName,
          description: 'New habit',
          dailyGoal: 'Complete daily'
        })
      });
      if (!response.ok) throw new Error('Failed to create habit');
      const newHabit = await response.json();
      setHabits([...habits, newHabit]);
      setNewHabitName('');
    } catch (err) {
      setError(`Error creating habit: ${err.message}`);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 20px'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: '0 0 10px 0' }}>🎯 Habit Tracker</h1>
            <p style={{ margin: '0', opacity: 0.95 }}>Track your daily habits</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: '0 0 10px 0', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
              {calendarData && (
                <span style={{ 
                  background: 'rgba(255, 213, 79, 0.2)', 
                  padding: '4px 8px', 
                  borderRadius: '12px', 
                  color: '#ffd54f', 
                  fontWeight: 'bold', 
                  marginRight: '12px',
                  border: '1px solid rgba(255, 213, 79, 0.5)'
                }}>
                  🪙 {calendarData.results.filter(d => d.pct === 100).length * 10}
                </span>
              )}
              <span>👤 {user?.name}</span>
            </p>
            <button
              onClick={onLogout}
              style={{
                padding: '8px 16px',
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.4)',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600'
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        {error && (
          <div style={{
            background: '#ffebee',
            color: '#c62828',
            padding: '16px',
            borderRadius: '8px',
            marginBottom: '20px',
            borderLeft: '4px solid #c62828'
          }}>
            ⚠️ {error}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' }}>
          {!loading && progress && (
            <div style={{
              background: 'white',
              padding: '24px',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <h3 style={{ margin: '0 0 16px 0', fontSize: '18px' }}>Today's Progress</h3>
              <p style={{ margin: '0 0 16px 0', fontSize: '15px' }}>
                Completed <strong>{progress.completedHabits}</strong> of <strong>{progress.totalHabits}</strong> habits
              </p>
              <div style={{
                width: '100%',
                backgroundColor: '#e0e0e0',
                borderRadius: '8px',
                height: '24px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                position: 'relative'
              }}>
                <div style={{
                  width: `${progress.completionPercentage}%`,
                  background: 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)',
                  height: '100%',
                  transition: 'width 0.5s ease-in-out'
                }} />
                <span style={{
                  position: 'absolute',
                  width: '100%',
                  textAlign: 'center',
                  fontSize: '13px',
                  color: progress.completionPercentage > 50 ? 'white' : '#333',
                  fontWeight: 'bold',
                  textShadow: progress.completionPercentage > 50 ? '0 1px 2px rgba(0,0,0,0.4)' : 'none'
                }}>
                  {progress.completionPercentage}% done
                </span>
              </div>
            </div>
          )}

          {!loading && calendarData && (
            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 style={{ margin: '0', fontSize: '16px' }}>This Month</h3>
                <div style={{ 
                  background: '#fff8e1', 
                  padding: '4px 10px', 
                  borderRadius: '12px', 
                  fontSize: '13px', 
                  fontWeight: 'bold', 
                  color: '#f57f17',
                  border: '1px solid #ffe082'
                }}>
                  🪙 Earned: {calendarData.results.filter(d => d.pct === 100).length * 10}
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '8px',
                textAlign: 'center',
                fontSize: '11px',
                fontWeight: 'bold',
                color: '#888',
                marginBottom: '8px'
              }}>
                <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '8px'
              }}>
                {Array.from({ length: calendarData.startingDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} style={{ aspectRatio: '1' }} />
                ))}
                
                {calendarData.results.map(day => {
                  let bgColor = '#ebedf0'; // no habits
                  if (day.hasHabits) {
                    // Hue from 0 (Red) to 120 (Green)
                    const hue = Math.round((day.pct / 100) * 120);
                    bgColor = `hsl(${hue}, 80%, 45%)`;
                  }
                  const d = new Date(day.date);
                  const dayStr = d.getDate();
                  
                  return (
                    <div key={day.date} 
                      title={`${day.date}: ${day.hasHabits ? day.pct + '% done' : 'No habits'}`}
                      style={{
                        aspectRatio: '1',
                        borderRadius: '6px',
                        backgroundColor: bgColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: day.hasHabits ? 'white' : '#999',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        border: '1px solid rgba(0,0,0,0.05)',
                        textShadow: day.hasHabits ? '0 1px 2px rgba(0,0,0,0.5)' : 'none'
                      }}>
                      {dayStr}
                    </div>
                  )
                })}
              </div>
              <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', fontSize: '11px', color: '#666' }}>
                <span style={{ marginRight: '6px' }}>0%</span>
                <div style={{ width: '40px', height: '6px', background: 'linear-gradient(to right, hsl(0, 80%, 45%), hsl(60, 80%, 45%), hsl(120, 80%, 45%))', borderRadius: '3px' }} />
                <span style={{ marginLeft: '6px' }}>100%</span>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={addHabit} style={{
          background: 'white',
          padding: '24px',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <h2 style={{ marginTop: '0' }}>Add New Habit</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              placeholder="Habit name..."
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              style={{
                flex: 1,
                padding: '12px',
                border: '2px solid #e0e0e0',
                borderRadius: '6px',
                fontSize: '14px'
              }}
            />
            <button
              type="submit"
              style={{
                padding: '12px 24px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Add
            </button>
          </div>
        </form>

        <div style={{ background: 'white', padding: '24px', borderRadius: '8px' }}>
          <h2 style={{ marginTop: '0' }}>Today's Habits ({habits.length})</h2>

          {loading && <p style={{ color: '#999' }}>⏳ Loading...</p>}

          {!loading && habits.length === 0 && (
            <p style={{ color: '#999' }}>📝 No habits yet. Create one above!</p>
          )}

          {!loading && habits.length > 0 && (
            <div>
              {habits.map((habit) => (
                <div
                  key={habit.id}
                  style={{
                    background: '#f9f9f9',
                    padding: '16px',
                    borderRadius: '6px',
                    marginBottom: '12px',
                    borderLeft: `4px solid ${habit.completed ? '#4caf50' : '#667eea'}`
                  }}
                >
                  <h3 style={{ margin: '0 0 4px 0' }}>
                    {habit.completed ? '✅' : '⭕'} {habit.name}
                  </h3>
                  <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>
                    Goal: {habit.dailyGoal} | Progress: {habit.currentProgress}/{habit.dailyGoal}
                  </p>
                  <button
                    onClick={async () => {
                      try {
                        const url = `http://localhost:8080/api/habits/${habit.id}/${habit.completed ? 'incomplete' : 'complete'}`;
                        const resp = await fetch(url, { method: 'PUT' });
                        if (resp.ok) {
                          const updated = await resp.json();
                          setHabits(habits.map(h => h.id === updated.id ? updated : h));
                          // refresh progress
                          const pResp = await fetch('http://localhost:8080/api/habits/progress/today');
                          if (pResp.ok) setProgress(await pResp.json());
                          fetchCalendarData();
                        }
                      } catch (e) {
                        console.error('Toggle complete error', e);
                      }
                    }}
                    style={{
                      marginTop: '8px',
                      padding: '6px 12px',
                      background: habit.completed ? '#ff8a80' : '#4caf50',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    {habit.completed ? 'Mark Incomplete' : 'Mark Complete'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Main App
function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <ErrorBoundary>
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </ErrorBoundary>
  );
}

export default App;
