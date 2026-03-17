# Habit Tracker - Full Stack Application Setup Guide

## Project Overview

This is a full-stack Habit Tracker application where users can create, track, and monitor their daily habits with progress visualization.

**Tech Stack:**
- **Backend:** Spring Boot 3.2, Java 17, MySQL 8
- **Frontend:** React 18, Axios, CSS3
- **Database:** MySQL with JPA/Hibernate

---

## Project Structure

```
habittracker/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/habittracker/
│   │   │   │   ├── HabitTrackerApplication.java (Main Entry Point)
│   │   │   │   ├── controller/
│   │   │   │   │   └── HabitController.java (REST API Endpoints)
│   │   │   │   ├── service/
│   │   │   │   │   └── HabitService.java (Business Logic)
│   │   │   │   ├── repository/
│   │   │   │   │   └── HabitRepository.java (Database Access)
│   │   │   │   ├── entity/
│   │   │   │   │   └── Habit.java (JPA Entity)
│   │   │   │   └── dto/
│   │   │   │       ├── HabitDTO.java
│   │   │   │       └── DailyProgressDTO.java
│   │   │   └── resources/
│   │   │       └── application.properties (Configuration)
│   │   └── test/
│   ├── pom.xml (Maven Dependencies)
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── HabitForm.jsx (Add Habit Form)
    │   │   ├── HabitForm.css
    │   │   ├── HabitCard.jsx (Individual Habit Card)
    │   │   ├── HabitCard.css
    │   │   ├── ProgressBar.jsx (Visual Progress Bar)
    │   │   ├── ProgressBar.css
    │   │   ├── DailyProgressCard.jsx (Daily Progress Summary)
    │   │   └── DailyProgressCard.css
    │   ├── services/
    │   │   └── HabitService.js (Axios API Integration)
    │   ├── pages/
    │   │   ├── Dashboard.jsx (Main Page)
    │   │   └── Dashboard.css
    │   ├── App.jsx (Root Component)
    │   ├── App.css
    │   ├── index.js (Entry Point)
    │   └── index.css
    ├── public/
    │   └── index.html
    ├── package.json (Node Dependencies)
    ├── .gitignore
    └── README.md
```

---

## Prerequisites

Before starting, ensure you have the following installed:

1. **Java Development Kit (JDK) 17 or higher**
   - Download from: https://www.oracle.com/java/technologies/downloads/
   - Verify: `java -version`

2. **Maven 3.8.1 or higher**
   - Download from: https://maven.apache.org/download.cgi
   - Verify: `mvn -version`

3. **MySQL 8.0 or higher**
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Verify: `mysql --version`

4. **Node.js 16 or higher**
   - Download from: https://nodejs.org/
   - Verify: `node -v` and `npm -v`

5. **Git (Optional but recommended)**
   - Download from: https://git-scm.com/

---

## Step-by-Step Setup Instructions

### PART 1: Database Setup

#### Step 1: Create MySQL Database

1. Open MySQL Command Line Client or use MySQL Workbench
2. Run the following SQL commands:

```sql
-- Create database
CREATE DATABASE habittracker_db;

-- Select the database
USE habittracker_db;

-- You can optionally create a dedicated user
CREATE USER 'habituser'@'localhost' IDENTIFIED BY 'habitpass';
GRANT ALL PRIVILEGES ON habittracker_db.* TO 'habituser'@'localhost';
FLUSH PRIVILEGES;
```

3. Verify the database was created:
```sql
SHOW DATABASES;
```

**Note:** The JPA configuration in `application.properties` is set to `spring.jpa.hibernate.ddl-auto=update`, which means Hibernate will automatically create/update the table schema on first run.

---

### PART 2: Backend Setup (Spring Boot)

#### Step 2: Navigate to Backend Directory

```powershell
cd c:\Users\Neelarishkesh\OneDrive\Desktop\habittracker\backend
```

#### Step 3: Update Database Credentials (if needed)

