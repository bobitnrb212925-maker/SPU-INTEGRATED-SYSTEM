# St. Paul's University Integrated Academic Workflow Management System

## Project Overview

The St. Paul's University Integrated Academic Workflow Management System is a web-based application designed to improve the management, submission, tracking, and approval of student academic requests.

The system provides a centralized platform where students can submit academic requests and authorized university staff can review and process them through different approval stages.

## Problem Statement

The traditional handling of academic requests may involve paperwork, emails, spreadsheets, and physical office visits. These processes can cause delays, difficulties tracking requests, and challenges managing approval records.

This system aims to improve the process through digital submission, centralized request management, and structured approval workflows.

## Main Objectives

- Digitize student academic request submission.
- Improve tracking of academic requests.
- Automate the approval process.
- Provide role-based access for university staff.
- Improve communication between students and university departments.
- Maintain organized academic request records.

## System Users

### Students
- Log in to the student portal.
- Submit academic requests.
- View request progress and status.
- Track approval decisions.

### System Administrator
- Access the staff dashboard.
- Review newly submitted requests.
- Forward requests to the Head of Department.
- Manage staff accounts.

### Head of Department (HOD)
- Review requests forwarded by the administrator.
- Approve and forward requests to the Dean.
- Reject or return requests where necessary.

### Dean
- Review requests received from the HOD.
- Approve and forward requests to the Academic Registrar.

### Academic Registrar
- Review requests at the final approval stage.
- Make the final approval or rejection decision.

## Main Features

- Student portal and staff portal.
- Secure login and role-based access.
- Academic request submission.
- Multi-stage approval workflow.
- Request status tracking.
- Staff dashboards and approval queues.
- Notifications.
- Centralized request records.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite database (better-sqlite3)

## Approval Workflow

Student Submission → System Administrator → Head of Department → Dean → Academic Registrar → Final Decision

## Project Structure

```text
SPU-INTEGRATED-SYSTEM/
│
├── BACKEND/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── database/
│   └── package.json
│
└── FRONTEND/
    ├── Student Portal
    ├── Staff Portal
    ├── Login Pages
    ├── Approval Pages
    └── Assets
```

## Installation and Setup

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open a terminal in the BACKEND directory.
4. Install the backend dependencies:

```bash
npm install
```

5. Start the backend server:

```bash
npm start
```

6. Open the frontend using the configured local development server or browser setup.

The backend is configured to run locally at:

```text
http://localhost:5000
```

## Project Purpose

This project is developed as an academic IT project for St. Paul's University. It demonstrates how information technology can support the digitization and management of academic administrative processes.

## Author

Developed as a university academic project at St. Paul's University.

