import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';
import { env, isAllowedOrigin } from '../config/env.js';
import { Clinic } from '../models/Clinic.js';
import { QueueSession } from '../models/QueueSession.js';
import { User, USER_ROLES } from '../models/User.js';

let ioInstance = null;

function parseCookies(cookieHeader = '') {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    cookies[key] = val;
  }
  return cookies;
}

export function initQueueSocket(httpServer) {
  ioInstance = new Server(httpServer, {
    cors: {
      origin(origin, callback) {
        if (isAllowedOrigin(origin)) {
          callback(null, true);
        } else {
          callback(new Error('Origin not allowed by CORS'));
        }
      },
      credentials: true
    }
  });

  // Authenticate every Socket.IO handshake via HTTP-only session cookie
  ioInstance.use(async (socket, next) => {
    try {
      const cookies = parseCookies(socket.handshake.headers.cookie);
      const token = cookies[env.COOKIE_NAME];
      if (!token) {
        return next(new Error('Authentication required'));
      }

      const decoded = jwt.verify(token, env.JWT_SECRET);
      const user = await User.findById(decoded.sub).select('_id name role');
      if (!user) {
        return next(new Error('User not found'));
      }

      socket.user = {
        id: user._id.toString(),
        name: user.name,
        role: user.role
      };
      return next();
    } catch {
      return next(new Error('Invalid or expired session'));
    }
  });

  ioInstance.on('connection', (socket) => {
    // Personal room for patient-specific updates
    socket.join(`patient:${socket.user.id}`);

    socket.on('queue:subscribe', async ({ sessionId } = {}, callback) => {
      try {
        if (!sessionId || typeof sessionId !== 'string') {
          callback?.({ ok: false, message: 'sessionId is required' });
          return;
        }

        const session = await QueueSession.findById(sessionId).select('_id clinicId');
        if (!session) {
          callback?.({ ok: false, message: 'Queue session not found' });
          return;
        }

        // Clinic owners may only subscribe to their own clinic's queue sessions
        if (socket.user.role === USER_ROLES.CLINIC_OWNER) {
          const clinic = await Clinic.findById(session.clinicId).select('ownerId');
          if (!clinic || clinic.ownerId.toString() !== socket.user.id) {
            callback?.({ ok: false, message: 'Unauthorized queue subscription' });
            return;
          }
        }

        const room = `queue:${session._id.toString()}`;
        await socket.join(room);
        callback?.({ ok: true, room });
      } catch {
        callback?.({ ok: false, message: 'Failed to subscribe to queue' });
      }
    });

    socket.on('queue:unsubscribe', async ({ sessionId } = {}) => {
      if (sessionId && typeof sessionId === 'string') {
        await socket.leave(`queue:${sessionId}`);
      }
    });

    socket.on('clinic:subscribe', async ({ clinicId } = {}, callback) => {
      try {
        if (socket.user.role !== USER_ROLES.CLINIC_OWNER) {
          callback?.({ ok: false, message: 'Only clinic staff can subscribe to clinic desk room' });
          return;
        }
        if (!clinicId || typeof clinicId !== 'string') {
          callback?.({ ok: false, message: 'clinicId is required' });
          return;
        }

        const clinic = await Clinic.findById(clinicId).select('ownerId');
        if (!clinic || clinic.ownerId.toString() !== socket.user.id) {
          callback?.({ ok: false, message: 'Unauthorized clinic subscription' });
          return;
        }

        const room = `clinic:${clinic._id.toString()}:staff`;
        await socket.join(room);
        callback?.({ ok: true, room });
      } catch {
        callback?.({ ok: false, message: 'Failed to subscribe to clinic desk' });
      }
    });
  });

  return ioInstance;
}

export function getIO() {
  return ioInstance;
}

/**
 * Emits sanitized queue events to authorized session and staff rooms.
 * Never broadcasts sensitive patient details.
 */
export function emitQueueEvent(sessionId, clinicId, eventName, payload) {
  if (!ioInstance) return;

  const publicPayload = {
    sessionId: sessionId.toString(),
    clinicId: clinicId.toString(),
    ...payload
  };

  ioInstance.to(`queue:${sessionId.toString()}`).emit(eventName, publicPayload);
  ioInstance.to(`clinic:${clinicId.toString()}:staff`).emit(eventName, publicPayload);
}
