
# StudySync – Final Project Plan

## 1. Problem Statement and Target User

Being a college student can be overwhelming at times, especially when trying to balance assignments, classes, deadlines, and other responsibilities. It can be difficult to stay organized when assignments and due dates are spread across different platforms.

The purpose of StudySync is to give students one place where they can organize their assignments, keep track of deadlines, and see what work they still need to complete.

The main target audience for this application is college students who want a simple way to stay organized and manage their schoolwork.

## 2. MVP and Stretch Goals

### MVP Features

The main features I want to have working by the end of this project are:

- Allow users to create an account, log in, and log out.
- Allow users to create and view assignments.
- Allow users to edit and delete assignments.
- Allow users to mark assignments as completed.
- Save user and assignment information to a database.

### Stretch Goals

If I have extra time after completing the main features, I would like to add:

- A calendar that displays upcoming assignments.
- Reminders for upcoming deadlines.
- A dashboard that shows academic progress.
- The ability to create study groups with other students.
- A dark mode option.

These features are not required for the application to function and will only be added if time allows.

## 3. User Stories

### User Story 1

As a college student, I want to create and log into an account, so that I can access my personal assignments.

### User Story 2

As a college student, I want to add assignments with course names and due dates, so that I can stay organized.

### User Story 3

As a college student, I want to view my previously saved assignments, so that I know what work I need to complete.

### User Story 4

As a college student, I want to edit or delete assignments, so that I can make changes when needed.

### User Story 5

As a college student, I want to mark assignments as completed, so that I can keep track of my progress.

## 4. Acceptance Criteria

### User Story 1 – Creating an Account and Logging In

- Users can create an account with a valid email and password.
- Users cannot leave required fields blank.
- Users cannot create multiple accounts with the same email.
- An error message appears if the login information is incorrect.
- Users are taken to their dashboard after successfully logging in.
- Users must be logged in to access their assignments.
- Users can log out of their account.

### User Story 2 – Adding Assignments

- Users can enter an assignment name, course name, and due date.
- Users cannot submit an assignment if required information is missing.
- Invalid dates are not accepted.
- Information is checked on both the frontend and backend.
- The assignment is saved to the database.
- The new assignment appears on the user's dashboard.
- The assignment is saved under the correct user's account.

### User Story 3 – Viewing Assignments

- Users can see a list of their saved assignments.
- Each assignment displays its name, course, due date, and completion status.
- Assignments are still available after refreshing the page or logging back in.
- Users can only view assignments associated with their own account.
- The application displays a message if there are no assignments or if something goes wrong while loading them.

### User Story 4 – Editing and Deleting Assignments

- Users can select an existing assignment and change its information.
- Updated information is checked before being saved.
- Changes are still there after refreshing the page.
- Users can delete assignments they no longer need.
- Deleted assignments are removed from the dashboard and database.
- Users cannot edit or delete another user's assignments.

### User Story 5 – Completing Assignments

- Users can mark an assignment as completed.
- Users can change an assignment back to incomplete if needed.
- Completed assignments look different from incomplete assignments.
- The completion status is saved to the database.
- The completion status stays the same after refreshing the page.

## 5. Data Model

The application will have two main types of data: users and assignments.

### User

| Field | Data Type | Purpose |
|---|---|---|
| id | Integer | Identifies each user |
| name | String | Stores the user's name |
| email | String | Stores the user's email address |
| passwordHash | String | Stores the user's hashed password |
| createdAt | DateTime | Stores when the account was created |

### Assignment

| Field | Data Type | Purpose |
|---|---|---|
| id | Integer | Identifies each assignment |
| userId | Integer | Identifies who owns the assignment |
| title | String | Stores the assignment name |
| course | String | Stores the course name |
| description | String | Stores any additional information |
| dueDate | Date | Stores when the assignment is due |
| completed | Boolean | Shows whether the assignment is completed |
| createdAt | DateTime | Stores when the assignment was created |

### Relationship Between Data

Each user can have multiple assignments, but each assignment will belong to only one user.

User (1) ---- (Many) Assignments

The userId will be used to connect assignments to the correct account. This will help make sure users can only access their own information.

## 6. Views, Routes, and User Flow

### Planned Routes

| Route | Page | Access |
|---|---|---|
| / | Home page | Public |
| /login | Login page | Public |
| /register | Create account page | Public |
| /items | Assignment dashboard | Protected |
| /items/new | Add assignment page | Protected |
| /items/:id | Assignment details | Protected |
| /items/:id/edit | Edit assignment page | Protected |
| * | Page not found | Public |