Open `src/main/resources/application.properties` and update if you used different credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/habittracker_db
spring.datasource.username=root          # Change if different
spring.datasource.password=root          # Change if different
```

#### Step 4: Build the Project

```powershell
mvn clean install
```

This command will:
- Download all Maven dependencies
- Compile the Java code
- Create a JAR file in the `target/` directory

**Expected Output:** `BUILD SUCCESS`

#### Step 5: Run the Backend Server

```powershell
mvn spring-boot:run
```

**Expected Output:**
```
Started HabitTrackerApplication in X.XXX seconds
```

The backend will be running on `http://localhost:8080`

**Verify the API is working:** Open your browser and visit:
- `http://localhost:8080/api/habits/today` - Should return `[]` (empty array initially)

---

### PART 3: Frontend Setup (React)

#### Step 6: Navigate to Frontend Directory

Open a **NEW** terminal/PowerShell window and navigate to:

```powershell
cd c:\Users\Neelarishkesh\OneDrive\Desktop\habittracker\frontend
```

#### Step 7: Install Node Dependencies

```powershell
npm install
```

This will install all packages listed in `package.json`:
- react
- react-dom
- axios

**Expected Output:** You'll see a list of installed packages and `added X packages`

#### Step 8: Run the Frontend Development Server

```powershell
npm start
```

**Expected Output:**
```
On Your Network: http://localhost:3000
```

The application will automatically open in your default browser at `http://localhost:3000`

---

## API Endpoints Reference

### Base URL: `http://localhost:8080/api/habits`

#### 1. Create a New Habit
```
POST /api/habits
Content-Type: application/json

{
  "name": "Reading",
  "description": "Read a book",
  "dailyGoal": "30 minutes"
}
```

#### 2. Get Today's Habits
```
GET /api/habits/today
```

#### 3. Get Habits by Date
```
GET /api/habits/date?date=2026-02-24
```

#### 4. Get Specific Habit
```
GET /api/habits/{id}
```

#### 5. Update Habit Progress
```
PUT /api/habits/{id}/progress
Content-Type: application/json

{
  "progress": 75
}
```

#### 6. Mark Habit as Completed
```
PUT /api/habits/{id}/complete
```

#### 7. Mark Habit as Incomplete
```
PUT /api/habits/{id}/incomplete
```

#### 8. Update Entire Habit
```
PUT /api/habits/{id}
Content-Type: application/json

{
  "name": "Reading",
  "description": "Read a book",
  "dailyGoal": "45 minutes",
  "currentProgress": 50,
  "completed": false
}
```

#### 9. Delete a Habit
```
DELETE /api/habits/{id}
```

#### 10. Get Today's Progress
```
GET /api/habits/progress/today
```

Response:
```json
{
  "totalHabits": 5,
  "completedHabits": 3,
  "completionPercentage": 60.0
}
```

#### 11. Get Progress by Date
```
GET /api/habits/progress/date?date=2026-02-24
```

---

## Features Overview

### 1. **Add New Habit**
- Fill in habit name (required), description, and daily goal
- Click "Add Habit" button
- Habit will appear in the list immediately

### 2. **Track Progress**
- Use the slider to update progress percentage (0-100%)
- Progress bar updates in real-time
- Visual feedback with color changes

### 3. **Mark as Completed**
- Click the circle button (○) to mark habit as complete
- Button changes to checkmark (✓) and turns blue
- Completed status is saved

### 4. **Edit Habit**
- Click "Edit" button on habit card
- Modify name, description, or goal
- Click "Save" to confirm changes

### 5. **Delete Habit**
- Click "Delete" button
- Confirmation dialog appears
- Habit is removed from the list

### 6. **View Daily Progress**
- See total habits and completed count
- View overall completion percentage
- Visual progress bar showing daily completion rate
- Auto-refreshes every 5 seconds

---

## Testing the Application

### Test Scenario 1: Create and Track a Habit

1. **Create Reading Habit:**
   - Name: `Reading`
   - Description: `Read a book`
   - Daily Goal: `30 minutes`

2. **Update Progress:**
   - Move slider to 50%
   - Check progress bar updates

