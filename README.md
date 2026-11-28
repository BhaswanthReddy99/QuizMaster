# QuizMaster

QuizMaster is a full-stack quiz practice application built as a college mini-project. It combines a responsive Next.js and TypeScript frontend with an Express REST API, MongoDB persistence, and cookie-based authentication.

## Features

- Public landing page and responsive interface.
- Signup, login, logout, and session restoration using HTTP-only JWT cookies.
- Hashed passwords, Zod request validation, auth rate limiting, Helmet, and credentialed CORS.
- Personal dashboard with database-backed quiz statistics and recent attempts.
- Six seeded learning categories with Easy, Medium, and Hard quizzes (18 quizzes, 10 questions each).
- Timed quiz runs with previous/next navigation, unanswered questions, and automatic timeout submission.
- Server-side score calculation; quiz answers are not returned before submission.
- Saved attempts, answer explanations, private quiz history, and profile username updates.

## Technology

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS, Fetch API, React Context.
- Backend: Node.js, Express, TypeScript, Mongoose, Zod, bcryptjs, JWT.
- Database: MongoDB Atlas.

## Project structure

```text
Mini Project - AWT/
├── backend/
│   ├── src/
│   │   ├── config/        # Environment and MongoDB connection
│   │   ├── middleware/    # Authentication and error handling
│   │   ├── models/        # User, Quiz, Question, QuizAttempt
│   │   ├── routes/        # Auth, quizzes, dashboard, attempts, users
│   │   ├── seed.ts        # Inserts the sample quiz collection
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/app/           # Next.js pages
│   ├── src/components/
│   ├── src/context/
│   ├── src/lib/
│   └── .env.example
└── package.json
```

## Requirements

- Node.js 20 or newer and npm.
- A MongoDB Atlas cluster (or a MongoDB server reachable by the backend).

## MongoDB Atlas setup

1. Create a free MongoDB Atlas account and a project/cluster.
2. In **Database Access**, create a database user and save its password securely.
3. In **Network Access**, allow your development machine's current IP address. Avoid opening access to all IPs for a deployed database.
4. Choose **Connect → Drivers**, copy the Node.js connection string, replace the password placeholder, and set the database name to `quizmaster`.
5. Do not commit the connection string or any real credentials.

## Installation and configuration

From the project root:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

Create `backend/.env` from `backend/.env.example`:

```dotenv
MONGODB_URI=mongodb+srv://<database-user>:<password>@<cluster-host>/quizmaster
JWT_SECRET=<a-random-secret-at-least-32-characters-long>
CLIENT_URL=http://localhost:3000
PORT=5000
NODE_ENV=development
```

Create `frontend/.env.local` from `frontend/.env.example`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For a deployed frontend, set `NEXT_PUBLIC_API_URL` in the frontend host to the backend's public URL ending in `/api` (not `localhost`) and rebuild or redeploy the frontend. Set the backend's `CLIENT_URL` to the frontend's public origin.

Use a unique, long random JWT secret in each environment. The backend validates required environment variables at startup. No database connection is claimed until the server successfully connects using your URI.

## Seed the starter quizzes

With the backend environment configured and MongoDB reachable:

```bash
npm run seed
```

The seed is repeatable and upserts 18 quizzes (three difficulties for each of the six categories), storing questions in the `questions` collection. It does not remove existing users or quiz attempts.

## Run locally

Start both applications from the root:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

The web app is at `http://localhost:3000`; the API health check is `http://localhost:5000/api/health`.

## API overview

All JSON responses use a `message` field for errors. Authenticated endpoints require the `quizmaster_token` HTTP-only cookie.

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create account and sign in |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Clear the session cookie |
| GET | `/api/auth/me` | Restore current user |
| GET | `/api/quizzes` | List active quizzes (no answer keys) |
| GET | `/api/quizzes/:id` | Get a quiz without correct answers |
| GET | `/api/quizzes/category/:category` | List by category |
| POST | `/api/quizzes/:id/start` | Start a persisted, user-owned attempt |
| POST | `/api/quizzes/:id/submit` | Score and complete that attempt |
| GET | `/api/dashboard/stats` | Current user's dashboard metrics |
| GET | `/api/dashboard/recent-attempts` | Recent completed attempts |
| GET | `/api/attempts` | Current user's history |
| GET | `/api/attempts/:id` | Detailed result and answer review |
| GET | `/api/users/profile` | Current user's profile and metrics |
| PUT | `/api/users/profile` | Update the current user's username |

Quiz submission requires an `attemptId`, an `answers` array of `{ questionId, selectedIndex }` entries (use `null` for unanswered questions), and `timeTaken` in seconds. The API checks attempt ownership and status and calculates every score from answer keys stored in MongoDB.

## Authentication and quiz flow

Passwords are hashed with bcrypt before persistence. A signed JWT is sent only in an HTTP-only cookie; the browser JavaScript cannot read it. The React auth context calls `/api/auth/me` after page load to restore the current account. Starting a quiz creates a server-side attempt for the authenticated user; submission atomically marks that attempt complete, so it cannot be submitted twice. History and profile lookups are always scoped to the current user.

## Verification checklist

1. Start the API with a configured MongoDB URI and confirm `/api/health`.
2. Seed quizzes and register a test account from the signup page.
3. Confirm the account appears in the `users` collection with `passwordHash` (not a plaintext password).
4. Sign in, reload the page, and confirm the dashboard remains authenticated.
5. Start and submit a quiz; test both regular submission and timer expiry.
6. Confirm the result, answer review, dashboard stats, and history use the saved attempt.
7. Sign out and confirm protected pages redirect to login.

## Screenshots and future enhancements

Screenshots can be added here after running the application locally. Possible extensions include administrator quiz management, randomized question order, accessibility preferences, and additional question formats.
