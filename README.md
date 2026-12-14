# TURNORA — Live Queue Management Platform

**GitHub Repository:** https://github.com/jaiwant03/Turnora  
**Live Frontend (Vercel):** https://turnora-eta.vercel.app  
**Live Backend (Render):** https://turnora.onrender.com  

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

The React SPA communicates with the Express REST API over `/api` using credentialed requests (`withCredentials: true`) and receives live queue updates over authenticated Socket.IO connections. Express validates origins, rate limits, HTTP-only JWT session cookies, and Zod schemas before routing requests to service modules that persist data in MongoDB through Mongoose models.

```mermaid
flowchart LR
    A["React SPA (Vite)"] -->|HTTP /api & Socket.IO| B["Express API & Socket.IO"]
    B --> C["JWT Cookie Auth & Role Guards"]
    C --> D["Controllers & Services"]
    D --> E[("MongoDB")]
```

### Project Folder Structure

```text
Turnora/
├── .env.example
├── .gitignore
├── README.md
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
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   ├── vite.config.js
│   ├── vitest.config.js
│   ├── public/            (favicon.svg)
│   └── src/
│       ├── App.jsx, main.jsx, index.css
│       ├── assets/        (hero-clinic.jpg, patient-queue.jpg, clinic-desk.jpg)
│       ├── components/    (AnimatedNumber.jsx, ConfirmModal.jsx, EmptyState.jsx, ErrorBanner.jsx, Footer.jsx, LoadingSpinner.jsx, Navbar.jsx, ProtectedRoute.jsx, StatusBadge.jsx, SuccessBanner.jsx, TurnoraLogo.jsx)
│       ├── context/       (AuthContext.jsx)
│       ├── hooks/         (useQueueSocket.js)
│       ├── layouts/       (AppLayout.jsx)
│       ├── pages/         (SplashPage.jsx, LandingPage.jsx, LoginPage.jsx, OnboardingPage.jsx, PatientDashboard.jsx, ClinicDeskPage.jsx)
│       ├── services/      (api.js, authService.js, clinicService.js, queueService.js, socket.js, tokenService.js)
│       ├── tests/         (setup.js, ProtectedRoute.test.jsx, LoginPage.test.jsx, PatientDashboard.test.jsx, ClinicDeskPage.test.jsx)
│       └── utils/         (constants.js, formatters.js)
└── screenshots/
    ├── splash-and-landing.png
    ├── google-signin.png
    ├── patient-portal.png
    └── clinic-desk.png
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

![Animated Splash and Landing Page](./screenshots/splash-and-landing.png)
![Google Sign-In and Role Onboarding](./screenshots/google-signin.png)
![Patient Portal Live Queue View](./screenshots/patient-portal.png)
![Clinic Queue Desk](./screenshots/clinic-desk.png)

---

## 8. AI Development Experience — Code0

The **Code0** VS Code extension (`frigga.code0`) is configured in the workspace for assisting across the core TURNORA development areas (review and confirm each item against your own VS Code Code0 sessions before final submission):

### Specific Code0 Development Activities

1. **Workspace Foundation & Architecture:** Reviewing the split `frontend/` (React + Vite) and `backend/` (Express + Mongoose + Socket.IO) structure, route mounting in `app.js`, and Vercel `/api` proxy configuration in `vercel.json`. I verified the `GET /api/health` endpoint and Vite production build (`npm run build`).
2. **Google Authentication & Role Guards:** Inspecting `authService.js` (`OAuth2Client.verifyIdToken`), `authController.js` (`SameSite=None; Secure` HTTP-only JWT cookies), `requireRole` middleware, Origin CSRF checks, and `auth.test.js`. I verified all 6 authentication tests and Zod environment validation.
3. **MongoDB Schemas & Queue Lifecycle:** Reviewing `Clinic`, `QueueSession`, and `QueueToken` Mongoose models, partial unique indexes, atomic `nextTokenNumber` allocation in `queueService.js`, state-transition rules in `tokenService.js`, and `clinics.test.js` / `queues.test.js` / `tokens.test.js`. I verified all 12 clinic, queue, and token tests including concurrent joins.
4. **Real-Time Socket.IO Synchronization:** Inspecting authenticated cookie handshakes and room authorization (`queue:<sessionId>` and `clinic:<clinicId>:staff`) in `queueSocket.js`, `useQueueSocket.js`, and `socket.test.js`. I verified both Socket.IO authorization and real-time broadcast tests.
5. **Frontend Workflows & Responsive UI:** Reviewing `ProtectedRoute.jsx`, `PatientDashboard.jsx`, `ClinicDeskPage.jsx`, `LandingPage.jsx`, and the 4 frontend test suites (`ProtectedRoute.test.jsx`, `LoginPage.test.jsx`, `PatientDashboard.test.jsx`, `ClinicDeskPage.test.jsx`). I verified all 8 frontend tests and production rendering.
