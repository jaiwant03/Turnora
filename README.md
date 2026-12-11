# TURNORA — Live Queue Management Platform

TURNORA is a full-stack MERN (MongoDB, Express.js, React, Node.js) + Socket.IO application designed to eliminate unnecessary physical waiting and manual queue chaos in small clinics.

---

## 1. Real-World Problem Statement

Small clinics frequently manage walk-in patients using paper lists, verbal call-outs, or ad-hoc spreadsheets. This creates:
- **Zero visibility for patients:** People arrive early and wait in crowded rooms without knowing how many patients are ahead or when they will be seen.
- **Reception bottlenecks:** Staff repeatedly answer status questions, struggle to handle skipped or cancelled turns, and risk calling duplicate numbers.
- **Unstructured handoffs:** No clear lifecycle tracking from waiting → called → serving → completed.

## 2. Solution Overview

TURNORA connects **Patients** and **Clinic Owners / Receptionists** through a live digital queue system backed by MongoDB and Socket.IO:
- **Clinic Staff** register their clinic, configure average consultation duration, open a daily queue session, and operate a fast, focused Queue Desk (`Call Next`, `Start Serving`, `Mark Completed`, `Skip`, `Cancel`, `Pause`, `Resume`, `Close`).
- **Patients** browse active clinics, join a queue with a single tap, receive an atomically allocated sequential digital token, and track their live position, people ahead, and estimated wait time in real time.

## 3. Features

- **Animated Brand Splash & Landing Experience:** 5-second initial SVG/CSS logo intro (once per browser session) followed by a responsive landing page.
- **Genuine Google Authentication:** `@react-oauth/google` on the frontend + `google-auth-library` ID token verification on the backend, issuing HTTP-only JWT session cookies.
- **First-Time Onboarding & Role Selection:** Returning users sign in immediately; new users select `Patient` or `Clinic Owner` and persist their profile in MongoDB.
- **Atomic Sequential Token Allocation:** Concurrent queue joins are serialized atomically via MongoDB `findOneAndUpdate` and protected by partial unique indexes.
- **Strict Queue Lifecycle State Machine:** Enforces valid transitions (`WAITING`, `CALLED`, `SERVING`, `COMPLETED`, `SKIPPED`, `CANCELLED`) and prevents calling multiple patients simultaneously.
- **Real-Time Socket.IO Updates:** Authenticated socket connections with authorized `queue:<sessionId>` and `clinic:<clinicId>:staff` rooms.
- **Privacy-First Design:** Stores zero medical records or clinical notes—strictly queue operations.

## 4. Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite, JavaScript, CSS3, React Router v6, Axios, Socket.IO Client, Lucide React, `@react-oauth/google` |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose, Socket.IO, `google-auth-library`, `jsonwebtoken`, Helmet, CORS, `express-rate-limit`, Zod |
| **Testing** | Vitest, Supertest, React Testing Library, `mongodb-memory-server`, `socket.io-client` |

## 5. Architecture Diagram

```text
+-------------------------------------------------------------------+
|                        React + Vite Frontend                      |
|  Splash -> Landing -> Google Login/Onboarding                     |
|  Patient Portal (/patient)  |  Clinic Queue Desk (/clinic-desk)   |
+---------------+-------------------------------+-------------------+
                | HTTPS / Cookies (Axios)       | WebSocket (Socket.IO)
                v                               v
+-------------------------------------------------------------------+
|                   Express.js + Socket.IO Server                   |
|  Helmet + CORS + Rate Limiter + Sanitizer + Zod + JWT Auth        |
|  Routes -> Controllers -> Services -> Mongoose Models             |
+-------------------------------+-----------------------------------+
                                |
                                v
+-------------------------------------------------------------------+
|                         MongoDB Database                          |
|  users | clinics | queuesessions | queuetokens                    |
+-------------------------------------------------------------------+
```

## 6. Application Workflows

