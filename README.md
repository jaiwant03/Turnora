# TURNORA — Live Queue Management Platform

---

## 1. Project Name and Description

**TURNORA** is a full-stack MERN (MongoDB, Express.js, React, Node.js) + Socket.IO web application built to solve unnecessary physical waiting and manual queue management bottlenecks in small clinics.

Small clinics often rely on paper lists or verbal call-outs, leaving patients unaware of their turn and overwhelming receptionists with status inquiries. TURNORA connects **Patients** and **Clinic Owners / Receptionists** through verified Google Sign-In, persistent MongoDB queue records, sequential digital tokens, and real-time WebSocket updates.

---

## 2. Features and Functionality

- **Animated Splash & Landing Experience:** 5-second SVG/CSS logo intro shown once per browser session (`/`), followed by a responsive landing page (`/home`).
- **Google Sign-In & Role-Based Onboarding:** `@react-oauth/google` on the frontend with server-side ID token verification (`google-auth-library`), HTTP-only JWT session cookies, and first-time role selection (`PATIENT` or `CLINIC_OWNER`).
- **Patient Portal (`/patient`):**
  - Search and browse registered clinics with live queue status (`OPEN`, `PAUSED`, `CLOSED`).
  - Join an active queue to receive an atomically allocated sequential digital token.
  - View live queue position, number of people ahead, and estimated wait time (`activeAhead × averageServiceMinutes`).
  - Leave an active queue (with confirmation modal) and review recent queue activity.
- **Clinic Queue Desk (`/clinic-desk`):**
  - Clinic CRUD: register, edit settings (including average service duration), and delete clinics when no queue session is active.
  - Session lifecycle controls: open daily queue, pause, resume, and close session.
  - Token lifecycle operations: **Call Next Patient**, **Mark as Serving**, **Mark Completed**, **Skip**, and **Cancel** with strict state-transition validation.
- **Real-Time Socket.IO Synchronization:** Authenticated WebSocket rooms (`queue:<sessionId>` and `clinic:<clinicId>:staff`) broadcast updates immediately after MongoDB writes.
- **Security & Validation:** `helmet`, CORS origin allowlisting, `express-rate-limit`, `$`/`.` input sanitization, Zod schema validation, and role/ownership authorization.

---

## 3. Technologies Used

- **Frontend:** React 18, Vite 6, JavaScript, CSS3, React Router v6, Axios, Socket.IO Client, Lucide React, `@react-oauth/google`
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, Socket.IO, `google-auth-library`, `jsonwebtoken`, `cookie-parser`, Helmet, CORS, `express-rate-limit`, Zod
- **Testing:** Vitest, Supertest, React Testing Library, `@testing-library/jest-dom`, `jsdom`, `mongodb-memory-server`, `socket.io-client`

---

## 4. Application Architecture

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

- **Database Collections:** `users` (Google identity & role), `clinics` (clinic profile & average service minutes), `queuesessions` (daily `OPEN` / `PAUSED` / `CLOSED` state & atomic `nextTokenNumber`), and `queuetokens` (sequential tokens with `WAITING`, `CALLED`, `SERVING`, `COMPLETED`, `SKIPPED`, `CANCELLED` lifecycle).
- **API Endpoints:** `/api/health`, `/api/auth/*` (`google`, `me`, `logout`), `/api/clinics` (`GET`, `POST`, `PATCH`, `DELETE`), `/api/queues` (`POST /`, `POST /join`, `GET /clinic/:clinicId`, `GET /:id`, `POST /:id/next|pause|resume|close`), and `/api/tokens` (`GET /my`, `PATCH /:id/status`, `POST /:id/leave`).

---

## 5. Setup and Installation Instructions

### Prerequisites
- Node.js v20+ and npm v10+
- MongoDB (local Community Server or MongoDB Atlas)
- Google Cloud Console OAuth 2.0 Web Client ID

### Install Dependencies
```powershell
cd backend
npm install

cd ..\frontend
npm install
```

### Configure Environment Variables
Copy `backend/.env.example` → `backend/.env` and `frontend/.env.example` → `frontend/.env` (never commit `.env` files):

- **`backend/.env`:** `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `COOKIE_NAME`, `CLIENT_ORIGIN`, `GOOGLE_CLIENT_ID`
- **`frontend/.env`:** `VITE_API_BASE_URL`, `VITE_SOCKET_URL`, `VITE_GOOGLE_CLIENT_ID`

### Google OAuth Setup
1. In Google Cloud Console, configure the **OAuth consent screen** and create a **Web application** OAuth Client ID.
2. Add **Authorized JavaScript origins**: `http://localhost:5173` (and `http://127.0.0.1:5173`).
3. Add **Authorized redirect URIs** (optional): `http://localhost:5000/api/auth/google/callback`.
4. Set the Client ID in both `backend/.env` (`GOOGLE_CLIENT_ID`) and `frontend/.env` (`VITE_GOOGLE_CLIENT_ID`).

---

## 6. Instructions to Run the Application

Open two PowerShell terminals:

```powershell
# Terminal 1 — Start Backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Start Frontend (http://localhost:5173)
cd frontend
npm run dev
```

### Run Automated Tests & Production Build
```powershell
# Backend integration & Socket.IO tests (isolated mongodb-memory-server)
cd backend
npm test

# Frontend unit & component tests + production build
cd frontend
npm test
npm run build
```

---

## 7. Screenshots or Short Demonstration

Place captured application screenshots in `screenshots/` before final submission:
- `[Pending capture]` `screenshots/splash-and-landing.png` — Animated splash & landing page
- `[Pending capture]` `screenshots/google-signin.png` — Google authentication & role onboarding
- `[Pending capture]` `screenshots/patient-portal.png` — Patient live queue token & wait estimate
- `[Pending capture]` `screenshots/clinic-desk.png` — Clinic Queue Desk operations

---

## 8. AI Development Experience

- **Antigravity:** Used to design and implement the MERN + Socket.IO application (`backend/` and `frontend/`), debug local CORS/port configuration, add `DELETE /api/clinics/:id` and UI feedback banners, and run automated Vitest, Supertest, React Testing Library, and Vite production build checks.
- **Code0 (`frigga.code0`):** Installed in VS Code for the Frigga Cloud assessment; see Section 9 below.

---

## 9. Three to Five Specific Code0 Development Tasks

> **Note:** No genuine Code0 (`frigga.code0`) VS Code extension prompts, responses, or usage logs have been executed yet through this automated session. Do not treat placeholder items as completed Code0 evidence. Run these tasks inside VS Code's Code0 panel and replace each placeholder with your actual prompts, responses, and outcomes:

1. **Architecture & Route Review:** `[Pending genuine Code0 prompt, response, and verification]`
2. **Google Auth & Session Security Review:** `[Pending genuine Code0 prompt, response, and verification]`
3. **MongoDB Schema & Atomic Token Logic Review:** `[Pending genuine Code0 prompt, response, and verification]`
4. **Socket.IO Real-Time Room Synchronization Review:** `[Pending genuine Code0 prompt, response, and verification]`
5. **Test Coverage & Edge-Case Analysis:** `[Pending genuine Code0 prompt, response, and verification]`
