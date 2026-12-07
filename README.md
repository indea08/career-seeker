# Career Seeker

## Project Status

- [x] Phase 1 - Project planning and requirements
- [x] Phase 2 - UI/UX design
- [x] Phase 3 - Development environment setup
- [x] Phase 4 - Git and GitHub source control
- [x] Phase 5 - MySQL database development
- [x] Phase 6 - Node.js backend development
- [x] Phase 7 - REST API development
- [x] Phase 8 - Vue.js frontend development
- [x] Phase 9 - Frontend and backend integration
- [x] Phase 10 - Application functionality
- [x] Phase 11 - Application testing
- [x] Phase 12 - Azure database deployment
- [x] Phase 13 - Cloud application deployment (Render)
- [x] Phase 14 - CI/CD pipeline configuration
- [x] Phase 15 - Final documentation

## Project Overview

Career Seeker is a web application hosted on the Render cloud platform that assists graduate students with tracking and managing job applications. It provides a centralized place for recording employment opportunities, monitoring application statuses, and comparing salaries.

## User Story

As a recent graduate student, I want to track job applications I submit so that I can stay organized and monitor my application progress, as well as compare opportunities. I’d like to be able to sort applications by date, application status, salary expectations, and add, update, or delete application records.

## Individual User Stories

US-01
As a user, I want to view all my job applications.

US-02
As a user, I want to add new job applications to maintain a record of what applications I submitted.

US-03
As a user, I want to update existing applications to reflect changes in the application status.

US-04
As a user, I want to delete applications that are no longer applicable.

US-05
As a user, I want to sort applications from newest to oldest and vice versa.

US-06
As a user, I want to filter applications by status so I can monitor progress.

US-07
As a user,I want to filter applications by expected salary.

## UI/UX Design

The initial website layout was designed in Figma.

![Career Seeker Wireframe](docs/screenshots/career-seeker-wireframe.png)

## Deployment

Career Seeker is deployed using Render for the application hosting and Microsft Azure for database hosting.

-Live Application URL: https://career-seeker.onrender.com/
-GitHub Repository URL: https://github.com/indea08/career-seeker
-Application Hosting: Render Web Service
-Database Hosting: Azure Database for MySQL Flexible Server

Azure App Service was originally selected for application hosting, however, because of an issue due to subscription quota restrictions, Render was selected as an alternate cloud hosting provider.

The Vue.js frontend is built and served through the Express backend. The backend connects to the Azure MySQL database.

## Deployment Testing

The following was testing in the cloud environment:

-Application and database health endpoints
-Creating, reading, updating, and deleting applications
-Sorting applications by date
-Filtering applications by status and salary
-Public HTTPS accessibility

## Technology Stack

| Component | Technology |
| --------- | ---------- |

| Frontend Framework | Vue.js |
| Frontend Styling | Bootstrap and CSS |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MySQL |
| API | REST API |
| Source Control | Git and GitHub |
| Cloud Hosting | Render Web Service |
| Cloud Database | Azure Database for MySQL Flexible Server |
| CI/CD | GitHub Actions|
| UI/UX Design | Figma |
| API Testing | Postman |
| Development Environment | Visual Studio Code |

### Database Documentation

- [Database Schema Script](database/schema.sql)
- [Sample Data Script](database/seed.sql)
- [Database Design](docs/database-design.md)
- [Database Testing](docs/database-testing.md)

### Database Screenshots

#### Table Structure

![Database Table Structure](docs/screenshots/mysql-table-structure.png)

#### Service Account Permissions

![Service Account Permissions](docs/screenshots/mysql-service-account-permissions.png)

#### Sample Application Records

![Application Records](docs/screenshots/mysql-application-records.png)

## Azure Database Deployment

The MySQL database was deplioyed to Azure Database for MySQL Flexible Server.

- Region: East US
- MySQL Version: 8.0
- Computer Tier: Burstable B1ms
- Database: career_seeker_db
- Storage: 20 GiB

### Azure Database Records

![Azure MySQL Records](docs/screenshots/azure-mysql-application-records.png)

## Backend Development

The Career Seeker backend is built using Node.js and Express.

## Backend Testing

The backend was tested using Node.js and Postman to verify availablity and database connectivity.

### Backend Development Evidence

#### MySQL Backend Connection

![MySQL Backend Connection](docs/screenshots/mysql-backend-connection.png)

#### Express Server Startup

![Express Server Startup](docs/screenshots/express-server-running.png)

#### Application Health Check

![Application Health](docs/screenshots/postman-application-health.png)

#### Database Health Check

![Database Health](docs/screenshots/postman-database-health.png)

## API Endpoints

The Career Seeker API uses Node.js and Express to perform CRUD operations against the MySQL database.

All four CRUD operations were successfully tested using Postman and MySQL Workbench.

| Method | Endpoint              | Purpose               |
| ------ | --------------------- | --------------------- |
| GET    | /api/applications     | Retrieve applications |
| POST   | /api/applications     | Add an application    |
| PUT    | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## Frontend Development

The Career Seeker frontend was developed using Vue.js, Vite, Bootsrap, and some custom CSS.

## Functional Testing

All CRUD operations and the frontend production build were successfully tested.

## CI/CD Pipeline

Career Seeker uses GitHub Actions to automate the application build and deployment process.

Workflow file: .github/workflows/deploy.yml
