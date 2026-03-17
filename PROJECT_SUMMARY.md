# 🎯 Habit Tracker - Full Stack Application

A complete, production-ready full-stack Habit Tracker application built with modern technologies.

## ✨ What You Get

This is a **complete, fully functional** habit tracking system with:

### Backend (Spring Boot)
- ✅ Complete REST API with 11 endpoints
- ✅ MySQL database with JPA/Hibernate ORM
- ✅ Layered architecture (Controller → Service → Repository)
- ✅ CORS enabled for frontend communication
- ✅ Input validation and error handling
- ✅ Auto-creating database tables on startup

### Frontend (React)
- ✅ Modern React 18 with Functional Components
- ✅ Hooks-based state management (useState, useEffect)
- ✅ Axios HTTP client integration
- ✅ 4 reusable components
- ✅ Beautiful responsive CSS design
- ✅ Real-time progress visualization
- ✅ Auto-refresh every 5 seconds

### Features
- ✅ Create, Read, Update, Delete (CRUD) operations
- ✅ Progress tracking with visual sliders
- ✅ Daily progress percentage calculation
- ✅ Mark habits as complete/incomplete
- ✅ Edit habit details
- ✅ Real-time dashboard updates
- ✅ Responsive design for all screen sizes

---

## 📁 Project Structure

```
habittracker/
├── backend/
│   ├── src/main/java/com/habittracker/
│   │   ├── HabitTrackerApplication.java          (Main Entry Point)
│   │   ├── controller/
│   │   │   └── HabitController.java              (11 REST API endpoints)
│   │   ├── service/
│   │   │   └── HabitService.java                 (Business Logic)
│   │   ├── repository/
│   │   │   └── HabitRepository.java              (Database Queries)
│   │   ├── entity/
│   │   │   └── Habit.java                        (JPA Entity)
│   │   └── dto/
│   │       ├── HabitDTO.java                     (Data Transfer Object)
│   │       └── DailyProgressDTO.java             (Progress DTO)
│   ├── src/main/resources/
│   │   └── application.properties                (Configuration)
│   └── pom.xml                                   (Maven Dependencies)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── HabitForm.jsx                     (Add Habit Form)
│   │   │   ├── HabitCard.jsx                     (Habit Display Card)
│   │   │   ├── ProgressBar.jsx                   (Visual Progress Bar)
│   │   │   ├── DailyProgressCard.jsx             (Daily Stats Card)
│   │   │   └── *.css files                       (Component Styling)
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx                     (Main Dashboard)
│   │   │   └── Dashboard.css
│   │   ├── services/
│   │   │   └── HabitService.js                   (Axios API Integration)
│   │   ├── App.jsx                               (Root Component)
│   │   └── index.js                              (Entry Point)
│   ├── public/
│   │   └── index.html
│   └── package.json
│
├── SETUP_INSTRUCTIONS.md                         (Detailed Setup Guide)
├── QUICK_REFERENCE.md                            (Quick Command Reference)
├── database-setup.sql                            (Optional Database Script)
└── README.md                                     (This file)
```

---

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Java 17+
- Maven 3.8+
- MySQL 8.0+
- Node.js 16+

### 1️⃣ Create Database
```sql
CREATE DATABASE habittracker_db;
```

### 2️⃣ Start Backend (Terminal 1)
```bash
cd backend
mvn spring-boot:run
```
📍 Runs on: http://localhost:8080

### 3️⃣ Start Frontend (Terminal 2)
```bash
cd frontend
npm install
npm start
```
📍 Opens: http://localhost:3000

### That's it! 🎉

---

## 📖 Detailed Documentation

For complete setup instructions, see: **[SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)**

For quick commands, see: **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)**

---

## 🎯 Core Features Explained

### 1. Add New Habit
```javascript
POST /api/habits
{
  "name": "Reading",
  "description": "Read a book",
  "dailyGoal": "30 minutes"
}
```
Creates a new habit tracked for today.

### 2. Track Progress
```javascript
PUT /api/habits/{id}/progress
{"progress": 75}  // 0-100%
```
Update progress with visual slider in UI.

### 3. Mark as Complete
```javascript
PUT /api/habits/{id}/complete
```
Toggle habit completion status.

### 4. View Daily Progress
```javascript
GET /api/habits/progress/today
```
Returns:
```json
{
  "totalHabits": 5,
  "completedHabits": 3,
  "completionPercentage": 60.0
}
```

### 5. Edit Habits
Click "Edit" on any habit card to modify details.

### 6. Delete Habits
Click "Delete" to remove a habit (with confirmation).

