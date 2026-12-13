# TURNORA — Live Queue Management Platform

**GitHub Repository:** https://github.com/jaiwant03/Turnora  
**Live Frontend (Vercel):** https://turnora-eta.vercel.app  
**Live Backend (Render):** https://turnora.onrender.com  
**Demonstration Video:** `[Add Loom / YouTube / Drive demo link here]`

---

## 1. Project Name and Description

**TURNORA** is a full-stack MERN (MongoDB, Express.js, React, Node.js) + Socket.IO web application built to solve unnecessary physical waiting and manual queue management bottlenecks in small clinics.

Small clinics often rely on paper lists or verbal call-outs, leaving patients unaware of their turn and overwhelming receptionists with status inquiries. TURNORA connects **Patients** and **Clinic Owners / Receptionists** through verified Google Sign-In, persistent MongoDB queue records, sequential digital tokens, and real-time WebSocket updates.

---

## 2. Features and Functionality

- **Animated Splash & Light-Theme Landing Experience:** 5-second emerald-to-teal ECG splash intro shown once per browser session (`/`), followed by a full-width light-theme healthcare landing page (`/home`) featuring a fixed scroll-spy navbar, staggered hero heading animation, scroll-triggered count-up numbers (`AnimatedNumber`), editorial/asymmetric problem comparison, 5-step connected patient journey timeline, clinic staff workflow, and responsible data-handling overview.
- **Full-Bleed Google Sign-In & Role-Based Onboarding:** `@react-oauth/google` split-screen auth pages (`/login`, `/signup`, `/onboarding`) with server-side ID token verification (`google-auth-library`), `SameSite=None; Secure` HTTP-only JWT session cookies over HTTPS, and first-time role selection (`PATIENT` or `CLINIC_OWNER`).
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

- **Deployment & Cross-Origin Proxy:** `frontend/vercel.json` proxies `/api/*` to the Render backend (`https://turnora.onrender.com/api/*`) for first-party cookie persistence alongside SPA route rewrites.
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
2. Add **Authorized JavaScript origins**: `http://localhost:5173` (local) and `https://turnora-eta.vercel.app` (production).
3. Add **Authorized redirect URIs** (optional): `http://localhost:5000/api/auth/google/callback` and `https://turnora.onrender.com/api/auth/google/callback`.
4. Set the Client ID in both `backend/.env` (`GOOGLE_CLIENT_ID`) and `frontend/.env` (`VITE_GOOGLE_CLIENT_ID`). For Vercel production, set `VITE_API_BASE_URL=/api` (Config) to use the `vercel.json` proxy.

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

- **Code0 VS Code Extension (`frigga.code0`):** Installed in VS Code for assisting with application understanding, component/API review, database integration checks, debugging, and test verification (see the 5 specific Code0 tasks in Section 9 below once completed in VS Code).
- **Antigravity:** Used during project scaffolding, full-stack MERN + Socket.IO implementation, CORS/Vercel-Render cross-site cookie debugging (`vercel.json` proxy & `SameSite=None; Secure`), `DELETE /api/clinics/:id` CRUD completion, the light-theme healthcare UI/UX transformation (custom illustrations, `AnimatedNumber`, scroll-spy navbar, staggered hero reveal, distinct landing-page section layouts), and running automated Vitest, Supertest, React Testing Library, and Vite production build checks.

---

## 9. Three to Five Specific Code0 Development Tasks

> **Note:** Replace the placeholders below with your **genuine** Code0 (`frigga.code0`) VS Code extension sessions before final submission. Do not leave placeholder text if you have completed the tasks in VS Code.

### Task 1: Application & Architecture Understanding
- **How Code0 Helped:** `[Explain how Code0 helped analyze frontend/backend structure, routes, and state flow]`
- **What I Independently Verified:** `[Describe how you verified the explanation against backend/src/app.js, routes, and frontend/src/App.jsx]`
- **Final Outcome:** `[State the verified understanding or improvement]`

### Task 2: Google Authentication & Security Review
- **How Code0 Helped:** `[Explain how Code0 reviewed backend/src/services/authService.js, HTTP-only JWT cookies, and role checks]`
- **What I Independently Verified:** `[Describe verification via auth.test.js and middleware inspection]`
- **Final Outcome:** `[State the security verification outcome]`

### Task 3: MongoDB Integration & Queue Token Logic
- **How Code0 Helped:** `[Explain how Code0 reviewed Mongoose schemas, indexes, and atomic token allocation in queueService.js]`
- **What I Independently Verified:** `[Describe verification via queues.test.js concurrent join test and MongoDB Atlas ping]`
- **Final Outcome:** `[State the database integrity outcome]`

### Task 4: Real-Time Socket.IO Synchronization & Debugging
- **How Code0 Helped:** `[Explain how Code0 assisted with queueSocket.js room authorization and useQueueSocket.js]`
- **What I Independently Verified:** `[Describe verification via socket.test.js and two-browser live test]`
- **Final Outcome:** `[State the real-time update outcome]`

### Task 5: Automated Testing & Edge-Case Verification
- **How Code0 Helped:** `[Explain how Code0 assisted in reviewing Vitest/Supertest/RTL tests and edge cases]`
- **What I Independently Verified:** `[Describe running cd backend && npm test, cd frontend && npm test, and npm run build]`
- **Final Outcome:** `[State the final passing test and build outcome]`