### User Flow

1. The user opens the StudySync website.
2. The user creates an account or logs into an existing account.
3. Once logged in, the user is taken to their assignment dashboard.
4. The user can view previous assignments or add a new one.
5. When adding an assignment, the user enters the assignment name, course, and due date.
6. The information is checked and saved to the database.
7. The user can view, edit, delete, or mark assignments as completed.
8. When finished, the user can log out of their account.

### Planned React Components

- Header
- Footer
- LoginForm
- RegisterForm
- AssignmentForm
- AssignmentList
- AssignmentCard
- ProtectedRoute

Breaking the application into different components will help keep the code organized and make it easier to work on individual parts of the website.

## 7. API Endpoints

The frontend will communicate with the backend through API requests. These requests will allow users to create accounts, log in, and manage their assignments.

| Method | Endpoint | Purpose | Protected |
|---|---|---|---|
| POST | /api/auth/register | Create a new account | No |
| POST | /api/auth/login | Log into an account | No |
| POST | /api/auth/logout | Log out of an account | Yes |
| GET | /api/auth/me | Get the current user's information | Yes |
| GET | /api/assignments | Get all of the user's assignments | Yes |
| GET | /api/assignments/:id | Get a specific assignment | Yes |
| POST | /api/assignments | Create a new assignment | Yes |
| PATCH | /api/assignments/:id | Update an assignment | Yes |
| DELETE | /api/assignments/:id | Delete an assignment | Yes |

### HTTP Status Codes

- 200: The request was successful.
- 201: A new account or assignment was created.
- 204: An assignment was successfully deleted.
- 400: The information entered was invalid.
- 401: The user is not logged in or entered incorrect login information.
- 403: The user does not have permission.
- 404: The requested information could not be found.
- 409: An account with that email already exists.
- 500: Something went wrong on the server.

## 8. Milestones and Risks

### Milestone 1 – Planning

- Complete the project plan.
- Review the work I have already completed throughout the semester.
- Decide which features are necessary for the final application.

### Milestone 2 – Frontend Development

- Continue working on the existing React application.
- Create the assignment dashboard and forms.
- Improve the overall appearance of the website.
- Make sure the website works on both computers and mobile devices.
- Set up the remaining routes.

### Milestone 3 – Backend and Database

- Continue developing the Express backend.
- Set up a database to store users and assignments.
- Create the API endpoints needed for the application.
- Make sure the backend checks information before saving it.

### Milestone 4 – Authentication and Integration

- Finish the account creation, login, and logout features.
- Make sure users cannot access protected pages without logging in.
- Connect the frontend and backend using API requests.
- Display messages when information is loading or when an error occurs.

### Milestone 5 – Testing and Documentation

- Test all of the main features.
- Test what happens when users enter incorrect information.
- Make sure users cannot access another user's assignments.
- Test the website on different screen sizes.
- Update the README file with instructions for running the application.

### Milestone 6 – Deployment

- Create and test the production build.
- Set up the necessary environment variables.
- Deploy the application so other people can access it.
- Make sure the deployed version works correctly.
- Push all final changes to GitHub.

### Risks and Solutions

| Risk | How I Plan to Reduce the Risk |
|---|---|
| Problems connecting the frontend and backend | Test each API endpoint separately before connecting it to the frontend. |
| Problems saving information to the database | Set up and test the database early in the development process. |
| Authentication and security issues | Hash passwords, protect API endpoints, and make sure users can only access their own information. |
| Trying to add too many features | Focus on completing the MVP before working on any stretch goals. |
| Problems deploying the website | Leave enough time at the end of the project to test and fix deployment issues. |

## 9. Application Architecture

For this project, I plan to continue using the technologies and concepts that we have learned throughout the semester.

### Frontend

- React
- Vite
- JavaScript
- HTML and JSX
- CSS
- React Router

### Backend

- Node.js
- Express.js
- REST API
- Authentication
- Server-side validation

### Database

A database will be used to store user accounts and assignments. I will decide which database to use during the backend development process.

### Development Tools

- Visual Studio Code
- Git
- GitHub
- npm
- Browser Developer Tools

### How the Application Will Work

User -> React Frontend -> Fetch API -> Express Backend -> Database

The frontend will be responsible for what the user sees and interacts with. When a user performs an action, such as adding an assignment, the frontend will send a request to the backend. The backend will check the information and save it to the database when necessary.

The backend will then send a response to the frontend, allowing the website to display the updated information.

My overall goal for StudySync is to create a simple, functional website that helps college students stay organized while also demonstrating the skills I have learned throughout this course.
