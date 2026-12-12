# TURNORA

**Live Queue Management Platform for Modern Clinics**

---

## 1. Project Overview

TURNORA is a full-stack MERN (MongoDB, Express.js, React, Node.js) + Socket.IO web application built to eliminate unnecessary physical waiting and manual queue bottlenecks in small clinics. It connects **Patients** and **Clinic Owners / Receptionists** through live digital tokens, real-time queue synchronization, and transparent wait-time estimation backed by persistent MongoDB records.

## 2. Real-World Problem Statement

Small clinics frequently manage walk-in patients using paper clipboards, verbal call-outs, or ad-hoc spreadsheets. This causes:
- **Zero wait visibility for patients:** Patients arrive early and wait in crowded rooms without knowing how many people are ahead or when they will be called.
- **Reception desk bottlenecks:** Staff repeatedly answer status questions, struggle to track skipped or cancelled visits, and risk calling duplicate numbers.
- **Unstructured handoffs:** No clear lifecycle tracking from waiting → called → serving → completed.

## 3. Proposed Solution

TURNORA replaces manual queue tracking with a structured, real-time digital workflow:
- **Clinic Staff** register their clinic, configure average service duration, open daily queue sessions, and operate a focused Queue Desk (`Call Next`, `Start Serving`, `Mark Completed`, `Skip`, `Cancel`, `Pause`, `Resume`, `Close`).
- **Patients** browse active clinics, join an open queue in one click, receive an atomically allocated sequential digital token, and monitor their live queue position, people ahead, and estimated wait time without refreshing the page.

## 4. Target Users

1. **Patients (`PATIENT`):** Individuals visiting walk-in or appointment-based clinics who want to join a queue remotely, track their turn in real time, or leave the queue if plans change.
2. **Clinic Owners / Receptionists (`CLINIC_OWNER`):** Small clinic operators and front-desk staff who manage clinic profiles, daily queue sessions, and patient call flow.

## 5. Main Features

- **Animated Brand Splash & Landing Page:** 5-second SVG/CSS logo intro shown once per browser session, followed by a responsive dark navy & teal landing page.
- **Genuine Google Sign-In & Onboarding:** `@react-oauth/google` on the frontend with server-side Google ID token verification (`google-auth-library`) and HTTP-only JWT session cookies.
- **Role-Based Onboarding:** First-time users choose `Patient` or `Clinic Owner`; returning users sign in directly using their persisted MongoDB role.
- **Atomic Sequential Token Allocation:** Concurrent queue joins are serialized atomically via MongoDB `findOneAndUpdate` and protected by partial unique indexes.
- **Strict Queue Lifecycle State Machine:** Enforces valid transitions (`WAITING`, `CALLED`, `SERVING`, `COMPLETED`, `SKIPPED`, `CANCELLED`) and prevents calling multiple patients simultaneously.
- **Real-Time Socket.IO Synchronization:** Authenticated WebSocket rooms (`queue:<sessionId>` and `clinic:<clinicId>:staff`) update all connected clients immediately after MongoDB writes.
- **Privacy-First Design:** Stores zero medical records or diagnoses—strictly queue operations.

## 6. Patient Workflow

1. Sign in with Google (`/login`) or complete first-time onboarding (`/signup` / `/onboarding`) as a **Patient**.
2. Browse or search registered clinics on `/patient` to view address, contact number, average service duration, and active queue status (`OPEN`, `PAUSED`, `CLOSED`).
3. Click **Join Queue** on an active clinic to receive a unique sequential token (e.g., `#3`).
4. Monitor live **Queue Position**, **People Ahead**, **Estimated Wait Time** (`activeAhead × averageServiceMinutes`), and turn alerts (`CALLED` / `SERVING`) updated via Socket.IO.
5. Click **Leave Queue** (with confirmation modal) to cancel an active `WAITING` or `CALLED` token, or review past visits under **Recent Queue Activity**.

## 7. Clinic Workflow