### Patient Workflow
1. Sign in with Google → complete onboarding as `Patient` (first time only).
2. Search/browse registered clinics with `OPEN` or `PAUSED` queue sessions.
3. Click **Join Queue** → receive sequential token (e.g., `#14`).
4. View live **Queue Position**, **People Ahead**, and **Estimated Wait Time** (`activeAhead × averageServiceMinutes`).
5. Receive instant Socket.IO updates when called (`CALLED`) or served (`SERVING`), or click **Leave Queue** to cancel.

### Clinic Owner Workflow
1. Sign in with Google → complete onboarding as `Clinic Owner`.
2. Register clinic profile (name, address, contact, average service minutes).
3. Click **Open Daily Queue** to start a `QueueSession`.
4. Click **Call Next Patient** → **Mark as Serving** → **Mark Completed** (or **Skip** / **Cancel**).
5. Use **Pause Queue** / **Resume Queue** during breaks and **Close Session** at end of day.

## 7. MongoDB Collection Descriptions

- **`users`**: `name`, `email` (unique), `googleId` (unique), `profileImage`, `role` (`PATIENT` | `CLINIC_OWNER`), `createdAt`, `updatedAt`.
- **`clinics`**: `name`, `description`, `address`, `contactNumber`, `ownerId` (ref `User`), `averageServiceMinutes`, `isActive`, `createdAt`, `updatedAt`.
- **`queuesessions`**: `clinicId` (ref `Clinic`), `sessionDate` (`YYYY-MM-DD`), `status` (`OPEN` | `PAUSED` | `CLOSED`), `nextTokenNumber`, `currentServingTokenId`, `createdAt`, `updatedAt`. Partial unique index ensures at most one active (`OPEN`/`PAUSED`) session per clinic.
- **`queuetokens`**: `clinicId`, `sessionId`, `patientId`, `tokenNumber`, `status`, `joinedAt`, `calledAt`, `startedAt`, `completedAt`, `updatedAt`. Unique compound index on `(sessionId, tokenNumber)` and partial unique index on `(sessionId, patientId)` for active statuses prevent duplicate joins.

## 8. API Documentation

Full endpoint specifications, request/response schemas, and Socket.IO event contracts are documented in [docs/API.md](./docs/API.md).

## 9. Prerequisites

- **Node.js** v20+ (tested on v22.23.2) and **npm** v10+
- **MongoDB** (local Community Server or MongoDB Atlas URI)
- **Google Cloud Console** OAuth 2.0 Web Client ID

## 10. Installation Instructions

```bash
# 1. Install backend dependencies
cd backend
npm install

# 2. Install frontend dependencies
cd ../frontend
npm install
```

## 11. Environment Configuration

Copy the example files and fill in your credentials:

- `backend/.env.example` → `backend/.env`
- `frontend/.env.example` → `frontend/.env`

See `.env.example` at the repository root for all variables:
- Backend: `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `GOOGLE_CLIENT_ID`, `CLIENT_ORIGIN`, `COOKIE_NAME`
- Frontend: `VITE_API_BASE_URL`, `VITE_SOCKET_URL`, `VITE_GOOGLE_CLIENT_ID`

## 12. Google Authentication Setup

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create or select a project.
2. Navigate to **APIs & Services → OAuth consent screen**, configure **External** (or Internal), and add your test users if in Testing mode.
3. Navigate to **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
4. Select **Web application**.
5. Under **Authorized JavaScript origins**, add:
   - `http://localhost:5173`
   - `http://127.0.0.1:5173`
6. Copy the **Client ID** into both `backend/.env` (`GOOGLE_CLIENT_ID`) and `frontend/.env` (`VITE_GOOGLE_CLIENT_ID`).

## 13. MongoDB Configuration

Set `MONGODB_URI` in `backend/.env`:
- Local MongoDB: `mongodb://127.0.0.1:27017/turnora`
- MongoDB Atlas: `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/turnora?retryWrites=true&w=majority`

