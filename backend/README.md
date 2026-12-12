# StudySync

StudySync is a full-stack college study planner designed to help students organize their coursework, manage assignments, and track their academic progress. The goal is to provide students with a simple and convenient way to stay on top of their academic responsibilities.

## Features

- Create an individual student account.
- Log in and log out.
- Create, view, edit, and delete assignments.
- Organize assignments by course and due date.
- Mark assignments as complete or incomplete.
- Filter assignments by completion status.
- Track overall assignment progress.
- Store assignments permanently in a database.
- Protect individual student accounts and assignments.
- Access the application on desktop and mobile devices.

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

Create a .env file inside the backend folder with the following variables:

    PORT=3000
    DATABASE_URL=your_database_connection_string
    JWT_SECRET=your_secure_random_secret

Initialize the database tables:

    node setup-db.js

Start the backend:

    npm start

The backend runs locally on port 3000.

Never commit actual environment variables or database credentials to GitHub.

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

StudySync uses JSON Web Tokens for authentication and bcryptjs to hash user passwords. Protected backend routes require a valid authentication token. Database queries restrict assignment access to the authenticated user.

Logging out removes the authentication token from the browser. Previously issued tokens expire after one hour.

## Testing

The following functionality was manually tested successfully:

- Account registration
- Duplicate account prevention
- Valid and invalid login attempts
- Logout
- Protected routes
- Assignment creation
- Assignment editing
- Assignment deletion
- Assignment completion tracking
- Assignment filtering
- Database persistence after refreshing
- Prevention of unauthorized assignment access
- Production frontend build

## Deployment

Planned deployment services:

- Frontend: Vercel
- Backend: Render
- Database: Neon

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

StudySync was developed as a final project for Application Development II. Throughout development, the application progressed from a basic React website into a full-stack application with authentication, database integration, and assignment management.

The project demonstrates how frontend development, backend development, and database management work together to create a functional application.