1. Sign in with Google and complete onboarding as a **Clinic Owner**.
2. Register your clinic profile on `/clinic-desk` (name, description, address, contact number, average service minutes).
3. Click **Open Daily Queue** to create an `OPEN` `QueueSession`.
4. Click **Call Next Patient** to move the next `WAITING` token to `CALLED`, then **Mark as Serving** (`SERVING`), and **Mark Completed** (`COMPLETED`)—or **Skip** / **Cancel** as needed.
5. Use **Pause Queue** / **Resume Queue** during breaks and **Close Session** at the end of the day.

## 8. Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18.3, Vite 6.0, JavaScript, CSS3, React Router v6, Axios, Socket.IO Client 4.8, Lucide React, `@react-oauth/google` |
| **Backend** | Node.js (v22), Express.js 4.21, MongoDB + Mongoose 8.9, Socket.IO 4.8, `google-auth-library` 9.15, `jsonwebtoken`, Helmet, CORS, `express-rate-limit`, Zod |
| **Testing** | Vitest, Supertest, React Testing Library, `@testing-library/jest-dom`, `jsdom`, `mongodb-memory-server`, `socket.io-client` |

## 9. System Architecture

```text
+-------------------------------------------------------------------+
|                        React + Vite Frontend                      |
|  Splash (/) -> Landing (/home) -> Login (/login) / Signup         |
|  Patient Portal (/patient)  |  Clinic Queue Desk (/clinic-desk)   |
+---------------+-------------------------------+-------------------+
                | HTTPS + HTTP-Only Cookies     | Authenticated WS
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

## 10. Project Folder Structure

```text
Turnora/
├── .env.example
├── .gitignore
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
        ├── components/    (ConfirmModal.jsx, EmptyState.jsx, ErrorBanner.jsx, Footer.jsx, LoadingSpinner.jsx, Navbar.jsx, ProtectedRoute.jsx, StatusBadge.jsx, TurnoraLogo.jsx)
        ├── context/       (AuthContext.jsx)
        ├── hooks/         (useQueueSocket.js)
        ├── layouts/       (AppLayout.jsx)
        ├── pages/         (SplashPage.jsx, LandingPage.jsx, LoginPage.jsx, OnboardingPage.jsx, PatientDashboard.jsx, ClinicDeskPage.jsx)
        ├── services/      (api.js, authService.js, clinicService.js, queueService.js, socket.js, tokenService.js)
        ├── tests/         (setup.js, ProtectedRoute.test.jsx, LoginPage.test.jsx, PatientDashboard.test.jsx, ClinicDeskPage.test.jsx)
        └── utils/         (constants.js, formatters.js)
