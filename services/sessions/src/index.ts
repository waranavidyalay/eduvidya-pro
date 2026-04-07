import express, { Express, Request, Response } from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import config from './config';
import logger from './utils/logger';
import { getPrisma, disconnectPrisma } from './utils/prisma';
import sessionRoutes from './routes/sessions.routes';
import { initializeSocket } from './socket/session.socket';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

const app: Express = express();
const httpServer = createServer(app);

// Socket.io setup
const io = new Server(httpServer, {
  cors: {
    origin: config.CORS_ORIGINS,
    credentials: true,
    methods: ['GET', 'POST'],
  },
  transports: ['websocket', 'polling'],
});

// Initialize Socket.io handlers
initializeSocket(io);

// Security middleware
app.use(helmet());
app.use(cors({ origin: config.CORS_ORIGINS, credentials: true }));

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Request logging
app.use(morgan('combined', {
  stream: {
    write: (message: string) => logger.info(message.trim()),
  },
  skip: (req: Request) => req.path === '/health',
}));

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'sessions-service',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// API routes
app.use('/sessions', sessionRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Graceful shutdown
async function shutdown(signal: string): Promise<void> {
  logger.info(`Received ${signal}. Starting graceful shutdown...`);

  httpServer.close(async () => {
    logger.info('HTTP server closed');

    await disconnectPrisma();
    logger.info('Database connection closed');

    logger.info('Graceful shutdown completed');
    process.exit(0);
  });

  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 30000);
}

// Start server
async function startServer(): Promise<void> {
  try {
    // Initialize database connection
    const prisma = getPrisma();
    await prisma.$connect();
    logger.info('Database connected successfully');

    // Start HTTP server
    httpServer.listen(config.PORT, () => {
      logger.info(`Sessions service started`, {
        port: config.PORT,
        nodeEnv: config.NODE_ENV,
      });

      console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🎓 EduVidya Pro - Sessions Service                        ║
║                                                              ║
║   Status: Running                                           ║
║   Port: ${config.PORT.toString().padEnd(52)}║
║   Mode: ${config.NODE_ENV.padEnd(52)}║
║                                                              ║
║   Endpoints:                                                 ║
║   POST /sessions/book         - Book a session               ║
║   POST /sessions/book/confirm- Confirm booking             ║
║   GET  /sessions/:id         - Get session details          ║
║   POST /sessions/:id/join   - Join a session              ║
║   POST /sessions/:id/complete- Complete session (tutor)    ║
║   POST /sessions/:id/cancel - Cancel session              ║
║   GET  /sessions/student/:id- Get student's sessions       ║
║   GET  /sessions/tutor/:id - Get tutor's sessions        ║
║   GET  /sessions/upcoming/all- Get upcoming sessions       ║
║                                                              ║
║   WebSocket Events:                                          ║
║   session:join, session:leave, session:started              ║
║   participant:joined, participant:left                     ║
║   whiteboard:sync, session:message, session:poll            ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
      `);
    });

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

    process.on('uncaughtException', (error: Error) => {
      logger.error('Uncaught Exception', { error: error.message, stack: error.stack });
      process.exit(1);
    });

    process.on('unhandledRejection', (reason: unknown) => {
      logger.error('Unhandled Rejection', { reason });
      process.exit(1);
    });
  } catch (error) {
    logger.error('Failed to start server', { error });
    process.exit(1);
  }
}

startServer();

export { io };
export default app;
