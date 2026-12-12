# 1. Project Name

**TURNORA — Live Queue Management Platform**

---

## 2. Project Description

TURNORA is a full-stack MERN (MongoDB, Express.js, React, Node.js) + Socket.IO web application built to modernize walk-in patient queues for small clinics. It connects **Patients** and **Clinic Owners / Receptionists** using verified Google Sign-In, persistent MongoDB records, atomic digital token allocation, and real-time WebSocket updates.

---

## 3. Problem Statement

Small clinics commonly manage walk-in patients using paper clipboards, verbal call-outs, or manual spreadsheets. This leads to:
- **No visibility for patients:** Patients wait in crowded rooms without knowing their queue position, how many people are ahead, or their estimated wait time.
- **Reception desk friction:** Staff repeatedly field status questions, struggle to handle skipped or cancelled visits, and risk calling duplicate numbers.
- **Lack of structured state:** No reliable tracking across `WAITING` → `CALLED` → `SERVING` → `COMPLETED`.

---

## 4. Proposed Solution

TURNORA replaces manual queue handling with a synchronized digital queue workflow:
- **Clinic Owners / Receptionists (`CLINIC_OWNER`):** Register their clinic, configure average consultation duration, open daily queue sessions, and run a fast operational Queue Desk (`Call Next`, `Start Serving`, `Mark Completed`, `Skip`, `Cancel`, `Pause`, `Resume`, `Close`).
- **Patients (`PATIENT`):** Discover active clinics, join an open queue in one click, receive a unique sequential digital token, and view live position, people ahead, and estimated wait time updates without refreshing.

---

## 5. Features and Functionality

- **Animated Brand Splash & Landing Page:** 5-second SVG/CSS intro shown once per browser session (`/`), followed by a responsive dark navy & teal landing page (`/home`).
- **Google Authentication & Onboarding:** `@react-oauth/google` sign-in (`/login`) with server-side ID token verification (`google-auth-library`), HTTP-only JWT session cookies, and first-time role selection (`/signup` / `/onboarding`).
- **Patient Portal (`/patient`):**
  - Search and browse registered clinics with live queue status (`OPEN`, `PAUSED`, `CLOSED`).
  - Join an active queue and receive an atomically allocated sequential token.
  - Monitor live queue position, people ahead, and estimated wait time (`activeAhead × averageServiceMinutes`).
  - Leave an active queue with confirmation modal and view recent queue activity.
- **Clinic Queue Desk (`/clinic-desk`):**
  - Full clinic CRUD: register, edit settings, and delete clinics (blocked if an active queue session is open).
  - Open, pause, resume, and close daily queue sessions.
  - Call next patient, mark as serving, mark completed, skip, or cancel tokens with strict state-machine validation.
- **Real-Time Socket.IO Sync:** Authenticated WebSocket rooms (`queue:<sessionId>` and `clinic:<clinicId>:staff`) update connected browsers immediately after MongoDB writes.
- **Privacy-First Scope:** Stores zero medical records or clinical notes.

---

## 6. Technologies Used

| Layer | Stack |
| --- | --- |
| **Frontend** | React 18.3, Vite 6.0, JavaScript, CSS3, React Router v6, Axios, Socket.IO Client 4.8, Lucide React, `@react-oauth/google` |
| **Backend** | Node.js (v22), Express.js 4.21, MongoDB + Mongoose 8.9, Socket.IO 4.8, `google-auth-library` 9.15, `jsonwebtoken`, Helmet, CORS, `express-rate-limit`, Zod |
| **Testing** | Vitest, Supertest, React Testing Library, `@testing-library/jest-dom`, `jsdom`, `mongodb-memory-server`, `socket.io-client` |

---

## 7. Application Architecture

