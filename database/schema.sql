-- Create the database
CREATE DATABASE IF NOT EXISTS career_seeker_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_0900_ai_ci;

-- Select the database
USE career_seeker_db;

-- Create the applications table
CREATE TABLE IF NOT EXISTS applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(150) NOT NULL,
    job_title VARCHAR(150) NOT NULL,
    date_applied DATE NOT NULL,
    expected_salary DECIMAL(12,2),
    status VARCHAR(30) NOT NULL DEFAULT 'Applied',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_salary
        CHECK (expected_salary >= 0),

    CONSTRAINT chk_status
        CHECK (status IN (
            'Applied',
            'Under Review',
            'Interview',
            'Offer Received',
            'Rejected',
            'Withdrawn'
        ))
) ENGINE=InnoDB;
