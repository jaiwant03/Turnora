# TURNORA API Documentation

Base URL (local development): `http://localhost:5000/api`

All responses follow a consistent JSON envelope:

```json
{
  "success": true,
  "message": "Human-readable status message",
  "data": {}
}
```

Error responses:

```json
{
  "success": false,
  "message": "Error description",
  "code": "MACHINE_READABLE_CODE",
  "details": []
}
```

---

## Health

### `GET /api/health`
Returns server health and current timestamp.

---

## Authentication

### `POST /api/auth/google`
Verifies a Google Identity Services ID token on the server, finds or creates the user in MongoDB, and issues an HTTP-only JWT cookie (`turnora_session`).

- **Body:**
  - `credential` (string, Google ID token) OR `onboardingToken` (string, 15m JWT from step 1)
  - `role` (`"PATIENT"` | `"CLINIC_OWNER"`, required only for first-time registration)
  - `name` (string, optional display name override during onboarding)
- **Response (Returning or Completed):** `200 OK` with `{ needsOnboarding: false, user }` and `Set-Cookie: turnora_session=...; HttpOnly; SameSite=Lax`.
- **Response (First-Time User without role):** `200 OK` with `{ needsOnboarding: true, onboardingToken, profile }`.

### `GET /api/auth/me`
Protected. Returns the currently authenticated user from the HTTP-only session cookie.

### `POST /api/auth/logout`
Clears the `turnora_session` cookie.

---

## Clinics (Authenticated)

### `GET /api/clinics`
Lists active clinics with current active queue summary (`waitingCount`, `estimatedWaitMinutes`, `status`).
- Query params: `search` (string), `mine` (`"true"` to list only clinics owned by the authenticated user).

### `GET /api/clinics/:id`
Returns a single clinic and its active queue summary.

### `POST /api/clinics` (`CLINIC_OWNER` only)
Registers a new clinic.
- **Body:** `{ name, description, address, contactNumber, averageServiceMinutes }`

### `PATCH /api/clinics/:id` (`CLINIC_OWNER` owner only)
Updates clinic profile or `averageServiceMinutes`.

---

## Queues (Authenticated)

### `POST /api/queues` (`CLINIC_OWNER` only)
Opens a new daily queue session for a clinic (`status: "OPEN"`). Fails with `409` if an `OPEN` or `PAUSED` session already exists.
- **Body:** `{ clinicId, sessionDate? }`

### `GET /api/queues/clinic/:clinicId`
Returns the active (or latest) queue snapshot for a clinic.

### `GET /api/queues/:id`
Returns the queue snapshot by `sessionId`.

### `POST /api/queues/join` (`PATIENT` only)
Atomically allocates the next sequential token number for the patient. Fails with `409` if the patient already has an active token in the session, or `400` if the session is `CLOSED`.
- **Body:** `{ clinicId }` or `{ sessionId }`

### `POST /api/queues/:id/next` (`CLINIC_OWNER` owner only)
Calls the next `WAITING` token (`CALLED`). Rejects if queue is `PAUSED`/`CLOSED` or if another token is currently `CALLED`/`SERVING`.

### `POST /api/queues/:id/pause` (`CLINIC_OWNER` owner only)
Pauses an `OPEN` queue (`PAUSED`).

### `POST /api/queues/:id/resume` (`CLINIC_OWNER` owner only)
Resumes a `PAUSED` queue (`OPEN`).

### `POST /api/queues/:id/close` (`CLINIC_OWNER` owner only)
Closes the queue session (`CLOSED`) and marks remaining `WAITING`/`CALLED` tokens as `CANCELLED`.

---

## Tokens (Authenticated)

### `GET /api/tokens/my` (`PATIENT` only)
Returns the patient's active and recent tokens with calculated `peopleAhead`, `queuePosition`, `estimatedWaitMinutes`, and `isEstimate: true`.

### `PATCH /api/tokens/:id/status` (`CLINIC_OWNER` owner only)
Transitions a token along valid lifecycle states:
- `WAITING` -> `CANCELLED`
- `CALLED` -> `SERVING` | `SKIPPED` | `CANCELLED`
- `SERVING` -> `COMPLETED` | `SKIPPED` | `CANCELLED`

### `POST /api/tokens/:id/leave` (`PATIENT` owner only)
Allows a patient to cancel their own `WAITING` or `CALLED` token.

---

## Socket.IO Events

Handshake authenticates via the `turnora_session` HTTP-only cookie.

### Client -> Server
- `queue:subscribe` (`{ sessionId }`, ack callback)
- `queue:unsubscribe` (`{ sessionId }`)
- `clinic:subscribe` (`{ clinicId }`, `CLINIC_OWNER` owner only, ack callback)

### Server -> Client
- `queue:updated`
- `token:called`
- `token:serving`
- `token:completed`
- `token:skipped`
- `queue:paused`
- `queue:resumed`
- `queue:closed`
