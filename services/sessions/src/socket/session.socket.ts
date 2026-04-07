import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import config from '../config';
import logger, { logAgora } from '../utils/logger';

const { JWT_SECRET } = config;

interface SocketUser {
  userId: string;
  role: string;
  sessionId: string;
}

interface WhiteboardState {
  elements: any[];
  version: number;
}

const sessionParticipants = new Map<string, Set<string>>();
const whiteboardStates = new Map<string, WhiteboardState>();

export function initializeSocket(io: Server): void {
  io.on('connection', (socket: Socket) => {
    logger.info(`[SOCKET] Client connected: ${socket.id}`);

    // Authenticate socket connection
    socket.on('authenticate', async (data: { token: string }) => {
      try {
        const decoded = jwt.verify(data.token, JWT_SECRET) as any;
        socket.data.user = {
          userId: decoded.userId,
          role: decoded.role,
        };
        socket.emit('authenticated', { success: true });
        logger.info(`[SOCKET] User authenticated: ${decoded.userId}`);
      } catch (error) {
        socket.emit('authenticated', { success: false, error: 'Invalid token' });
      }
    });

    // Join session room
    socket.on('session:join', async (data: { sessionId: string; agoraChannel: string }) => {
      const { sessionId, agoraChannel } = data;
      const userId = socket.data.user?.userId;

      if (!userId) {
        socket.emit('error', { message: 'Not authenticated' });
        return;
      }

      // Join both socket room and Agora channel room
      socket.join(`session:${sessionId}`);
      socket.join(`agora:${agoraChannel}`);

      // Track participant
      if (!sessionParticipants.has(sessionId)) {
        sessionParticipants.set(sessionId, new Set());
      }
      sessionParticipants.get(sessionId)!.add(userId);

      logAgora.channelJoined(agoraChannel, userId);

      // Notify others in the session
      socket.to(`session:${sessionId}`).emit('participant:joined', {
        sessionId,
        userId,
        timestamp: new Date().toISOString(),
      });

      // Send current participant count
      const participantCount = sessionParticipants.get(sessionId)?.size || 0;
      io.to(`session:${sessionId}`).emit('session:participants', {
        sessionId,
        count: participantCount,
      });

      // Initialize whiteboard state if first participant
      if (participantCount === 1) {
        whiteboardStates.set(sessionId, { elements: [], version: 0 });
      }
    });

    // Leave session room
    socket.on('session:leave', (data: { sessionId: string }) => {
      const { sessionId } = data;
      const userId = socket.data.user?.userId;

      socket.leave(`session:${sessionId}`);

      // Remove from participants
      const participants = sessionParticipants.get(sessionId);
      if (participants) {
        participants.delete(userId);
        if (participants.size === 0) {
          sessionParticipants.delete(sessionId);
          whiteboardStates.delete(sessionId);
        }
      }

      if (userId) {
        logAgora.channelLeft(sessionId, userId);

        socket.to(`session:${sessionId}`).emit('participant:left', {
          sessionId,
          userId,
          timestamp: new Date().toISOString(),
        });
      }

      const participantCount = sessionParticipants.get(sessionId)?.size || 0;
      io.to(`session:${sessionId}`).emit('session:participants', {
        sessionId,
        count: participantCount,
      });
    });

    // Session started (tutor joins)
    socket.on('session:started', (data: { sessionId: string }) => {
      const { sessionId } = data;

      logger.info(`[SESSION STARTED] ${sessionId}`);

      // Broadcast to all participants
      io.to(`session:${sessionId}`).emit('session:started', {
        sessionId,
        startedAt: new Date().toISOString(),
      });
    });

    // Session ended
    socket.on('session:ended', (data: { sessionId: string }) => {
      const { sessionId } = data;

      logger.info(`[SESSION ENDED] ${sessionId}`);

      // Broadcast to all participants
      io.to(`session:${sessionId}`).emit('session:ended', {
        sessionId,
        endedAt: new Date().toISOString(),
      });

      // Cleanup
      sessionParticipants.delete(sessionId);
      whiteboardStates.delete(sessionId);
    });

    // Whiteboard sync
    socket.on('whiteboard:sync', (data: {
      sessionId: string;
      elements: any[];
      version: number;
    }) => {
      const { sessionId, elements, version } = data;

      // Update whiteboard state
      const state = whiteboardStates.get(sessionId);
      if (state) {
        state.elements = elements;
        state.version = version;
      }

      // Broadcast to other participants
      socket.to(`session:${sessionId}`).emit('whiteboard:sync', {
        elements,
        version,
        userId: socket.data.user?.userId,
      });
    });

    // Whiteboard cursor position
    socket.on('whiteboard:cursor', (data: {
      sessionId: string;
      position: { x: number; y: number };
      color: string;
    }) => {
      const { sessionId, position, color } = data;

      socket.to(`session:${sessionId}`).emit('whiteboard:cursor', {
        userId: socket.data.user?.userId,
        position,
        color,
      });
    });

    // Raise hand
    socket.on('session:raiseHand', (data: { sessionId: string; raised: boolean }) => {
      const { sessionId, raised } = data;

      socket.to(`session:${sessionId}`).emit('participant:handRaised', {
        sessionId,
        userId: socket.data.user?.userId,
        raised,
      });
    });

    // Send message in session chat
    socket.on('session:message', (data: {
      sessionId: string;
      message: string;
      type: 'text' | 'file' | 'image';
    }) => {
      const { sessionId, message, type } = data;

      io.to(`session:${sessionId}`).emit('session:message', {
        sessionId,
        userId: socket.data.user?.userId,
        userName: socket.data.user?.name || 'User',
        message,
        type,
        timestamp: new Date().toISOString(),
      });
    });

    // Poll creation
    socket.on('session:poll', (data: {
      sessionId: string;
      question: string;
      options: string[];
      duration: number;
    }) => {
      const { sessionId, question, options, duration } = data;

      io.to(`session:${sessionId}`).emit('session:poll', {
        pollId: `poll_${Date.now()}`,
        question,
        options,
        duration,
        createdBy: socket.data.user?.userId,
        createdAt: new Date().toISOString(),
      });
    });

    // Poll response
    socket.on('session:pollResponse', (data: {
      sessionId: string;
      pollId: string;
      optionIndex: number;
    }) => {
      const { sessionId, pollId, optionIndex } = data;

      socket.to(`session:${sessionId}`).emit('session:pollResponse', {
        pollId,
        userId: socket.data.user?.userId,
        optionIndex,
      });
    });

    // Typing indicator
    socket.on('session:typing', (data: { sessionId: string; isTyping: boolean }) => {
      const { sessionId, isTyping } = data;

      socket.to(`session:${sessionId}`).emit('participant:typing', {
        sessionId,
        userId: socket.data.user?.userId,
        isTyping,
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      const userId = socket.data.user?.userId;
      logger.info(`[SOCKET] Client disconnected: ${socket.id} (user: ${userId})`);

      // Clean up from all sessions
      sessionParticipants.forEach((participants, sessionId) => {
        if (userId && participants.has(userId)) {
          participants.delete(userId);

          io.to(`session:${sessionId}`).emit('participant:left', {
            sessionId,
            userId,
            timestamp: new Date().toISOString(),
          });

          if (participants.size === 0) {
            sessionParticipants.delete(sessionId);
            whiteboardStates.delete(sessionId);
          }
        }
      });
    });
  });
}

/**
 * Get active session count
 */
export function getActiveSessionCount(): number {
  return sessionParticipants.size;
}

/**
 * Get participant count for a session
 */
export function getSessionParticipantCount(sessionId: string): number {
  return sessionParticipants.get(sessionId)?.size || 0;
}

/**
 * Get whiteboard state for a session
 */
export function getWhiteboardState(sessionId: string): WhiteboardState | undefined {
  return whiteboardStates.get(sessionId);
}
