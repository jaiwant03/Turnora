# TURNORA Testing Documentation

## Test Architecture

- **Backend (`backend/tests/`)**: Uses **Vitest**, **Supertest**, **Socket.IO Client**, and **mongodb-memory-server** so every test runs against a real MongoDB engine in complete isolation without touching any local or production MongoDB database.
- **Frontend (`frontend/src/tests/`)**: Uses **Vitest**, **React Testing Library**, **@testing-library/jest-dom**, **@testing-library/user-event**, and **jsdom**.

## Running Tests

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Frontend Production Build
```bash
cd frontend
npm run build
```

## Covered Scenarios

### Backend (`5` suites, `19` tests)
1. **Authentication & Authorization (`auth.test.js`)**
   - Health endpoint check
   - Unauthenticated route protection (`401`)
   - Google ID token verification, onboarding flow, HTTP-only cookie issuance, returning user role preservation
   - Invalid Google token rejection (`401`)
   - Role-based access control (`403` when patient attempts clinic creation)
   - Logout and cookie clearing
2. **Clinics (`clinics.test.js`)**
   - Clinic registration and profile update
   - Duplicate clinic name rejection (`409`) and invalid payload validation (`400`)
   - Ownership enforcement (`403` for non-owner updates)
3. **Queues (`queues.test.js`)**
   - Sequential token allocation and duplicate active join prevention (`409`)
   - Concurrent queue joins (5 simultaneous patients -> unique sequential tokens 1..5)
   - Pause, resume, close lifecycle, and blocking `next` when paused or `join` when closed
   - Unauthorized queue modification rejection (`403`)
4. **Tokens (`tokens.test.js`)**
   - Queue position and estimated wait-time calculation
   - `CALLED -> SERVING -> COMPLETED` transitions and double-call prevention (`409`)
   - Skipping tokens and invalid state transition rejection (`400`)
   - Patient leaving own token and `403` when attempting to leave another patient's token
5. **Real-Time Socket.IO (`socket.test.js`)**
   - Unauthenticated socket handshake rejection
   - Authorized patient receives `token:called` in real time
   - Unauthorized patient and non-owner clinic staff blocked from `clinic:<id>:staff` room

### Frontend (`4` suites, `8` tests)
1. **ProtectedRoute (`ProtectedRoute.test.jsx`)**: Loading state, unauthenticated redirect to `/login`, role mismatch redirect.
2. **LoginPage (`LoginPage.test.jsx`)**: Sign-in rendering and authenticated redirect.
3. **PatientDashboard (`PatientDashboard.test.jsx`)**: Error banner state, clinic listing, joining queue, active token metrics (`#3`, `~20 min`).
4. **ClinicDeskPage (`ClinicDeskPage.test.jsx`)**: Queue desk rendering, calling next patient, and transitioning to `Mark as Serving`.