```

## 11. MongoDB Data Models

- **`User` (`users`):** `name`, `email` (unique), `googleId` (unique), `profileImage`, `role` (`PATIENT` | `CLINIC_OWNER`), `createdAt`, `updatedAt`.
- **`Clinic` (`clinics`):** `name`, `description`, `address`, `contactNumber`, `ownerId` (indexed ref `User`), `averageServiceMinutes` (1–180), `isActive`, `createdAt`, `updatedAt`.
- **`QueueSession` (`queuesessions`):** `clinicId` (ref `Clinic`), `sessionDate` (`YYYY-MM-DD`), `status` (`OPEN` | `PAUSED` | `CLOSED`), `nextTokenNumber`, `currentServingTokenId`, `createdAt`, `updatedAt`. Partial unique index on `clinicId` for `status` in `['OPEN', 'PAUSED']`.
- **`QueueToken` (`queuetokens`):** `clinicId`, `sessionId`, `patientId`, `tokenNumber`, `status` (`WAITING` | `CALLED` | `SERVING` | `COMPLETED` | `SKIPPED` | `CANCELLED`), `joinedAt`, `calledAt`, `startedAt`, `completedAt`, `updatedAt`. Unique compound index on `(sessionId, tokenNumber)` and partial unique index on `(sessionId, patientId)` for active statuses (`WAITING`, `CALLED`, `SERVING`).

## 12. API Endpoint Documentation

See [docs/API.md](./docs/API.md) for full request/response schemas. Summary:
- **Health:** `GET /api/health`
- **Auth:** `POST /api/auth/google`, `GET /api/auth/me`, `POST /api/auth/logout`
- **Clinics:** `GET /api/clinics`, `GET /api/clinics/:id`, `POST /api/clinics`, `PATCH /api/clinics/:id`
- **Queues:** `POST /api/queues`, `GET /api/queues/clinic/:clinicId`, `GET /api/queues/:id`, `POST /api/queues/join`, `POST /api/queues/:id/next`, `POST /api/queues/:id/pause`, `POST /api/queues/:id/resume`, `POST /api/queues/:id/close`
- **Tokens:** `GET /api/tokens/my`, `PATCH /api/tokens/:id/status`, `POST /api/tokens/:id/leave`

## 13. Google Authentication Workflow

1. Frontend renders Google Sign-In via `@react-oauth/google` (`<GoogleLogin />`).
2. Google returns a signed ID token (`credential`), which is posted to `POST /api/auth/google`.
3. Backend verifies the token signature and `GOOGLE_CLIENT_ID` audience via `OAuth2Client.verifyIdToken` in `backend/src/services/authService.js`.
4. Returning users (matched by `googleId`) receive an `HttpOnly` JWT cookie (`turnora_session`) with their persisted MongoDB role.
5. First-time users receive a 15-minute signed `onboardingToken` to select `PATIENT` or `CLINIC_OWNER` on `/onboarding` before the account is created and session cookie issued.

## 14. Real-Time Socket.IO Architecture

- Socket.IO handshakes authenticate the `turnora_session` HTTP-only cookie in `backend/src/sockets/queueSocket.js`.
- Patients subscribe to `queue:<sessionId>` (sanitized snapshots without patient PII) and their personal `patient:<userId>` room.
- Verified clinic owners subscribe to `clinic:<clinicId>:staff` (ownership-checked against `Clinic.ownerId`).
- Events emitted after MongoDB persistence: `queue:updated`, `token:called`, `token:serving`, `token:completed`, `token:skipped`, `queue:paused`, `queue:resumed`, and `queue:closed`.

## 15. Queue Business Logic

- **Concurrent Join Safety:** `joinQueue` atomically increments `nextTokenNumber` on `QueueSession` via `findOneAndUpdate` and enforces per-patient active uniqueness via partial unique index.
- **State Transitions:** `WAITING` → `CALLED` (via `POST /api/queues/:id/next` only when `OPEN` and no token is `CALLED`/`SERVING`); `CALLED` → `SERVING` | `SKIPPED` | `CANCELLED`; `SERVING` → `COMPLETED` | `SKIPPED` | `CANCELLED`. Terminal states reject further transitions.
- **Wait-Time Estimation:** `estimatedWaitMinutes = peopleAhead × clinic.averageServiceMinutes`, where `peopleAhead` counts active tokens (`WAITING`, `CALLED`, `SERVING`) with a lower `tokenNumber`. Explicitly marked as an estimate (`isEstimate: true`).

## 16. Security Implementation

- `helmet` security headers (`crossOriginOpenerPolicy: same-origin-allow-popups` for Google Sign-In).
- CORS allowlist + `verifyOriginOnMutation` CSRF origin check (allows `http://localhost:<port>` / `http://127.0.0.1:<port>` in development; strict `CLIENT_ORIGIN` in production).
- `express-rate-limit` on `/api` (300 req/15m) and `/api/auth/google` (30 req/15m).
- Recursive `$` / `.` key stripping (`sanitizeInput`) against NoSQL operator injection.
- Zod validation on all request bodies and route params.
- `HttpOnly`, `SameSite=Lax` (and `Secure` in production) JWT cookies, role-based middleware, and resource ownership checks.

## 17. Installation Prerequisites

