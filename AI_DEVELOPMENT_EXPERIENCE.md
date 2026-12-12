# AI Development Experience — TURNORA

This document records the factual AI-assisted development and verification log for **TURNORA – Live Queue Management Platform**.

> **Transparency Note:** Application architecture, implementation, debugging, and automated test execution were performed with **Antigravity**. The **Code0** (`frigga.code0`) VS Code extension is installed in the developer's VS Code environment; Code0-specific records below are intentionally left as manual templates because Antigravity cannot directly operate the Code0 sidebar UI, and no Code0 prompts, responses, or credit statistics are fabricated.

---

## Part 1: Recorded Antigravity Development Activities

### Activity 1 — Repository Initialization & Security Hygiene
- **Development Activity:** Git initialization and ignore rules setup
- **AI Tool Actually Used:** Antigravity
- **Prompt or Task Given:** Initialize Git and create `.gitignore` first so `.env`, `node_modules`, and build artifacts are never committed.
- **What the Tool Helped Implement:** Created `.gitignore` covering OS files, IDE folders, `.env` / `.env.*` (preserving `.env.example`), logs, and `node_modules/` / `dist/`.
- **What I Independently Verified:** Ran `git status --short` after creating `backend/.env` and `frontend/.env` to confirm neither file is tracked.
- **Final Outcome:** Clean Git working tree with zero exposed credentials.

### Activity 2 — Full-Stack MERN + Socket.IO Architecture & Implementation
- **Development Activity:** Designing and building Mongoose models, Express APIs, Google OAuth verification, Socket.IO rooms, and React UI.
- **AI Tool Actually Used:** Antigravity
- **Prompt or Task Given:** Build TURNORA end-to-end with Google Identity Services, HTTP-only JWT cookies, atomic sequential queue tokens, and real-time updates.
- **What the Tool Helped Implement:** Implemented `backend/src/` (`models/`, `validators/`, `middleware/`, `services/`, `controllers/`, `routes/`, `sockets/`) and `frontend/src/` (`pages/`, `components/`, `context/`, `hooks/`, `services/`).
- **What I Independently Verified:** Inspected route/controller separation, Zod validation schemas, partial unique indexes in `QueueSession` and `QueueToken`, and `OAuth2Client.verifyIdToken` audience validation.
- **Final Outcome:** Complete, modular MERN + Socket.IO application with no mock backend data.

### Activity 3 — Environment Configuration, CORS & Port Debugging
- **Development Activity:** Resolving `EADDRINUSE` on port 5000, Google `origin_mismatch` on port 5174, and `Origin not allowed by CORS`.
- **AI Tool Actually Used:** Antigravity
- **Prompt or Task Given:** Configure `backend/.env` with MongoDB Atlas, provide Google Cloud Console origin/redirect URLs, and fix CORS errors during local Vite development.
- **What the Tool Helped Implement:** Added `isAllowedOrigin()` in `backend/src/config/env.js` to allow `localhost` / `127.0.0.1` ports in development while enforcing strict `CLIENT_ORIGIN` allowlisting in production, and synced `VITE_GOOGLE_CLIENT_ID` to `frontend/.env`.
- **What I Independently Verified:** Verified live MongoDB Atlas connectivity (`db.admin().ping()` returned `{"ok":1}` on `turnora`) and re-ran backend Vitest tests.
- **Final Outcome:** Backend connects cleanly to MongoDB Atlas and accepts local Vite origins without CORS errors.

### Activity 4 — CRUD Completion, UI Feedback Polish & Automated Testing
- **Development Activity:** Adding clinic `DELETE /api/clinics/:id`, frontend `SuccessBanner` feedback, and comprehensive Vitest + Supertest + React Testing Library suites.
- **AI Tool Actually Used:** Antigravity
- **Prompt or Task Given:** Complete full assessment audit, fix missing CRUD/UX feedback, and verify all tests and production build.
- **What the Tool Helped Implement:** Added `deleteClinic` service/controller/route with ownership and active-queue guards, `SuccessBanner.jsx` in `PatientDashboard` and `ClinicDeskPage`, and backend/frontend test suites.
- **What I Independently Verified:** Executed `cd backend && npm test`, `cd frontend && npm test`, and `cd frontend && npm run build`.
- **Final Outcome:** All automated backend tests, frontend tests, and production Vite build passed.

---

## Part 2: Code0 VS Code Extension Activity Log (Manual Completion Required)

> Use the `frigga.code0` extension inside VS Code and replace the bracketed placeholders below with your **genuine** prompts, responses, independent checks, and screenshots.

### Code0 Activity 1 — Architecture Inspection
- **Development Activity:** Code0 analysis of Express middleware, routes, and React Router structure
- **AI Tool Actually Used:** Code0 (`frigga.code0` VS Code Extension)
- **Prompt or Task Given:** `[Pending genuine Code0 prompt]`
- **What the Tool Helped Implement:** `[Pending genuine Code0 response / explanation]`
- **What I Independently Verified:** `[Pending manual verification]`
- **Final Outcome:** `[Pending]`

### Code0 Activity 2 — Google Auth & Security Review
- **Development Activity:** Code0 review of `authService.js`, `auth.js`, and HTTP-only cookie settings
- **AI Tool Actually Used:** Code0 (`frigga.code0` VS Code Extension)
- **Prompt or Task Given:** `[Pending genuine Code0 prompt]`
- **What the Tool Helped Implement:** `[Pending genuine Code0 response / suggestions]`
- **What I Independently Verified:** `[Pending manual verification]`
- **Final Outcome:** `[Pending]`

### Code0 Activity 3 — MongoDB Schema & Atomic Token Logic Review
- **Development Activity:** Code0 review of `QueueSession.js`, `QueueToken.js`, and `queueService.js`
- **AI Tool Actually Used:** Code0 (`frigga.code0` VS Code Extension)
- **Prompt or Task Given:** `[Pending genuine Code0 prompt]`
- **What the Tool Helped Implement:** `[Pending genuine Code0 response / suggestions]`
- **What I Independently Verified:** `[Pending manual verification]`
- **Final Outcome:** `[Pending]`

### Code0 Activity 4 — Real-Time Socket.IO & Test Edge-Case Review
- **Development Activity:** Code0 review of `queueSocket.js`, `useQueueSocket.js`, and test suites
- **AI Tool Actually Used:** Code0 (`frigga.code0` VS Code Extension)
- **Prompt or Task Given:** `[Pending genuine Code0 prompt]`
- **What the Tool Helped Implement:** `[Pending genuine Code0 response / suggestions]`
- **What I Independently Verified:** `[Pending manual verification]`
- **Final Outcome:** `[Pending]`
