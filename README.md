# Habit Tracker - Full Stack Application

A modern, responsive web application for tracking and monitoring daily habits with real-time progress visualization.

## Features

✅ **Create Habits** - Add new habits with name, description, and daily goals  
✅ **Track Progress** - Update progress percentage with visual sliders  
✅ **Mark Complete** - Toggle habits as complete/incomplete  
✅ **Edit Habits** - Modify habit details  
✅ **Delete Habits** - Remove habits from tracking  
✅ **Daily Progress** - View overall completion percentage and stats  
✅ **Progress Bars** - Visual representation of progress for each habit  
✅ **Auto-Refresh** - Dashboard updates every 5 seconds  
✅ **Responsive Design** - Works on desktop and mobile devices  
✅ **REST API** - Full-featured backend API  

## Tech Stack

### Backend
- Spring Boot 3.2
- Java 17
- MySQL 8
- Spring Data JPA
- Hibernate ORM
- Maven

### Frontend
- React 18
- Functional Components & Hooks
- Axios HTTP Client
- CSS3
- Node.js & npm

## Quick Start

### Prerequisites
- Java 17+
- Maven 3.8.1+
- MySQL 8.0+
- Node.js 16+

### Setup

**1. Database Setup**
```sql
CREATE DATABASE habittracker_db;
```

**2. Backend (Terminal 1)**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend runs on `http://localhost:8080`

**3. Frontend (Terminal 2)**
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

## Project Structure

```
habittracker/
├── backend/              # Spring Boot application
│   ├── src/main/java/com/habittracker/
│   │   ├── controller/   # REST API endpoints
│   │   ├── service/      # Business logic
│   │   ├── repository/   # Database access
│   │   ├── entity/       # JPA entities
│   │   └── dto/          # Data transfer objects
│   ├── pom.xml          # Maven dependencies
│   └── resources/        # Configuration files
│
└── frontend/             # React application
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── pages/        # Page components
    │   ├── services/     # API integration
    │   └── App.jsx       # Root component
    └── package.json      # npm dependencies
```

## API Endpoints

### Habits
- `POST /api/habits` - Create new habit
- `GET /api/habits/today` - Get today's habits
- `GET /api/habits/date?date=YYYY-MM-DD` - Get habits by date
- `GET /api/habits/{id}` - Get specific habit
- `PUT /api/habits/{id}` - Update habit
- `PUT /api/habits/{id}/progress` - Update progress
- `PUT /api/habits/{id}/complete` - Mark as complete
- `PUT /api/habits/{id}/incomplete` - Mark as incomplete
- `DELETE /api/habits/{id}` - Delete habit

### Progress
- `GET /api/habits/progress/today` - Get today's progress
- `GET /api/habits/progress/date?date=YYYY-MM-DD` - Get progress by date

## Database Schema

### Habits Table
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

## Usage

1. **Add a Habit** - Fill the form and click "Add Habit"
2. **Update Progress** - Use the slider to set completion percentage
3. **Mark Complete** - Click the circle button to toggle completion
4. **Edit** - Click "Edit" to modify habit details
5. **Delete** - Click "Delete" to remove a habit
6. **View Progress** - Check the daily progress card for overall stats

## Example Habits to Track

- 📚 Reading (30 minutes)
- 💪 Workout (1 hour)
- 🧘 Meditation (10 minutes)
- 💻 Coding Practice (2 hours)
- 📔 Journaling (15 minutes)
- 💧 Drink Water (2 liters)
- 😴 Sleep Tracking (8 hours)
- 🏃 Yoga (30 minutes)

## Configuration

### Backend (`application.properties`)
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/habittracker_db
spring.datasource.username=root
spring.datasource.password=root
server.port=8080
```

### Frontend (`HabitService.js`)
```javascript
const API_BASE_URL = 'http://localhost:8080/api/habits';
```

## Development

### Run Tests
```bash
cd backend
mvn test
```

### Build Production
```bash
# Backend
cd backend
mvn clean package

# Frontend
cd frontend
npm run build
```

## Troubleshooting

**Port Already in Use**
- React: `npm start -- --port 3001`
- Spring Boot: Change `server.port` in `application.properties`

**MySQL Connection Error**
- Ensure MySQL is running
- Check credentials in `application.properties`
- Verify database exists: `SHOW DATABASES;`

**Frontend Can't Connect to Backend**
- Verify backend is running on port 8080
- Check CORS is enabled
- Verify API_BASE_URL in `HabitService.js`

## Performance

- Automatic refresh every 5 seconds
- Optimized database queries
- Lazy loading of components
- Efficient state management

## Future Enhancements

- User authentication
- Habit streak tracking
- Analytics dashboard
- Historical data analysis
- Push notifications
- Mobile app
- Dark mode
- Habit categories

## License

Open source - Available for educational and personal use

## Support

For detailed setup instructions, see [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)

---

**Start building your daily habits today! 🎯✨**
