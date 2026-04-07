import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import config from './config';
import logger from './utils/logger';
import { initRedis, closeRedis } from './utils/redis';
import authRoutes from './routes/auth.routes';
import { errorHandler, notFoundHandler } from './middleware';

const app: Express = express();

// ============================================================================
// SECURITY MIDDLEWARE
// ============================================================================

// Set security HTTP headers
app.use(helmet());

// Enable CORS
app.use(
  cors({
    origin: config.CORS_ORIGINS,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// Parse JSON bodies
app.use(express.json({ limit: '10kb' }));

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Request logging
app.use(
  morgan('combined', {
    stream: {
      write: (message: string) => {
        logger.info(message.trim());
      },
    },
    skip: (req: Request) => req.path === '/health',
  })
);

// ============================================================================
// HEALTH CHECK
// ============================================================================

app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'auth-service',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// ============================================================================
// API ROUTES
// ============================================================================

// Auth routes
app.use('/auth', authRoutes);

// ============================================================================
// ERROR HANDLING
// ============================================================================

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// ============================================================================
// SERVER STARTUP
// ============================================================================

async function startServer(): Promise<void> {
  try {
    // Initialize Redis
    const redis = initRedis();
    await redis.connect();
    logger.info('Redis connection established');

    // Start server
    const server = app.listen(config.PORT, () => {
      logger.info(`Auth service started`, {
        port: config.PORT,
        nodeEnv: config.NODE_ENV,
        corsOrigins: config.CORS_ORIGINS,
      });
      console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🎓 EduVidya Pro - Auth Service                           ║
║                                                              ║
║   Status: Running                                            ║
║   Port: ${config.PORT.toString().padEnd(52)}║
║   Mode: ${config.NODE_ENV.padEnd(52)}║
║                                                              ║
║   Endpoints:                                                 ║
║   POST /auth/register     - Register new user               ║
║   POST /auth/verify-otp  - Verify phone with OTP             ║
║   POST /auth/login        - Login with credentials           ║
║   POST /auth/refresh      - Refresh access token             ║
║   POST /auth/logout       - Logout and invalidate tokens     ║
║   POST /auth/forgot-password - Request password reset        ║
║   POST /auth/reset-password  - Reset password with OTP      ║
║   GET  /auth/me          - Get current user profile         ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
      `);
    });

    // Graceful shutdown
    const gracefulShutdown = async (signal: string): Promise<void> => {
      logger.info(`Received ${signal}. Starting graceful shutdown...`);

      server.close(async () => {
        logger.info('HTTP server closed');

        // Close Redis connection
        await closeRedis();

        logger.info('Graceful shutdown completed');
        process.exit(0);
      });

      // Force shutdown after 30 seconds
      setTimeout(() => {
        logger.error('Forced shutdown after timeout');
        process.exit(1);
      }, 30000);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    // Handle uncaught exceptions
    process.on('uncaughtException', (error: Error) => {
      logger.error('Uncaught Exception', { error: error.message, stack: error.stack });
      process.exit(1);
    });

    // Handle unhandled promise rejections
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

export default app;
