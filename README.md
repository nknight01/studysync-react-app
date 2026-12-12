# StudySync

StudySync is a full-stack college study planner designed to help students organize their coursework, manage assignments, and track their academic progress. The goal of StudySync is to give students a simple and convenient way to stay on top of their academic responsibilities.

## Features

- Create an individual student account.
- Log in and log out.
- Create, view, edit, and delete assignments.
- Organize assignments by course and due date.
- Mark assignments as complete or incomplete.
- Filter assignments by completion status.
- Track overall assignment progress.
- Save assignments in a persistent database.
- Protect individual student accounts and assignments.
- Responsive design for desktop and mobile devices.

## Technologies Used

### Frontend
- React
- JavaScript
- Vite
- React Router
- CSS

### Backend
- Node.js
- Express
- JSON Web Tokens (JWT)
- bcryptjs

### Database
- PostgreSQL
- Neon

## Running the Application Locally

### Requirements

- Node.js
- npm
- PostgreSQL database connection

### Frontend Setup

From the main project folder, run:

    npm install
    npm run dev

Open the local URL displayed in the terminal.

### Backend Setup

Open a separate terminal and run:

    cd backend
    npm install

Create a .env file inside the backend folder with the following environment variables:

    PORT=3000
    DATABASE_URL=your_database_connection_string
    JWT_SECRET=your_secure_random_secret

Initialize the database tables:

    node setup-db.js

Start the backend:

    npm start

The backend runs locally on port 3000.

Actual database credentials and authentication secrets should never be committed to GitHub.

## Application Routes

| Route | Purpose |
|---|---|
| / | Homepage |
| /register | Create an account |
| /login | Log in |
| /items | Assignment dashboard |
| /items/new | Create an assignment |
| /items/:id | View assignment details |
| /items/:id/edit | Edit an assignment |

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register an account |
| POST | /api/auth/login | Authenticate a user |
| POST | /api/auth/logout | Handle logout |
| GET | /api/auth/me | Verify authentication |
| GET | /api/assignments | Retrieve assignments |
| POST | /api/assignments | Create an assignment |
| GET | /api/assignments/:id | Retrieve one assignment |
| PATCH | /api/assignments/:id | Update an assignment |
| DELETE | /api/assignments/:id | Delete an assignment |

## Authentication and Security

StudySync uses JSON Web Tokens for authentication and bcryptjs to securely hash user passwords. Protected backend routes require a valid authentication token. Each user can only access assignments associated with their own account.

Logging out removes the authentication token from the browser. Previously issued tokens expire after one hour.

## Testing

The following features were manually tested successfully:

- Account registration
- Duplicate account prevention
- Valid and invalid login attempts
- Logout functionality
- Protected routes
- Assignment creation
- Assignment viewing
- Assignment editing
- Assignment deletion
- Assignment completion tracking
- Assignment filtering
- Database persistence after refreshing
- Prevention of unauthorized assignment access
- Production frontend build

## Deployment

StudySync is deployed and publicly accessible using the following services:

- Frontend: [Vercel](https://studysync-react-app.vercel.app)
- Backend: [Render](https://studysync-backend-2tx7.onrender.com)
- Database: Neon PostgreSQL

### Live Application

https://studysync-react-app.vercel.app

### Production Testing

All production tests were completed successfully, including registration, login, logout, assignment management, protected routes, and database persistence.

### Hosting Limitations

The backend is hosted using Render's free hosting plan. The server may become inactive when it is not being used. As a result, the first request or login attempt may take longer than usual.

Live application links will be added after deployment.

## Future Improvements

- Calendar integration
- Assignment reminders
- Study session scheduling
- Academic goal tracking
- Password recovery

## Project Planning

The original project requirements, architecture, and development plan are available in [PROJECT_PLAN.md](PROJECT_PLAN.md).

## Conclusion

StudySync was developed as a final project for Application Development II. Throughout the development process, the application grew from a basic React website into a functional full-stack application with authentication, database integration, and assignment management.

This project helped me better understand how frontend development, backend development, and database management work together. It also provided valuable experience with troubleshooting, testing, security, and version control through GitHub.