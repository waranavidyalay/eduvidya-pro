import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import config, { CORS_OPTIONS } from './config';
import logger from './utils/logger';
import { initRedis, closeRedis } from './utils/redis';
import { connectDatabase, disconnectDatabase } from './utils/prisma';
import aiRoutes from './routes/ai.routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

const app: Express = express();

app.use(helmet());

app.use(cors(CORS_OPTIONS));

app.use(express.json({ limit: '10mb' }));

app.use(express.urlencoded({ extended: true, limit: '10mb' }));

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

app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'ai-service',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    model: config.ANTHROPIC_MODEL,
  });
});

app.use('/api/v1', aiRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

async function startServer(): Promise<void> {
  try {
    await initRedis();
    logger.info('Redis connection established');

    await connectDatabase();

    const server = app.listen(config.PORT, () => {
      logger.info(`AI service started`, {
        port: config.PORT,
        nodeEnv: config.NODE_ENV,
        model: config.ANTHROPIC_MODEL,
      });
      console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🎓 EduVidya Pro - AI Service (VidyaBot)                  ║
║                                                              ║
║   Status: Running                                            ║
║   Port: ${config.PORT.toString().padEnd(52)}║
║   Mode: ${config.NODE_ENV.padEnd(52)}║
║   Model: ${config.ANTHROPIC_MODEL.padEnd(48)}║
║                                                              ║
║   Endpoints:                                                 ║
║   POST /api/v1/ai/doubt           - Ask AI doubt (STUDENT)  ║
║   POST /api/v1/ai/photo-solve    - Photo solve (PREMIUM+)  ║
║   POST /api/v1/ai/generate-test  - Generate MCQ test (TUTOR)║
║   POST /api/v1/ai/learning-path  - Personalized study plan  ║
║   GET  /api/v1/ai/conversation/:id - Get conversation hist  ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
      `);
    });

    const gracefulShutdown = async (signal: string): Promise<void> => {
      logger.info(`Received ${signal}. Starting graceful shutdown...`);

      server.close(async () => {
        logger.info('HTTP server closed');

        await closeRedis();
        await disconnectDatabase();

        logger.info('Graceful shutdown completed');
        process.exit(0);
      });

      setTimeout(() => {
        logger.error('Forced shutdown after timeout');
        process.exit(1);
      }, 30000);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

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

export default app;