---

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/habits` | Create new habit |
| GET | `/api/habits/today` | Get today's habits |
| GET | `/api/habits/date?date=...` | Get habits by date |
| GET | `/api/habits/{id}` | Get specific habit |
| PUT | `/api/habits/{id}` | Update entire habit |
| PUT | `/api/habits/{id}/progress` | Update progress |
| PUT | `/api/habits/{id}/complete` | Mark as complete |
| PUT | `/api/habits/{id}/incomplete` | Mark as incomplete |
| DELETE | `/api/habits/{id}` | Delete habit |
| GET | `/api/habits/progress/today` | Get daily progress |
| GET | `/api/habits/progress/date?date=...` | Get progress by date |

---

## 💾 Database Schema

### Habits Table (Auto-created by Hibernate)

```sql
CREATE TABLE habits (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    daily_goal VARCHAR(255) NOT NULL,
    current_progress DOUBLE NOT NULL,
    date DATE NOT NULL,
    completed BOOLEAN NOT NULL,
    created_at DATE NOT NULL
);
```

---

## 🛠️ Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Spring Boot | 3.2.0 | Web Framework |
| Java | 17 | Language |
| MySQL | 8.0+ | Database |
| Hibernate | Latest | ORM |
| Maven | 3.8+ | Build Tool |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| Axios | 1.6.0 | HTTP Client |
| CSS3 | Latest | Styling |
| Node.js | 16+ | Runtime |
| npm | 8+ | Package Manager |

---

## 📱 UI Components

### DailyProgressCard
Shows overall daily statistics:
- Total habits count
- Completed habits count
- Completion percentage
- Visual progress bar

### HabitForm
Form to create new habits:
- Habit name (required)
- Description (optional)
- Daily goal (optional)

### HabitCard
Individual habit display:
- Habit name and description
- Progress slider
- Visual progress bar
- Complete/Incomplete toggle
- Edit button
- Delete button

### ProgressBar
Visual progress indicator:
- Color changes based on completion
- Smooth animations
- Responsive width

---

## 🎨 Styling Features

- **Modern Gradient Background:** Purple to pink gradient header
- **Responsive Cards:** Clean card-based layout
- **Progress Bars:** Animated progress visualization
- **Color Coded:**
  - Green: Normal progress
  - Blue: Completed habits
  - Orange: Edit button
  - Red: Delete button
- **Smooth Animations:** Transitions on hover and updates
- **Mobile Friendly:** Adapts to all screen sizes

---

## 🔄 Auto-Refresh Mechanism

The dashboard automatically refreshes every 5 seconds:
```javascript
useEffect(() => {
  const interval = setInterval(fetchHabitsAndProgress, 5000);
  return () => clearInterval(interval);
}, []);
```

This ensures real-time updates without manual refresh.

---

## ✅ Testing Checklist

- [ ] Backend starts: `mvn spring-boot:run`
- [ ] Frontend starts: `npm start`
- [ ] Can access: http://localhost:3000
- [ ] Create habit works
- [ ] Update progress works
- [ ] Mark complete works
- [ ] Edit works
- [ ] Delete works
- [ ] Daily progress updates

---

## 🐛 Troubleshooting

### Backend Won't Start
1. Check Java 17+: `java -version`
2. Check Maven: `mvn -version`
3. Check MySQL is running
4. Check port 8080 is free

### Frontend Won't Start
1. Check Node.js: `node -v`
2. Check npm: `npm -v`
3. Run `npm install` first
4. Check port 3000 is free

### Can't Connect Frontend to Backend
1. Verify backend running: http://localhost:8080/api/habits/today
2. Check CORS enabled in HabitController
3. Check API_BASE_URL in HabitService.js

### Database Issues
1. Create database: `CREATE DATABASE habittracker_db;`
2. Check credentials in application.properties
3. Verify MySQL is running

---

## 📚 Example Habits to Track

Ideas to get started:
- 📚 **Reading** - 30 minutes
- 💪 **Workout** - 1 hour
- 🧘 **Meditation** - 10 minutes
- 💻 **Coding Practice** - 2 hours
- 📔 **Journaling** - 15 minutes
- 💧 **Drink Water** - 2 liters
- 😴 **Sleep Tracking** - 8 hours
- 🏃 **Yoga** - 30 minutes

---

## 🔐 Security Notes

- CORS enabled for localhost:3000 only
- Input validation on all endpoints
- SQL injection protected via JPA
- No sensitive data hardcoded

---

## 📈 Performance

- Efficient database queries with indexed columns
- Lazy loading in React components
- Auto-refresh prevents stale data
- Optimized CSS with no unnecessary renders

---

## 🚢 Production Deployment

### Build Backend
```bash
cd backend
mvn clean package
java -jar target/habit-tracker-1.0.0.jar
```

### Build Frontend
```bash
cd frontend
npm run build
```
Creates optimized production build in `build/` folder.

---

## 🎓 Learning Outcomes

By using this project, you'll learn:

**Backend:**
- Spring Boot architecture
- REST API design
- JPA/Hibernate ORM
- Database design
- Layered architecture
- CORS configuration

**Frontend:**
- React Hooks (useState, useEffect)
- Axios HTTP requests
- Component composition
- State management
- CSS Flexbox & Grid
- Responsive design

---

## 📝 File Descriptions

| File | Purpose |
|------|---------|
| application.properties | Database and server config |
| HabitTrackerApplication.java | Spring Boot entry point |
| HabitController.java | API endpoints (11 routes) |
| HabitService.java | Business logic and calculations |
| HabitRepository.java | Database queries |
| Habit.java | Hibernate JPA entity |
| HabitDTO.java | Data transfer object |
| HabitService.js | Axios API wrapper |
| Dashboard.jsx | Main React component |
| HabitCard.jsx | Individual habit display |
| HabitForm.jsx | Create habit form |
| App.jsx | Root React component |

---

## 🤝 Contributing

This is a complete project. Feel free to enhance it with:
- User authentication
- Streak tracking
- Analytics dashboard
- Mobile app
- Dark mode
- Database backups

---

## 📞 Support

1. **Setup Issues:** See SETUP_INSTRUCTIONS.md
2. **Quick Help:** See QUICK_REFERENCE.md
3. **API Reference:** See REST API Endpoints section
4. **Errors:** Check backend/frontend console logs

---

## 📄 License

Open source - Available for educational and personal use.

---

## 🎉 Ready to Get Started?

1. Read [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)
2. Follow the Quick Start section above
3. Create your first habit!

---

**Version:** 1.0.0  
**Last Updated:** February 2026  
**Status:** ✅ Production Ready

---

**Happy Habit Tracking! 🎯✨**

For questions, refer to the detailed documentation files included in this project.
