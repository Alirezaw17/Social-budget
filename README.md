# Exam #2: "Social Budget"

## Student: s308461 KHALILINEJAD SEYED ALIREZA

## React Client Application Routes

- Route `/`: Home page for users without logging in that show the phase number for 0 to 2 and for phase 3 shows approved proposals.
- Route `/login`: use for logging in
- Route `/phase-0`: Defining the budget by admin
- Route `/phase-1`: propose proposals based on the budget for every logged in users
- Route `/phase-2`: User can rate others proposals (admin and members)
- Route `/phase-3`: show result of the voting and proposals

## Main React Components

- `Header` (in `Header.jsx`): Header of every page except login, It has login or logout button and show logged in username.
- `Home` (in `Home.mjs`): Component fetching current phase and displaying approved proposals in a table if phase is 3, or a welcome message otherwise.
- `Login` (in `Login.mjs`): Component for logging in users.
- `PhaseZero` (in `PhaseZero.mjs`): Component to set budget by admin. Others only see a text.
- `PhaseOne` (in `PhaseOne.mjs`): Component to set Proposals by users(admin and members)
- `PhaseTwo` (in `PhaseTwo.mjs`): Component to rate proposals by users(admin and members).
- `PhaseThree` (in `PhaseThree.mjs`): Component to show approved and unapproved proposals to everyone.

(only _main_ components, minor ones may be skipped)

## API Server

### Authentication Routes

- POST `/api/auth/login`: Authenticate a user using local strategy.
  - request parameters and request body content: `{ username: string, password: string }`
  - response body content: `{ user: object }` on success
  - Status Codes: `200 OK` on success, `401 Unauthorized` on failure
- GET `/api/auth/session`: Check the current authentication session.
  - Response: `{ user: object }` if authenticated, `{ error: "Not authenticated" }` if not
  - Status Codes: `200 OK` if authenticated, `401 Unauthorized` if not
- DELETE `/api/auth/logout`: Logout the current user.
  - Response: `{}`
  - Status Codes: `200 OK`

### Phase Management Routes

- GET `/api/currentPhase`: Retrieve the current phase.
  - Response: `{ phase: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- PATCH `/api/changePhase`: Change to the next phase.
  - Response: `{ phase: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure

### Budget Management Routes

- POST `/api/adminSetBudgets`: Set the budget amount.
  - Request Body: `{ amount: number }`
  - Response: `{ budget: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure

### Proposal Management Routes

- GET `/api/userProposals`: Retrieve proposals submitted by the current user.
  - Response: `{ proposals: array }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- GET `/api/allProposals`: Retrieve all proposals.
  - Response: `{ proposals: array }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- GET `/api/userPreferences`: Retrieve proposals based on user preferences.
  - Response: `{ proposals: array }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- POST `/api/proposals`: Create a new proposal.
  - Request Body: `{ estimated_cost: number, description: string }`
  - Response: `{ proposals: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- DELETE `/api/proposals/:id`: Retrieve proposals based on user preferences.
  - Response: `{}`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- PATCH `/api/proposals/:id`: Update a proposal by ID.
  - Request Body: `{ estimated_cost: number, description: string }`
  - Response: `{}`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- POST `/api/proposals/:id/score`: Submit a score for a proposal.
  - Request Body: `{ score: number }`
  - Response: `{}`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure

### Restarting Route

- POST `/api/admin/resetProcess`: Reset the scoring process.
  - Response: `{}`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure

## Database Tables

- Table `users` - User details with usernam,email and role
- Table `app_phases` - Phase number and budget of the system
- Table `proposals` - Id of submitter, description and cost of proposal
- Table `app_score` - Id of submitter, Id of the proposal, score

## Screenshots

![Screenshot1](./screenshot1.png)
![Screenshot2](./screenshot2.png)

## Users Credentials

- username: admin, password: admin123
- username: "john_doe", password: password123
- username: "jane_doe", password: securepass
- username: "user_one", password: userpassword
