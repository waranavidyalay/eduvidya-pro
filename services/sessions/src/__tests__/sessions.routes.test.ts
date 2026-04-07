import request from 'supertest';
import express from 'express';
import jwt from 'jsonwebtoken';
import sessionRoutes from '../routes/sessions.routes';
import { errorHandler, notFoundHandler } from '../middleware/errorHandler';
import { SessionStatus, SessionType, Language, Board } from '../types/session.types';

// Mock dependencies
jest.mock('../utils/prisma', () => {
  const mockPrisma = {
    user: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
    },
    session: {
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      count: jest.fn(),
    },
    payment: {
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    tutorProfile: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    studentProfile: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    xPTransaction: {
      create: jest.fn(),
    },
  };

  return {
    getPrisma: () => mockPrisma,
    disconnectPrisma: jest.fn(),
    __mockPrisma: mockPrisma,
  };
});

jest.mock('../utils/razorpay', () => ({
  createOrder: jest.fn().mockResolvedValue({
    id: 'order_test123',
    entity: 'order',
    amount: 50000,
    currency: 'INR',
    receipt: 'session_test',
    status: 'created',
    created_at: Date.now(),
  }),
  verifyPaymentSignature: jest.fn().mockReturnValue(true),
  capturePayment: jest.fn(),
  refundPayment: jest.fn(),
  isRazorpayConfigured: jest.fn().mockReturnValue(false),
  generateMockOrder: jest.fn().mockReturnValue({
    id: 'order_mock123',
    entity: 'order',
    amount: 50000,
    currency: 'INR',
    receipt: 'session_test',
    status: 'created',
    created_at: Date.now(),
  }),
}));

jest.mock('../utils/sms', () => ({
  sendBookingConfirmationSMS: jest.fn().mockResolvedValue({ sid: 'sms_test' }),
  sendSessionReminderSMS: jest.fn().mockResolvedValue({ sid: 'sms_test' }),
  sendCancellationSMS: jest.fn().mockResolvedValue({ sid: 'sms_test' }),
  sendFeedbackRequestSMS: jest.fn().mockResolvedValue({ sid: 'sms_test' }),
}));

jest.mock('../utils/agora', () => ({
  generateAgoraChannel: jest.fn().mockReturnValue('session_test123'),
  generateSessionToken: jest.fn().mockReturnValue('mock_agora_token'),
  getAgoraAppId: jest.fn().mockReturnValue('mock_app_id'),
  AgoraRole: { PUBLISHER: 1, SUBSCRIBER: 2 },
}));

const { __mockPrisma: mockPrisma } = require('../utils/prisma');
const { generateMockOrder } = require('../utils/razorpay');

