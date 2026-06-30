
# Course Task Manager

This is a full-stack academic tracking application designed to help students manage their courses, assignments, and grades in one place. Users can create courses, add assignments with due dates and weight values, and automatically calculate their current and projected grades.


## Screenshots

![Dashboard](screenshots/dashboard.png)

![Course Page](screenshots/course-page.png)

![Calendar](screenshots/calendar.png)

![Login/Register Page](screenshots/login-register.png)


## Features

- Course Management
  - Create, edit, and delete courses
  - View all courses from a clean dashboard
- Assignment tracking
  - Add, edit, and delete assignments
  - Set assignment names, due dates, weight, and grades
  - Mark assignments as completed
- Automatic Grade Calculation
  - Automatically calculate course averages and cumulative average based on completed assignments
- Target Grade Calculator
  - Enter a desired final grade
  - Instantly calculate the grade needed to achieve inputted desired grade
- Assignment Calendar
  - View assignments in a monthly Calendar
  - Easily identify upcoming deadlines
  - Colour-coded assignment status
- User authentication
  - Secure account registration
  - Login/logout functionality
  - Password visibility toggle
  - Validation for usernames and passwords
- Persistent data storage


 
## Tech Stack

**Frontend:** React, JavaScript, CSS, React Router, Axios

**Backend:** FastAPI, SQLAlchemy, Pydantic

**Database:** PostgreSQL

**Other Tools:** Axios, JWT Authentication, FontAwesome


## Installation

Clone the project:
```bash
  git clone https://github.com/ashleyramsey/course-task-manager.git
```

Backend setup:
```bash
  cd backend
  pip install -r requirements.txt
```

Frontend setup:
```bash
  cd frontend
  npm install
```
## Run Locally

Start backend:
```bash
  cd backend
  uvicorn main:app --reload
```

Start frontend:
```bash
  cd frontend
  npm run dev
```


## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

- `API_KEY`: Used for signing authentication tokens (JWT)

- `ALGORITHHM`: Encryption algorithm used for JWT (e.g., HS256)

- `DATABASE_URL`: Connection string for PostgreSQL database
## Authors

- [@ashleyramsey](https://github.com/ashleyramsey)

