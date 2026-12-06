
# StudySync Backend

## Project Description
This is the backend authentication server for the StudySync React application.

## Technologies
- Node.js
- Express
- CORS
- bcryptjs
- JSON Web Tokens (JWT)
- dotenv

## Login API

**Endpoint:** POST /api/login

**Request Body:**
```json
{
  "email": "student@studysync.com",
  "password": "StudySync123!"
}
```

**Successful Status Code:** 200 OK

**Successful Response:** Returns a JWT authentication token and user information.

**Invalid Credentials:** 401 Unauthorized.

## Protected API

GET /api/me

Requires a valid Bearer token in the Authorization header.

- 200: Successful access
- 401: Missing, invalid, or expired token

## Authorization

GET /api/admin

- 200: Administrator access granted
- 401: User is not authenticated
- 403: Authenticated user does not have administrator permission

## Security Notes

- Passwords are hashed using bcryptjs.
- Authentication uses JWT tokens.
- The JWT secret is stored in the backend .env file.
- The .env file must never be committed to GitHub.
- Database passwords, server secrets, and private API keys must never be placed in public frontend code.
- The frontend sends the JWT using the Authorization Bearer header.

## Running the Backend

Install dependencies:

npm install

Start development server:

npm run dev

Backend address:

http://localhost:3000


## Demo Authentication Account

The backend uses a demonstration student account for testing authentication.

- Email: `student@studysync.com`
- Password: `StudySync123!`

The demo user is stored in memory and is not connected to a permanent user database.

## Logout Behavior

The frontend clears its authentication token and user information when the user logs out. The backend logout endpoint returns a successful logout message but does not revoke previously issued JWT tokens.

## Development Limitations

This project is designed for educational purposes. A production authentication system would require additional security measures, persistent user storage, stronger token management, and additional validation.