const JWT_SECRET = 'test-jwt-secret';

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use('/sessions', sessionRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

function createAuthToken(userId: string, role: string) {
  return jwt.sign(
    { userId, email: `${userId}@test.com`, role, type: 'access' },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
}

describe('Sessions Routes', () => {
  let app: express.Express;
  let studentToken: string;
  let tutorToken: string;
  let adminToken: string;

  beforeEach(() => {
    app = createTestApp();
    studentToken = createAuthToken('student_123', 'STUDENT');
    tutorToken = createAuthToken('tutor_456', 'TUTOR');
    adminToken = createAuthToken('admin_789', 'ADMIN');
    jest.clearAllMocks();
  });

  describe('POST /sessions/book', () => {
    const validBooking = {
      tutorId: 'tutor_456',
      date: '2026-04-01',
      time: '10:00',
      duration: '60',
      subject: 'Mathematics',
      type: SessionType.ONE_ON_ONE,
      board: Board.CBSE,
      language: Language.MARATHI,
    };

    it('should book a session successfully', async () => {
      mockPrisma.user.findFirst.mockResolvedValueOnce({
        id: 'tutor_456',
        role: 'TUTOR',
        tutorProfile: {
          id: 'tp_1',
          hourlyRate: 50000,
          verificationStatus: 'APPROVED',
        },
      });

      mockPrisma.tutorAvailability.findFirst.mockResolvedValueOnce({
        id: 'avail_1',
        startTime: '09:00',
        endTime: '18:00',
      });

      mockPrisma.session.findFirst.mockResolvedValue(null); // No conflicts
      mockPrisma.session.create.mockResolvedValue({
        id: 'session_new',
        ...validBooking,
        status: SessionStatus.SCHEDULED,
        amount: 50000,
        agoraChannel: 'session_session_new',
      });
      mockPrisma.payment.create.mockResolvedValue({ id: 'payment_new' });

      const response = await request(app)
        .post('/sessions/book')
        .set('Authorization', `Bearer ${studentToken}`)
        .send(validBooking);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.sessionId).toBeDefined();
      expect(response.body.data.razorpayOrderId).toBeDefined();
    });

    it('should return 401 without auth token', async () => {
      const response = await request(app)
        .post('/sessions/book')
        .send(validBooking);

      expect(response.status).toBe(401);
    });

    it('should return 403 for non-student role', async () => {
      const response = await request(app)
        .post('/sessions/book')
        .set('Authorization', `Bearer ${tutorToken}`)
        .send(validBooking);

      expect(response.status).toBe(403);
    });

    it('should return 404 if tutor not found', async () => {
      mockPrisma.user.findFirst.mockResolvedValueOnce(null);

      const response = await request(app)
        .post('/sessions/book')
        .set('Authorization', `Bearer ${studentToken}`)
        .send(validBooking);

      expect(response.status).toBe(404);
    });

    it('should return 400 if tutor not verified', async () => {
      mockPrisma.user.findFirst.mockResolvedValueOnce({
        id: 'tutor_456',
        role: 'TUTOR',
        tutorProfile: {
          id: 'tp_1',
          hourlyRate: 50000,
          verificationStatus: 'PENDING',
        },
      });

      const response = await request(app)
        .post('/sessions/book')
        .set('Authorization', `Bearer ${studentToken}`)
        .send(validBooking);

      expect(response.status).toBe(400);
    });

    it('should return 400 for invalid date format', async () => {
      const response = await request(app)
        .post('/sessions/book')
        .set('Authorization', `Bearer ${studentToken}`)
        .send({ ...validBooking, date: 'invalid-date' });

      expect(response.status).toBe(400);
    });

    it('should return 409 for conflicting session', async () => {
      mockPrisma.user.findFirst.mockResolvedValueOnce({
        id: 'tutor_456',
        role: 'TUTOR',
        tutorProfile: {
          id: 'tp_1',
          hourlyRate: 50000,
          verificationStatus: 'APPROVED',
        },
      });

      mockPrisma.tutorAvailability.findFirst.mockResolvedValueOnce({
        startTime: '09:00',
        endTime: '18:00',
      });

      mockPrisma.session.findFirst.mockResolvedValueOnce({
        id: 'existing_session',
        startTime: new Date('2026-04-01T10:30:00'),
        endTime: new Date('2026-04-01T11:30:00'),
      });

      const response = await request(app)
        .post('/sessions/book')
        .set('Authorization', `Bearer ${studentToken}`)
        .send(validBooking);

      expect(response.status).toBe(409);
    });
  });

  describe('POST /sessions/book/confirm', () => {
    const validConfirmation = {
      sessionId: 'session_123',
      razorpayPaymentId: 'pay_test123',
      razorpaySignature: 'valid_signature',
    };

    it('should confirm booking successfully', async () => {
      const mockSession = {
        id: 'session_123',
        tutorId: 'tutor_456',
        studentId: 'student_123',
        subject: 'Mathematics',
        status: SessionStatus.SCHEDULED,
        startTime: new Date(),
        endTime: new Date(Date.now() + 60 * 60 * 1000),
        duration: 60,
        amount: 50000,
        agoraChannel: 'session_123',
        currency: 'INR',
        student: {
          id: 'student_123',
          name: 'Test Student',
          phone: '+919876543210',
        },
        tutor: {
          id: 'tutor_456',
          name: 'Test Tutor',
          phone: '+919876543211',
        },
      };

      mockPrisma.session.findUnique.mockResolvedValueOnce(mockSession);
      mockPrisma.payment.findFirst.mockResolvedValueOnce({
        id: 'payment_123',
        gatewayOrderId: 'order_test123',
        status: 'PENDING',
      });
      mockPrisma.session.update.mockResolvedValue({
        ...mockSession,
        status: SessionStatus.CONFIRMED,
      });
      mockPrisma.payment.update.mockResolvedValue({
        ...mockSession,
        status: 'CAPTURED',
      });

      const response = await request(app)
        .post('/sessions/book/confirm')
        .set('Authorization', `Bearer ${studentToken}`)
        .send(validConfirmation);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.agoraToken).toBeDefined();
    });

    it('should return 404 if session not found', async () => {
      mockPrisma.session.findUnique.mockResolvedValueOnce(null);

      const response = await request(app)
        .post('/sessions/book/confirm')
        .set('Authorization', `Bearer ${studentToken}`)
        .send(validConfirmation);

      expect(response.status).toBe(404);
    });

    it('should return 403 if not session owner', async () => {
      mockPrisma.session.findUnique.mockResolvedValueOnce({
        id: 'session_123',
        tutorId: 'tutor_456',
        studentId: 'other_student',
        status: SessionStatus.SCHEDULED,
      });

      const response = await request(app)
        .post('/sessions/book/confirm')
        .set('Authorization', `Bearer ${studentToken}`)
        .send(validConfirmation);

      expect(response.status).toBe(403);
    });

    it('should return 409 if session already confirmed', async () => {
      mockPrisma.session.findUnique.mockResolvedValueOnce({
        id: 'session_123',
        tutorId: 'tutor_456',
        studentId: 'student_123',
        status: SessionStatus.CONFIRMED,
      });

      const response = await request(app)
        .post('/sessions/book/confirm')
        .set('Authorization', `Bearer ${studentToken}`)
        .send(validConfirmation);

      expect(response.status).toBe(409);
    });
  });

  describe('GET /sessions/:id', () => {
    it('should get session details for participant', async () => {
      const mockSession = {
        id: 'session_123',
        tutorId: 'tutor_456',
        studentId: 'student_123',
        subject: 'Mathematics',
        status: SessionStatus.CONFIRMED,
        startTime: new Date(Date.now() + 60 * 60 * 1000),
        endTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
        duration: 60,
        amount: 50000,
        agoraChannel: 'session_123',
        currency: 'INR',
        board: Board.CBSE,
        language: Language.MARATHI,
        type: SessionType.ONE_ON_ONE,
        title: 'Math Session',
        description: null,
        notes: null,
        student: {
          id: 'student_123',
          name: 'Student',
          email: 'student@test.com',
          phone: '+919876543210',
          avatarUrl: null,
        },
        tutor: {
          id: 'tutor_456',
          name: 'Tutor',
          email: 'tutor@test.com',
          phone: '+919876543211',
          avatarUrl: null,
          tutorProfile: {
            rating: 4.5,
            subjects: ['Mathematics'],
            languages: ['MARATHI'],
          },
        },
      };

      mockPrisma.session.findUnique.mockResolvedValueOnce(mockSession);

      const response = await request(app)
        .get('/sessions/session_123')
        .set('Authorization', `Bearer ${studentToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.sessionId).toBe('session_123');
    });

    it('should return 403 for non-participant', async () => {
      const mockSession = {
        id: 'session_123',
        tutorId: 'tutor_456',
        studentId: 'other_student',
        status: SessionStatus.CONFIRMED,
      };

      mockPrisma.session.findUnique.mockResolvedValueOnce(mockSession);

      const response = await request(app)
        .get('/sessions/session_123')
        .set('Authorization', `Bearer ${studentToken}`);

      expect(response.status).toBe(403);
    });

    it('should allow admin to view any session', async () => {
      const mockSession = {
        id: 'session_123',
        tutorId: 'tutor_456',
        studentId: 'student_123',
        status: SessionStatus.CONFIRMED,
      };

      mockPrisma.session.findUnique.mockResolvedValueOnce(mockSession);

      const response = await request(app)
        .get('/sessions/session_123')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
    });
  });

  describe('POST /sessions/:id/cancel', () => {
    it('should cancel session with full refund (>4 hours before)', async () => {
      const futureTime = new Date(Date.now() + 5 * 60 * 60 * 1000);

      const mockSession = {
        id: 'session_123',
        tutorId: 'tutor_456',
        studentId: 'student_123',
        subject: 'Mathematics',
        status: SessionStatus.CONFIRMED,
        startTime: futureTime,
        amount: 50000,
        student: {
          id: 'student_123',
          name: 'Student',
          phone: '+919876543210',
        },
        tutor: {
          id: 'tutor_456',
          name: 'Tutor',
          phone: '+919876543211',
        },
      };

      mockPrisma.session.findUnique.mockResolvedValueOnce(mockSession);
      mockPrisma.session.update.mockResolvedValue({
        ...mockSession,
        status: SessionStatus.CANCELLED,
      });
      mockPrisma.payment.findFirst.mockResolvedValueOnce(null);

      const response = await request(app)
        .post('/sessions/session_123/cancel')
        .set('Authorization', `Bearer ${studentToken}`)
        .send({ reason: 'Schedule conflict' });

      expect(response.status).toBe(200);
      expect(response.body.data.refundAmount).toBe(50000);
      expect(response.body.data.cancellationFee).toBe(0);
    });

    it('should return 403 for non-participant', async () => {
      const mockSession = {
        id: 'session_123',
        tutorId: 'tutor_456',
        studentId: 'other_student',
        status: SessionStatus.CONFIRMED,
        startTime: new Date(Date.now() + 5 * 60 * 60 * 1000),
      };

      mockPrisma.session.findUnique.mockResolvedValueOnce(mockSession);

      const response = await request(app)
        .post('/sessions/session_123/cancel')
        .set('Authorization', `Bearer ${studentToken}`)
        .send({});

      expect(response.status).toBe(403);
    });
  });

  describe('GET /sessions/student/:userId', () => {
    it('should return student sessions', async () => {
      const mockSessions = [
        {
          id: 'session_1',
          tutorId: 'tutor_456',
          studentId: 'student_123',
          subject: 'Math',
          status: SessionStatus.CONFIRMED,
          startTime: new Date(),
        },
      ];

      mockPrisma.session.findMany.mockResolvedValueOnce(mockSessions);
      mockPrisma.session.count.mockResolvedValueOnce(1);

      const response = await request(app)
        .get('/sessions/student/student_123')
        .set('Authorization', `Bearer ${studentToken}`)
        .query({ page: 1, limit: 20 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.meta.total).toBe(1);
    });

    it('should return 403 for viewing other student sessions', async () => {
      const response = await request(app)
        .get('/sessions/student/other_123')
        .set('Authorization', `Bearer ${studentToken}`)
        .query({ page: 1, limit: 20 });

      expect(response.status).toBe(403);
    });

    it('should allow admin to view any student sessions', async () => {
      mockPrisma.session.findMany.mockResolvedValueOnce([]);
      mockPrisma.session.count.mockResolvedValueOnce(0);

      const response = await request(app)
        .get('/sessions/student/any_student')
        .set('Authorization', `Bearer ${adminToken}`)
        .query({ page: 1, limit: 20 });

      expect(response.status).toBe(200);
    });
  });
});