3. **Mark as Complete:**
   - Click the circle button
   - Verify it shows checkmark and turns blue
   - Check daily progress updates to 20% (1/5)

### Test Scenario 2: Create Multiple Habits and Monitor Progress

1. Create 5 different habits:
   - Reading (30 min)
   - Workout (1 hour)
   - Meditation (10 min)
   - Coding Practice (1 hour)
   - Journaling (15 min)

2. Complete different habits and watch progress percentage update

3. Verify the daily progress card shows correct statistics

### Test Scenario 3: Edit and Delete

1. Edit an existing habit (change the daily goal)
2. Delete a habit and watch the progress recalculate

---

## Troubleshooting

### Issue: "Failed to load habits. Please check if the backend is running."

**Solution:**
1. Verify backend is running: `http://localhost:8080/api/habits/today`
2. Check backend console for errors
3. Ensure CORS is enabled (it is in HabitController)
4. Verify port 8080 is not in use

### Issue: MySQL Connection Error

**Solution:**
1. Ensure MySQL is running
2. Check credentials in `application.properties`
3. Verify database `habittracker_db` exists
4. Check firewall is not blocking port 3306

### Issue: "npm WARN deprecated" messages during npm install

**Solution:**
This is normal. These are warnings about older package versions. The application will still work fine.

### Issue: Port 3000 or 8080 already in use

**Solution:**
- For React: `npm start -- --port 3001`
- For Spring Boot: Change `server.port` in application.properties

### Issue: Habit table doesn't exist in database

**Solution:**
On first run, Hibernate will automatically create the `habits` table. Check:
1. Backend console shows table creation
2. Query: `SHOW TABLES;` in MySQL

---

## Environment Variables

### Backend (application.properties)
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/habittracker_db
spring.datasource.username=root
spring.datasource.password=root
server.port=8080
spring.jpa.hibernate.ddl-auto=update
```

### Frontend (HabitService.js)
```javascript
const API_BASE_URL = 'http://localhost:8080/api/habits';
```

To change ports or database credentials, edit these files accordingly.

---

## Building for Production

### Backend

```powershell
cd backend
mvn clean package
java -jar target/habit-tracker-1.0.0.jar
```

### Frontend

```powershell
cd frontend
npm run build
```

This creates a `build/` folder with optimized production files.

---

## Key Technologies & Concepts

### Backend
- **Spring Boot:** Modern Java framework for building REST APIs
- **JPA/Hibernate:** ORM (Object-Relational Mapping) for database operations
- **MySQL:** Relational database for persistent storage
- **REST API:** Standard HTTP methods (GET, POST, PUT, DELETE)
- **CORS:** Allows frontend to communicate with backend

### Frontend
- **React Hooks:** useState, useEffect for state and side effects
- **Functional Components:** Modern React approach
- **Axios:** Promise-based HTTP client
- **CSS3:** Gradients, flexbox, responsive design

---

## Additional Notes

1. **Auto-Refresh:** The dashboard automatically refreshes every 5 seconds
2. **Local Storage:** Data is persistent in MySQL database
3. **Date Handling:** The application currently shows today's habits and progress
4. **Input Validation:** Basic validation is present on form submission

---

## Support & Resources

- **Spring Boot Docs:** https://spring.io/projects/spring-boot
- **React Docs:** https://react.dev/
- **MySQL Docs:** https://dev.mysql.com/doc/
- **Axios Docs:** https://axios-http.com/docs/intro

---

## Next Steps (Optional Enhancements)

1. **Authentication:** Add user login/signup
2. **Streak Tracking:** Track consecutive days of habit completion
3. **Analytics:** View habit history and trends over time
4. **Notifications:** Browser notifications for habit reminders
5. **Mobile App:** Convert to React Native app
6. **Dark Mode:** Add theme switcher
7. **Habit Categories:** Organize habits by categories
8. **Notes:** Add daily notes for each habit

---

## License

This project is open source and available for personal and educational use.

---

**Happy Habit Tracking! 🎯**
