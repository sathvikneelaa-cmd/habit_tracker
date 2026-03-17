# Quick Reference Guide - Habit Tracker

## Running the Application

### Terminal 1 - Start Backend (Spring Boot)
```powershell
cd backend
mvn spring-boot:run
```
✅ Backend: http://localhost:8080

### Terminal 2 - Start Frontend (React)
```powershell
cd frontend
npm start
```
✅ Frontend: http://localhost:3000

---

## API Quick Test

### Test in Browser
```
http://localhost:8080/api/habits/today
```

### Test with curl (PowerShell)
```powershell
# Get today's habits
curl -X GET http://localhost:8080/api/habits/today

# Get today's progress
curl -X GET http://localhost:8080/api/habits/progress/today
```

---

## Key Database Queries

### Check if table exists
```sql
USE habittracker_db;
SHOW TABLES;
```

### View all habits
```sql
SELECT * FROM habits;
```

### Check today's habits
```sql
SELECT * FROM habits WHERE date = CURDATE();
```

### Count completed habits today
```sql
SELECT COUNT(*) FROM habits WHERE date = CURDATE() AND completed = TRUE;
```

### Delete all data (for testing)
```sql
TRUNCATE TABLE habits;
```

---

## Component Hierarchy

```
App
└── Dashboard
    ├── DailyProgressCard
    ├── HabitForm
    └── HabitCard (repeated for each habit)
        ├── ProgressBar
        └── Buttons (Complete, Edit, Delete)
```

---

## Common Tasks

### Clear Terminal Output
```powershell
Clear-Host
```

### View running processes
```powershell
Get-Process | Where-Object {$_.Name -like "*java*" -or $_.Name -like "*node*"}
```

### Kill a process (if port is stuck)
```powershell
Get-Process java | Stop-Process
Get-Process node | Stop-Process
```

---

## File Locations

| File | Path |
|------|------|
| Backend Main | `backend/src/main/java/com/habittracker/HabitTrackerApplication.java` |
| Frontend App | `frontend/src/App.jsx` |
| API Config | `frontend/src/services/HabitService.js` |
| Database Config | `backend/src/main/resources/application.properties` |
| Dashboard | `frontend/src/pages/Dashboard.jsx` |

---

## REST API Examples

### Create Habit
```bash
curl -X POST http://localhost:8080/api/habits \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Reading",
    "description": "Read a book",
    "dailyGoal": "30 minutes"
  }'
```

### Update Progress
```bash
curl -X PUT http://localhost:8080/api/habits/1/progress \
  -H "Content-Type: application/json" \
  -d '{"progress": 75}'
```

### Mark as Complete
```bash
curl -X PUT http://localhost:8080/api/habits/1/complete
```

### Delete Habit
```bash
curl -X DELETE http://localhost:8080/api/habits/1
```

---

## Debugging Tips

### Check Backend Logs
- Look for `Started HabitTrackerApplication` message
- Check for SQL errors in console
- Verify CORS configuration is loaded

### Check Frontend Errors
- Open Browser DevTools (F12)
- Check Console tab for JavaScript errors
- Check Network tab to see API calls

### Common Errors

**"No route to host"** → Backend not running
**"CORS error"** → Check @CrossOrigin annotation
**"Connection refused"** → MySQL not running
**"Table doesn't exist"** → Wait for Hibernate to create it on first run

---

## First Run Checklist

- [ ] Java 17+ installed (`java -version`)
- [ ] Maven 3.8+ installed (`mvn -version`)
- [ ] MySQL running and accessible
- [ ] Node.js 16+ installed (`node -v`)
- [ ] Backend runs: `mvn spring-boot:run`
- [ ] Frontend runs: `npm start`
- [ ] Browser shows Habit Tracker dashboard
- [ ] Can create a habit
- [ ] Backend API returns data

---

## Ports & URLs

| Service | Port | URL |
|---------|------|-----|
| Backend | 8080 | http://localhost:8080 |
| Frontend | 3000 | http://localhost:3000 |
| MySQL | 3306 | localhost:3306 |
| API Base | 8080 | http://localhost:8080/api/habits |

---

## Feature Status

| Feature | Status |
|---------|--------|
| Create Habit | ✅ Complete |
| Read Habits | ✅ Complete |
| Update Progress | ✅ Complete |
| Mark Complete | ✅ Complete |
| Edit Habit | ✅ Complete |
| Delete Habit | ✅ Complete |
| Daily Progress | ✅ Complete |
| Auto-Refresh | ✅ Complete |
| Responsive UI | ✅ Complete |
| Error Handling | ✅ Complete |

---

## Performance Notes

- Refreshes every 5 seconds
- Uses HTTP caching where applicable
- Optimized database queries with indexes
- Efficient React rendering with functional components

---

## Need Help?

1. Check SETUP_INSTRUCTIONS.md for detailed setup
2. Check README.md for project overview
3. Check backend logs for API errors
4. Check browser console for frontend errors
5. Verify database credentials in application.properties

---

**Last Updated:** February 2026
**Version:** 1.0.0