- **Node.js** v20+ (verified on v22.23.2) and **npm** v10+
- **MongoDB** (local Community Server or MongoDB Atlas URI)
- **Google Cloud Console** OAuth 2.0 Web Client ID

## 18. Installation Instructions

```bash
cd backend && npm install
cd ../frontend && npm install
```

## 19. Environment Variable Configuration

Copy `backend/.env.example` → `backend/.env` and `frontend/.env.example` → `frontend/.env` (see root `.env.example`):
- **Backend:** `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `COOKIE_NAME`, `CLIENT_ORIGIN`, `GOOGLE_CLIENT_ID`
- **Frontend:** `VITE_API_BASE_URL`, `VITE_SOCKET_URL`, `VITE_GOOGLE_CLIENT_ID`

## 20. Google OAuth Configuration

1. In [Google Cloud Console](https://console.cloud.google.com/), configure the **OAuth consent screen** and add test users if in Testing mode.
2. Create an **OAuth client ID** (**Web application**).
3. Add **Authorized JavaScript origins**: `http://localhost:5173` (and `http://127.0.0.1:5173`).
4. Add **Authorized redirect URIs** (optional): `http://localhost:5000/api/auth/google/callback`.
5. Set the Client ID in `backend/.env` (`GOOGLE_CLIENT_ID`) and `frontend/.env` (`VITE_GOOGLE_CLIENT_ID`).

## 21. MongoDB Configuration

Set `MONGODB_URI` in `backend/.env` to your local MongoDB instance (`mongodb://127.0.0.1:27017/turnora`) or MongoDB Atlas connection string.

## 22. Frontend Startup Instructions

```bash
cd frontend
npm run dev
```
Opens on `http://localhost:5173` (or next available Vite port).

## 23. Backend Startup Instructions

```bash
cd backend
npm run dev
```
Starts Express + Socket.IO on `http://localhost:5000` (health check: `GET /api/health`).

## 24. Testing Instructions

Detailed test documentation is in [docs/TESTING.md](./docs/TESTING.md).

```bash
# Backend integration & Socket.IO tests (isolated mongodb-memory-server)
cd backend && npm test

# Frontend unit & component tests (Vitest + React Testing Library)
cd frontend && npm test

# Frontend production build
cd frontend && npm run build
```

## 25. Screenshots

Capture screenshots in `screenshots/` during live browser testing and link them below:
- `[Pending capture]` `screenshots/splash.png` — Animated TURNORA splash screen
- `[Pending capture]` `screenshots/landing.png` — Landing page
- `[Pending capture]` `screenshots/patient-portal.png` — Patient live queue view
- `[Pending capture]` `screenshots/clinic-desk.png` — Clinic Queue Desk

## 26. Demonstration Instructions

1. Start backend (`cd backend && npm run dev`) and frontend (`cd frontend && npm run dev`).
2. Open two separate browser sessions (e.g., regular window + Incognito/second profile).
3. Sign in Session A as a **Clinic Owner**, register a clinic, and click **Open Daily Queue**.
4. Sign in Session B as a **Patient**, search for the clinic, and click **Join Queue**.
5. In Session A, click **Call Next Patient**, **Mark as Serving**, and **Mark Completed**; observe Session B updating live via Socket.IO without refreshing.

## 27. Code0 AI Development Experience & Activities

> **Note:** The `frigga.code0` VS Code extension is installed in the workspace environment. Because external AI agents cannot directly drive the interactive Code0 VS Code sidebar UI, the five assessment activities below are structured for manual execution inside VS Code's Code0 panel. No Code0 prompts, responses, or credit counts have been fabricated.

### Original Implementation vs. Audit Verification
- **Original Project Implementation:** Complete MERN + Socket.IO application (`backend/`, `frontend/`, `docs/`) implemented prior to this audit.
- **Independent Verification Performed:** Live MongoDB Atlas connection ping (`{"ok":1}` on `turnora`), backend Vitest/Supertest/Socket.IO integration suite (`5` files, `19/19` tests passed), frontend Vitest/RTL suite (`4` files, `8/8` tests passed), and Vite production build (`vite build` succeeded).
- **Code0 Assessment Activities (Run in VS Code Code0 Extension & Record Actual Outputs):**