```text
+-------------------------------------------------------------------+
|                        React + Vite Frontend                      |
|  Splash (/) -> Landing (/home) -> Login (/login) / Signup         |
|  Patient Portal (/patient)  |  Clinic Queue Desk (/clinic-desk)   |
+---------------+-------------------------------+-------------------+
                | Axios (HTTP-Only Cookies)     | Authenticated WS
                v                               v
+-------------------------------------------------------------------+
|                   Express.js + Socket.IO Server                   |
|  Helmet | CORS | Rate Limiter | Input Sanitizer | Origin Check    |
|  Routes -> Zod Validators -> Controllers -> Services -> Models    |
+-------------------------------+-----------------------------------+
                                |
                                v
+-------------------------------------------------------------------+
|                         MongoDB Database                          |
|  users | clinics | queuesessions | queuetokens                    |
+-------------------------------------------------------------------+
```

---

## 8. Project Folder Structure

```text
Turnora/
├── .env.example
├── .gitignore
├── AI_DEVELOPMENT_EXPERIENCE.md
├── README.md
├── docs/
│   ├── API.md
│   └── TESTING.md
├── screenshots/
│   └── .gitkeep
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── vitest.config.js
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/        (db.js, env.js)
│   │   ├── controllers/   (authController.js, clinicController.js, queueController.js, tokenController.js)
│   │   ├── middleware/    (auth.js, errorHandler.js, rateLimiter.js, sanitize.js, validate.js)
│   │   ├── models/        (Clinic.js, QueueSession.js, QueueToken.js, User.js)
│   │   ├── routes/        (authRoutes.js, clinicRoutes.js, queueRoutes.js, tokenRoutes.js)
│   │   ├── services/      (authService.js, clinicService.js, queueService.js, tokenService.js)
│   │   ├── sockets/       (queueSocket.js)
│   │   ├── utils/         (AppError.js, asyncHandler.js, response.js)
│   │   └── validators/    (authValidators.js, clinicValidators.js, queueValidators.js, tokenValidators.js)
│   └── tests/             (setup.js, helpers.js, auth.test.js, clinics.test.js, queues.test.js, tokens.test.js, socket.test.js)
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── vitest.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/    (ConfirmModal.jsx, EmptyState.jsx, ErrorBanner.jsx, Footer.jsx, LoadingSpinner.jsx, Navbar.jsx, ProtectedRoute.jsx, StatusBadge.jsx, SuccessBanner.jsx, TurnoraLogo.jsx)
        ├── context/       (AuthContext.jsx)
        ├── hooks/         (useQueueSocket.js)
        ├── layouts/       (AppLayout.jsx)
        ├── pages/         (SplashPage.jsx, LandingPage.jsx, LoginPage.jsx, OnboardingPage.jsx, PatientDashboard.jsx, ClinicDeskPage.jsx)
        ├── services/      (api.js, authService.js, clinicService.js, queueService.js, socket.js, tokenService.js)
        ├── tests/         (setup.js, ProtectedRoute.test.jsx, LoginPage.test.jsx, PatientDashboard.test.jsx, ClinicDeskPage.test.jsx)
        └── utils/         (constants.js, formatters.js)
```

---

## 9. Installation and Setup

**Prerequisites:** Node.js v20+, npm v10+, MongoDB (local or MongoDB Atlas), and a Google Cloud OAuth 2.0 Web Client ID.

```powershell
# Install backend dependencies
cd d:\Dev\Projects\Turnora\backend
npm install

# Install frontend dependencies
cd d:\Dev\Projects\Turnora\frontend
npm install
```

