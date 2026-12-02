# Career- Seeker- Database Design

## Overview

Career Seeker uses a MySQL database to store and manage job application records.

## Database Configuration

-Database System: MySQL
-Database Name: career_seeker_db
-Table Name: applications
-Local Database Host: localhost
-Database Port: 3306

## Supported Application Statuses

-Applied
-Under Review
-Interview
-Offer Received
-Rejected
-Withdrawn

## Database Schema

| Column          | Data Type     | Constraints                             |
| --------------- | ------------- | --------------------------------------- |
| id              | INT           | Primary Key, Auto Increment             |
| company_name    | VARCHAR(150)  | NOT NULL                                |
| job_title       | VARCHAR(150)  | NOT NULL                                |
| date_applied    | DATE          | NOT NULL                                |
| expected_salary | DECIMAL(12,2) | Nullable, Nonnegative                   |
| status          | VARCHAR(30)   | NOT NULL, Default Applied, Valid Status |
| created_at      | TIMESTAMP     | NOT NULL, Default Current Timestamp     |

## Database Operations

| Operation | SQL Command | HTTP Method |
| --------- | ----------- | ----------- |
| Create    | INSERT      | POST        |
| Read      | SELECT      | GET         |
| Update    | UPDATE      | PUT         |
| Delete    | DELETE      | DELETE      |