## 14. Startup Commands

### Backend Startup
```bash
cd backend
npm run dev
```

### Frontend Startup
```bash
cd frontend
npm run dev
```

## 15. Testing Instructions

Detailed test coverage is documented in [docs/TESTING.md](./docs/TESTING.md).

```bash
# Backend integration & Socket.IO tests (uses isolated mongodb-memory-server)
cd backend
npm test

# Frontend unit & component tests
cd frontend
npm test

# Frontend production build verification
cd frontend
npm run build
```

## 16. Screenshots

Place captured application screenshots in the `screenshots/` directory and link them here:
- `screenshots/splash.png` — Animated TURNORA intro
- `screenshots/landing.png` — Landing page
- `screenshots/patient-portal.png` — Patient live token view
- `screenshots/clinic-desk.png` — Clinic Queue Desk

## 17. Known Limitations

- Estimated wait times use `activeAhead × averageServiceMinutes` and are explicitly labeled as estimates rather than guaranteed appointment times.
- Google OAuth sign-in requires valid `GOOGLE_CLIENT_ID` / `VITE_GOOGLE_CLIENT_ID` credentials in `.env` files.
- SMS/email push notifications are out of scope; real-time updates are delivered to connected browser sessions via Socket.IO.

## 18. Security Considerations

- Google ID tokens are verified server-side against `GOOGLE_CLIENT_ID`; client-supplied user IDs or existing-user role overrides are never trusted.
- Sessions use `HttpOnly`, `SameSite=Lax` (and `Secure` in production) JWT cookies.
- State-changing endpoints validate `Origin` against `CLIENT_ORIGIN` allowlist, sanitize `$`/`.` keys to prevent NoSQL operator injection, enforce Zod schemas, apply `helmet` headers, and rate-limit API/auth routes.
- Socket.IO handshakes authenticate the HTTP-only cookie and restrict `clinic:<id>:staff` rooms to verified clinic owners.

## 19. Code0 AI Development Experience

Use the templates below to record genuine Code0 VS Code extension usage during inspection, verification, and refinement of this codebase:

### Activity 1: Project Architecture Analysis
- **Prompt Used:** `[Record your actual Code0 prompt]`
- **Assistance Received:** `[Summarize Code0's architectural explanation]`
- **Independent Verification:** `[How you verified routes, services, and models in code]`
- **Final Outcome:** `[Resulting understanding or improvement]`

### Activity 2: Google Authentication Implementation Review
- **Prompt Used:** `[Record your actual Code0 prompt]`
- **Assistance Received:** `[Summarize Code0's review of OAuth & JWT cookie flow]`
- **Independent Verification:** `[How you verified token audience checks and auth tests]`
- **Final Outcome:** `[Resulting security verification or fix]`

### Activity 3: MongoDB Schema & API Development
- **Prompt Used:** `[Record your actual Code0 prompt]`
- **Assistance Received:** `[Summarize Code0's feedback on indexes and atomic token allocation]`
- **Independent Verification:** `[How you verified concurrent join tests and Mongoose indexes]`
- **Final Outcome:** `[Resulting schema/API confidence or refinement]`

### Activity 4: Real-Time Socket.IO Debugging
- **Prompt Used:** `[Record your actual Code0 prompt]`
- **Assistance Received:** `[Summarize Code0's analysis of socket rooms and handshake auth]`
- **Independent Verification:** `[How you verified socket.test.js and live browser updates]`
- **Final Outcome:** `[Resulting real-time verification]`

### Activity 5: Test Generation, Debugging & Refactoring
- **Prompt Used:** `[Record your actual Code0 prompt]`
- **Assistance Received:** `[Summarize Code0's test/refactoring suggestions]`
- **Independent Verification:** `[Actual Vitest / Supertest / RTL commands run and verified]`
- **Final Outcome:** `[Final passing test suite outcome]`