1. **Activity 1 — Project Understanding:** Ask Code0 to analyze `backend/src/app.js`, `backend/src/routes/`, and `frontend/src/App.jsx`.
   - *Prompt Used:* `[Paste actual Code0 prompt]`
   - *Code0 Response Summary:* `[Paste actual Code0 response]`
   - *Independent Verification:* Verified route mounting, middleware order, and React Router protection in source files.
2. **Activity 2 — Authentication Review:** Ask Code0 to review `backend/src/services/authService.js` and `backend/src/middleware/auth.js`.
   - *Prompt Used:* `[Paste actual Code0 prompt]`
   - *Code0 Response Summary:* `[Paste actual Code0 response]`
   - *Independent Verification:* Verified via `backend/tests/auth.test.js` (with mocked `OAuth2Client.verifyIdToken`).
3. **Activity 3 — Database & API Review:** Ask Code0 to inspect `backend/src/models/*.js` and `backend/src/services/queueService.js`.
   - *Prompt Used:* `[Paste actual Code0 prompt]`
   - *Code0 Response Summary:* `[Paste actual Code0 response]`
   - *Independent Verification:* Verified atomic token allocation and indexes via `queues.test.js` and `tokens.test.js`.
4. **Activity 4 — Real-Time Functionality Review:** Ask Code0 to review `backend/src/sockets/queueSocket.js` and `frontend/src/hooks/useQueueSocket.js`.
   - *Prompt Used:* `[Paste actual Code0 prompt]`
   - *Code0 Response Summary:* `[Paste actual Code0 response]`
   - *Independent Verification:* Verified via `socket.test.js`; two-browser live session walkthrough remains manual.
5. **Activity 5 — Testing & Debugging Review:** Ask Code0 to review `backend/tests/` and `frontend/src/tests/` for edge cases.
   - *Prompt Used:* `[Paste actual Code0 prompt]`
   - *Code0 Response Summary:* `[Paste actual Code0 response]`
   - *Independent Verification:* Executed `npm test` in both `backend/` and `frontend/` and `npm run build` in `frontend/`.

## 28. Independent Verification Details

- **Live MongoDB Atlas Ping:** Verified `connectDB()` and `db.admin().ping()` returned `{"ok":1}` on database `turnora`.
- **Backend Integration & Socket.IO Tests:** Executed `cd backend && npm test` against isolated `mongodb-memory-server` — **5/5 files, 19/19 tests passed**.
- **Frontend Component Tests & Build:** Executed `cd frontend && npm test` (**4/4 files, 8/8 tests passed**) and `cd frontend && npm run build` (**succeeded**).

## 29. Known Limitations

- Estimated wait times (`activeAhead × averageServiceMinutes`) are estimates, not guaranteed appointment times.
- Live Google OAuth requires valid `GOOGLE_CLIENT_ID` / `VITE_GOOGLE_CLIENT_ID` and matching Authorized JavaScript Origins in Google Cloud Console; automated backend tests mock `OAuth2Client.verifyIdToken`.
- No automated E2E Playwright/Cypress browser suite is configured; two-browser Socket.IO and Google OAuth popup flows require manual verification.
- In `development` mode, `isAllowedOrigin` permits any `http://localhost:<port>` or `http://127.0.0.1:<port>` origin; `production` strictly enforces `CLIENT_ORIGIN`.

## 30. Assessment Compliance Summary

All core MERN, MongoDB, Express, React, Socket.IO, security, and testing components are implemented and verified at the code and automated-test level. Remaining manual items for final submission are: capturing Code0 extension prompts/responses/screenshots in VS Code, capturing live app screenshots in `screenshots/`, and verifying live Google OAuth + two-browser Socket.IO in a browser.
