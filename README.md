# She Can Foundation — Internship Task Submission Portal

A full stack internship task submission portal built for She Can Foundation, an NGO working towards creating opportunities for students through education and digital initiatives.

This project goes beyond the basic task requirements to demonstrate secure, production-ready backend architecture.

---

## Features

### Backend
- **JWT Authentication** — register and login with role-based access (applicant / admin)
- **Rate Limiting** — applicants can submit a maximum of **3 times per hour** per IP address. Exceeding this returns a `429 Too Many Requests` response
- **Zod Validation** — all form inputs are validated server-side before hitting the database. Invalid or malformed data is rejected with field-level error messages
- **Admin Dashboard** — protected route accessible only to admin accounts. Admins can view all submissions, filter by role or status, and update application status
- **Security** — Helmet.js for HTTP headers, CORS locked to frontend origin, bcrypt password hashing, secrets managed via `.env`

### Frontend
- React + Vite + Tailwind CSS
- Register / Login pages with error handling
- Application form with client-side and server-side validation
- Success screen on submission
- Admin dashboard with filters and status management
- Protected routes — unauthenticated users are redirected to login

---

## Rate Limit Notice

> ⚠️ The submission endpoint (`POST /api/submissions`) is rate limited to **3 requests per IP per hour**.
> This is intentional — it prevents spam submissions and ensures fair access.
> If you hit the limit during testing, restart the server to reset the counter.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React, Vite, Tailwind CSS, Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Validation | Zod |
| Security | Helmet, CORS, express-rate-limit |

---

## Project Structure

she-can-portal/
├── client/               # React + Vite frontend
│   └── src/
│       ├── context/      # Auth context
│       ├── pages/        # Login, Register, Apply, Admin
│       └── utils/        # Axios instance
└── server/               # Node + Express backend
├── controllers/      # Auth + submission logic
├── middleware/        # JWT auth, rate limiter, Zod validator
├── models/           # User, Submission schemas
└── routes/           # Auth + submission routes

---

## Setup

### Prerequisites
- Node.js
- MongoDB Atlas account

### Backend
```bash
cd server
npm install
```

Create a `.env` file in `/server`:

MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

```bash
nodemon index.js
```

### Frontend
```bash
cd client
npm install
npm run dev
```

---

## Admin Access

Admin accounts cannot be created via the public register route. To create an admin, manually update a user's role in MongoDB Atlas:

```json
{ "role": "admin" }
```

---

## API Endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | None | Register new applicant |
| POST | `/api/auth/login` | None | Login |
| POST | `/api/submissions` | JWT | Submit task (rate limited) |
| GET | `/api/submissions` | Admin | Get all submissions |
| PATCH | `/api/submissions/:id` | Admin | Update submission status |