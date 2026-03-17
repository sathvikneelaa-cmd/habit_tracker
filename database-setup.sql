-- Habit Tracker Database Setup Script
-- Run this script in MySQL to create the database and tables

-- Create the database
CREATE DATABASE IF NOT EXISTS habittracker_db;
USE habittracker_db;

-- The Habit table will be automatically created by Hibernate on first run
-- But if you want to create it manually, use this:

CREATE TABLE IF NOT EXISTS habits (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    daily_goal VARCHAR(255) NOT NULL,
    current_progress DOUBLE NOT NULL DEFAULT 0,
    date DATE NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATE NOT NULL,
    INDEX idx_date (date),
    INDEX idx_completed (completed),
    INDEX idx_date_completed (date, completed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Optional: Create a dedicated database user
-- Uncomment the lines below to create a separate user

-- CREATE USER IF NOT EXISTS 'habituser'@'localhost' IDENTIFIED BY 'habitpass123';
-- GRANT ALL PRIVILEGES ON habittracker_db.* TO 'habituser'@'localhost';
-- FLUSH PRIVILEGES;

-- Verify setup
SELECT 'Database setup complete!' AS message;
SHOW TABLES;