### Google OAuth Setup
1. In [Google Cloud Console](https://console.cloud.google.com/), configure your **OAuth consent screen** and create a **Web application** OAuth Client ID.
2. Add **Authorized JavaScript origins**: `http://localhost:5173` (and `http://127.0.0.1:5173`).
3. Add **Authorized redirect URIs** (optional): `http://localhost:5000/api/auth/google/callback`.

---

## 10. Environment Variables

Copy `backend/.env.example` → `backend/.env` and `frontend/.env.example` → `frontend/.env` (never commit `.env` files).

| File | Variable | Purpose |
| --- | --- | --- |
| `backend/.env` | `NODE_ENV` | `development` or `production` |
| `backend/.env` | `PORT` | Express server port (`5000`) |
| `backend/.env` | `MONGODB_URI` | MongoDB local or Atlas connection string |
| `backend/.env` | `JWT_SECRET` | Secret (16+ chars) for signing session cookies |
| `backend/.env` | `JWT_EXPIRES_IN` | Session lifetime (default `7d`) |
| `backend/.env` | `COOKIE_NAME` | HTTP-only cookie name (`turnora_session`) |
| `backend/.env` | `CLIENT_ORIGIN` | Allowed frontend origin(s) for production CORS |
| `backend/.env` | `GOOGLE_CLIENT_ID` | Google OAuth Web Client ID for ID token verification |
| `frontend/.env` | `VITE_API_BASE_URL` | Backend REST base URL (`http://localhost:5000/api`) |
| `frontend/.env` | `VITE_SOCKET_URL` | Backend Socket.IO URL (`http://localhost:5000`) |
| `frontend/.env` | `VITE_GOOGLE_CLIENT_ID` | Same Google OAuth Web Client ID |

---

## 11. How to Run the Application

Open two Windows PowerShell terminals:

```powershell
# Terminal 1 — Backend (http://localhost:5000)
cd d:\Dev\Projects\Turnora\backend
npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd d:\Dev\Projects\Turnora\frontend
npm run dev
```

Verify backend health at `http://localhost:5000/api/health` and open `http://localhost:5173` in your browser.

---

## 12. API Documentation

Full schemas and Socket.IO event contracts are in [docs/API.md](./docs/API.md).

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check (`200`) |
| `POST` | `/api/auth/google` | Public | Verify Google ID token or complete onboarding (`200`, `401`) |
| `GET` | `/api/auth/me` | Authenticated | Return active user from cookie (`200`, `401`) |
| `POST` | `/api/auth/logout` | Public | Clear `turnora_session` cookie (`200`) |
| `GET` | `/api/clinics` | Authenticated | List/search clinics with active queue summary (`200`) |
| `GET` | `/api/clinics/:id` | Authenticated | Get single clinic (`200`, `404`) |
| `POST` | `/api/clinics` | `CLINIC_OWNER` | Register clinic (`201`, `400`, `409`) |
| `PATCH` | `/api/clinics/:id` | Owner | Update clinic settings (`200`, `403`, `404`) |
| `DELETE` | `/api/clinics/:id` | Owner | Delete clinic if no active queue (`200`, `403`, `409`) |
| `POST` | `/api/queues` | `CLINIC_OWNER` | Open daily queue session (`201`, `409`) |
| `GET` | `/api/queues/clinic/:clinicId` | Authenticated | Get active/latest clinic queue snapshot (`200`) |
| `GET` | `/api/queues/:id` | Authenticated | Get queue snapshot by session ID (`200`, `404`) |
| `POST` | `/api/queues/join` | `PATIENT` | Atomically join queue (`201`, `400`, `409`) |
| `POST` | `/api/queues/:id/next` | Owner | Call next waiting patient (`200`, `400`, `409`) |
| `POST` | `/api/queues/:id/pause` | Owner | Pause queue intake (`200`, `400`) |
| `POST` | `/api/queues/:id/resume` | Owner | Resume paused queue (`200`, `400`) |
| `POST` | `/api/queues/:id/close` | Owner | Close queue and cancel waiting tokens (`200`) |
| `GET` | `/api/tokens/my` | `PATIENT` | List patient tokens with wait metrics (`200`) |
| `PATCH` | `/api/tokens/:id/status` | Owner | Transition token status (`200`, `400`, `403`) |
| `POST` | `/api/tokens/:id/leave` | Patient Owner | Leave `WAITING`/`CALLED` queue (`200`, `400`, `403`) |

---

## 13. Database Structure

- **`users`:** `name`, `email` (unique), `googleId` (unique), `profileImage`, `role` (`PATIENT` | `CLINIC_OWNER`), `timestamps`.
- **`clinics`:** `name`, `description`, `address`, `contactNumber`, `ownerId` (indexed ref `User`), `averageServiceMinutes` (1–180), `isActive`, `timestamps`.
- **`queuesessions`:** `clinicId` (ref `Clinic`), `sessionDate` (`YYYY-MM-DD`), `status` (`OPEN` | `PAUSED` | `CLOSED`), `nextTokenNumber`, `currentServingTokenId`, `timestamps`. Partial unique index on `clinicId` where `status` in `['OPEN', 'PAUSED']`.
- **`queuetokens`:** `clinicId`, `sessionId`, `patientId`, `tokenNumber`, `status` (`WAITING` | `CALLED` | `SERVING` | `COMPLETED` | `SKIPPED` | `CANCELLED`), `joinedAt`, `calledAt`, `startedAt`, `completedAt`, `updatedAt`. Unique `(sessionId, tokenNumber)` and partial unique `(sessionId, patientId)` for active statuses.

---

## 14. Testing and Validation

See [docs/TESTING.md](./docs/TESTING.md) for test case details.

```powershell
# Backend integration & Socket.IO tests (isolated mongodb-memory-server)
cd d:\Dev\Projects\Turnora\backend
npm test

# Frontend component tests (Vitest + React Testing Library)
cd d:\Dev\Projects\Turnora\frontend
npm test

# Frontend production build
cd d:\Dev\Projects\Turnora\frontend
npm run build
```

---

## 15. Screenshots and Demonstration

Place real captured screenshots in `screenshots/` before final submission:
- `[Pending capture]` `screenshots/splash-and-landing.png`
- `[Pending capture]` `screenshots/google-onboarding.png`
- `[Pending capture]` `screenshots/patient-portal.png`
- `[Pending capture]` `screenshots/clinic-desk.png`

### Short Demo Video Checklist
1. **Splash & Landing:** Open `http://localhost:5173`, show the 5-second animated TURNORA splash transitioning to the landing page.
2. **Google Sign-In & Onboarding:** Sign in with Google in Browser A as `Clinic Owner` and in Browser B (Incognito) as `Patient`.
3. **Clinic Setup & Open Queue:** In Browser A, register a clinic, edit average service duration, and click **Open Daily Queue**.
4. **Live Queue Join & Real-Time Sync:** In Browser B, search for the clinic, click **Join Queue**, and show the digital token, position, people ahead, and estimated wait time.
5. **Queue Operations:** In Browser A, click **Call Next Patient** → **Mark as Serving** → **Mark Completed** (and demonstrate **Pause/Resume** or **Leave Queue**), showing Browser B updating immediately without refreshing.
6. **Validation & Error Handling:** Show an invalid form/action error banner and mobile responsive layout.

---

## 16. Known Limitations

- Wait-time calculation (`activeAhead × averageServiceMinutes`) is an estimate, not a guaranteed appointment time.
- Live Google OAuth requires valid `GOOGLE_CLIENT_ID` / `VITE_GOOGLE_CLIENT_ID` credentials and matching Authorized JavaScript Origins; automated backend tests mock `OAuth2Client.verifyIdToken`.
- Two-browser Socket.IO and live Google popup flows are verified manually (no Playwright/Cypress E2E suite).

---

## 17. Future Enhancements

- SMS / email / Web Push turn-reminder notifications.
- Multi-counter / multi-doctor queues per clinic.
- Automated Playwright end-to-end browser test suite.
- Daily queue throughput export (CSV) for clinic owners.

---

## 18. AI Development Experience

See [AI_DEVELOPMENT_EXPERIENCE.md](./AI_DEVELOPMENT_EXPERIENCE.md) for the complete, factual activity log separating **Antigravity** implementation/audit work from manual **Code0** (`frigga.code0`) VS Code extension activities.
