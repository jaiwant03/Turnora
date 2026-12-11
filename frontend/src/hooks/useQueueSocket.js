import { useEffect, useRef } from 'react';
import { getSocket } from '../services/socket';

export function useQueueSocket({ sessionId, clinicId, onEvent }) {
  const onEventRef = useRef(onEvent);
  onEventRef.current = onEvent;

  useEffect(() => {
    if (!sessionId && !clinicId) return undefined;

    const socket = getSocket();
    if (!socket.connected) {
      socket.connect();
    }

    const subscribe = () => {
      if (sessionId) {
        socket.emit('queue:subscribe', { sessionId });
      }
      if (clinicId) {
        socket.emit('clinic:subscribe', { clinicId });
      }
    };

    if (socket.connected) {
      subscribe();
    }
    socket.on('connect', subscribe);

    const events = [
      'queue:updated',
      'token:called',
      'token:serving',
      'token:completed',
      'token:skipped',
      'queue:paused',
      'queue:resumed',
      'queue:closed'
    ];

    const handlers = events.map((eventName) => {
      const handler = (payload) => {
        onEventRef.current?.(eventName, payload);
      };
      socket.on(eventName, handler);
      return { eventName, handler };
    });

    return () => {
      socket.off('connect', subscribe);
      for (const { eventName, handler } of handlers) {
        socket.off(eventName, handler);
      }
      if (sessionId) {
        socket.emit('queue:unsubscribe', { sessionId });
      }
    };
  }, [sessionId, clinicId]);
}
