import { Router, Request, Response } from 'express';
import {
  bookSessionSchema,
  confirmBookingSchema,
  cancelSessionSchema,
  completeSessionSchema,
  sessionQuerySchema,
  SessionStatus,
  SessionType,
  SessionResponse,
  BookingResponse,
  BookingConfirmationResponse,
  JoinSessionResponse,
  NotFoundError,
  ForbiddenError,
  ValidationError,
  ConflictError,
  PaymentError,
} from '../types/session.types';
import { authenticate, requireStudent, requireTutor, requireAdmin, requireStudentOrTutor } from '../middleware/authenticate';
import { asyncHandler, validateBody } from '../middleware/errorHandler';
import { getPrisma } from '../utils/prisma';
import { generateAgoraChannel, generateSessionToken, getAgoraAppId, AgoraRole } from '../utils/agora';
import { createOrder, verifyPaymentSignature, capturePayment, refundPayment, isRazorpayConfigured, generateMockOrder } from '../utils/razorpay';
import { sendBookingConfirmationSMS, sendSessionReminderSMS, sendCancellationSMS, sendFeedbackRequestSMS } from '../utils/sms';
import logger, { logSession, logPayment } from '../utils/logger';
import config from '../config';

const router = Router();
const prisma = getPrisma();

interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

/**
 * POST /sessions/book
 * Book a new session
 */
router.post(
  '/book',
  authenticate,
  requireStudent,
  validateBody(bookSessionSchema),
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const { tutorId, date, time, duration, subject, type, board, language, notes } = req.body;
    const studentId = req.user!.userId;

    // 1. Validate tutor exists and is verified
    const tutor = await prisma.user.findFirst({
      where: {
        id: tutorId,
        role: 'TUTOR',
      },
      include: {
        tutorProfile: true,
      },
    });

    if (!tutor) {
      throw new NotFoundError('Tutor not found');
    }

    if (tutor.tutorProfile?.verificationStatus !== 'APPROVED') {
      throw new ValidationError('Tutor is not verified yet');
    }

    // 2. Check TutorAvailability - is slot free?
    const sessionDate = new Date(`${date}T${time}:00`);
    const endTime = new Date(sessionDate.getTime() + parseInt(duration) * 60 * 1000);

    const dayOfWeek = sessionDate.getDay();
    const timeStr = time;

    const availability = await prisma.tutorAvailability.findFirst({
      where: {
        tutorId: tutor.tutorProfile?.id,
        dayOfWeek,
        isActive: true,
      },
    });

    if (!availability) {
      throw new ValidationError('Tutor is not available on this day');
    }

    // Check time is within availability window
    if (timeStr < availability.startTime || endTime.toTimeString().slice(0, 5) > availability.endTime) {
      throw new ValidationError('Selected time is outside tutor\'s available hours');
    }

    // 3. Check for conflicting sessions
    const conflictingSession = await prisma.session.findFirst({
      where: {
        tutorId,
        status: {
          in: [SessionStatus.SCHEDULED, SessionStatus.CONFIRMED, SessionStatus.LIVE],
        },
        OR: [
          {
            startTime: {
              lt: endTime,
            },
            endTime: {
              gt: sessionDate,
            },
          },
        ],
      },
    });

    if (conflictingSession) {
      throw new ConflictError('Tutor has a conflicting session at this time');
    }

    // Also check student's conflicts
    const studentConflict = await prisma.session.findFirst({
      where: {
        studentId,
        status: {
          in: [SessionStatus.SCHEDULED, SessionStatus.CONFIRMED, SessionStatus.LIVE],
        },
        OR: [
          {
            startTime: {
              lt: endTime,
            },
            endTime: {
              gt: sessionDate,
            },
          },
        ],
      },
    });

    if (studentConflict) {
      throw new ConflictError('You have a conflicting session at this time');
    }

    // 4. Calculate amount
    const hourlyRate = tutor.tutorProfile?.hourlyRate || 0;
    const amount = Math.round(hourlyRate * (parseInt(duration) / 60));

    if (amount <= 0) {
      throw new ValidationError('Invalid session amount');
    }

    // 5. Create Razorpay order
    const sessionId = `session_${Date.now()}`;
    let razorpayOrder;

    if (isRazorpayConfigured()) {
      razorpayOrder = await createOrder({
        amount,
        receipt: sessionId,
        notes: {
          studentId,
          tutorId,
          subject,
          date,
          time,
        },
      });
    } else {
      // Development mode - use mock order
      razorpayOrder = generateMockOrder({
        amount,
        receipt: sessionId,
      });
    }

    // 6. Create Session in DB
    const agoraChannel = generateAgoraChannel(sessionId);

    const session = await prisma.session.create({
      data: {
        tutorId,
        studentId,
        type: type as SessionType,
        subject,
        board: board || null,
        language,
        title: `${subject} Session`,
        description: notes || null,
        startTime: sessionDate,
        endTime,
        duration: parseInt(duration),
        status: SessionStatus.SCHEDULED,
        amount,
        agoraChannel,
      },
    });

    // 7. Create payment record
    await prisma.payment.create({
      data: {
        userId: studentId,
        amount,
        currency: 'INR',
        method: 'UPI',
        gateway: 'RAZORPAY',
        gatewayOrderId: razorpayOrder.id,
        status: 'PENDING',
        description: `Session booking: ${subject}`,
        type: 'SESSION',
        tutorId,
        tutorShare: Math.round(amount * config.TUTOR_COMMISSION_RATE),
        platformFee: amount - Math.round(amount * config.TUTOR_COMMISSION_RATE),
      },
    });

    logSession.booked(session.id, tutorId, studentId);

    const response: BookingResponse = {
      sessionId: session.id,
      razorpayOrderId: razorpayOrder.id,
      amount,
      currency: 'INR',
      agoraChannel,
    };

    res.status(201).json({
      success: true,
      data: response,
    });
  })
);

/**
 * POST /sessions/book/confirm
 * Confirm booking after payment
 */
router.post(
  '/book/confirm',
  authenticate,
  validateBody(confirmBookingSchema),
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const { sessionId, razorpayPaymentId, razorpaySignature } = req.body;
    const studentId = req.user!.userId;

    // Find session
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: {
        student: true,
        tutor: {
          include: {
            tutorProfile: true,
          },
        },
      },
    });

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    if (session.studentId !== studentId) {
      throw new ForbiddenError('You are not authorized to confirm this session');
    }

    if (session.status !== SessionStatus.SCHEDULED) {
      throw new ConflictError('Session is not in scheduled state');
    }

    // Find payment
    const payment = await prisma.payment.findFirst({
      where: {
        gatewayOrderId: razorpayPaymentId.replace('pay_', 'order_'),
        sessionId ? undefined : undefined,
      },
    });

    if (!payment) {
      throw new NotFoundError('Payment not found');
    }

    // 1. Verify Razorpay signature
    if (isRazorpayConfigured()) {
      const isValid = verifyPaymentSignature(
        payment.gatewayOrderId || '',
        razorpayPaymentId,
        razorpaySignature
      );

      if (!isValid) {
        throw new PaymentError('Invalid payment signature');
      }
    }

    // 2. Update Payment status
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        gatewayPaymentId: razorpayPaymentId,
        status: 'CAPTURED',
      },
    });

    // 3. Update Session status
    await prisma.session.update({
      where: { id: sessionId },
      data: { status: SessionStatus.CONFIRMED },
    });

    // 4. Send confirmation SMS
    const studentName = session.student?.name || 'Student';
    const tutorName = session.tutor?.name || 'Tutor';
    const dateStr = session.startTime.toLocaleDateString('en-IN');
    const timeStr = session.startTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    await sendBookingConfirmationSMS(
      session.student?.phone || '',
      studentName,
      tutorName,
      session.subject,
      dateStr,
      timeStr
    );

    await sendBookingConfirmationSMS(
      session.tutor?.phone || '',
      tutorName,
      studentName,
      session.subject,
      dateStr,
      timeStr
    );

    // 5. Schedule reminder (in production, use BullMQ)
    // For now, we'll just log it
    logger.info(`[REMINDER] Would schedule reminder for session ${sessionId}`);

    // 6. Generate Agora token
    const agoraToken = generateSessionToken(
      session.agoraChannel,
      0, // UID will be assigned by client
      session.startTime,
      session.duration,
      AgoraRole.PUBLISHER
    );

    logSession.confirmed(sessionId);

    const response: BookingConfirmationResponse = {
      session: {
        sessionId: session.id,
        tutorId: session.tutorId,
        studentId: session.studentId!,
        subject: session.subject,
        board: session.board as any,
        language: session.language as any,
        type: session.type as any,
        title: session.title,
        description: session.description || undefined,
        startTime: session.startTime.toISOString(),
        endTime: session.endTime.toISOString(),
        duration: session.duration,
        status: SessionStatus.CONFIRMED,
        amount: session.amount,
        currency: session.currency,
        agoraChannel: session.agoraChannel,
        notes: session.notes || undefined,
      },
      agoraToken,
      agoraChannel: session.agoraChannel,
    };

    res.json({
      success: true,
      data: response,
    });
  })
);

/**
 * GET /sessions/:id
 * Get session details
 */
router.get(
  '/:id',
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const userId = req.user!.userId;

    const session = await prisma.session.findUnique({
      where: { id },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatarUrl: true,
          },
        },
        tutor: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatarUrl: true,
            tutorProfile: {
              select: {
                rating: true,
                subjects: true,
                languages: true,
              },
            },
          },
        },
      },
    });

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    // Check authorization
    const isParticipant = session.tutorId === userId || session.studentId === userId;
    const isAdmin = req.user!.role === 'ADMIN';

    if (!isParticipant && !isAdmin) {
      throw new ForbiddenError('You are not authorized to view this session');
    }

    // Generate fresh Agora token if session is upcoming
    let agoraToken = null;
    const now = new Date();
    const tenMinutesBefore = new Date(session.startTime.getTime() - 10 * 60 * 1000);

    if (session.status === SessionStatus.CONFIRMED && now >= tenMinutesBefore && now < session.endTime) {
      agoraToken = generateSessionToken(
        session.agoraChannel,
        0,
        session.startTime,
        session.duration,
        AgoraRole.PUBLISHER
      );
    }

    const response: SessionResponse & { agoraToken?: string } = {
      sessionId: session.id,
      tutorId: session.tutorId,
      studentId: session.studentId!,
      subject: session.subject,
      board: session.board as any,
      language: session.language as any,
      type: session.type as any,
      title: session.title,
      description: session.description || undefined,
      startTime: session.startTime.toISOString(),
      endTime: session.endTime.toISOString(),
      duration: session.duration,
      status: session.status as any,
      amount: session.amount,
      currency: session.currency,
      agoraChannel: session.agoraChannel,
      notes: session.notes || undefined,
    };

    if (agoraToken) {
      response.agoraToken = agoraToken;
    }

    res.json({
      success: true,
      data: response,
    });
  })
);

/**
 * POST /sessions/:id/join
 * Join a live session
 */
router.post(
  '/:id/join',
  authenticate,
  requireStudentOrTutor,
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const userId = req.user!.userId;

    const session = await prisma.session.findUnique({
      where: { id },
    });

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    // Verify user is participant
    const isTutor = session.tutorId === userId;
    const isStudent = session.studentId === userId;

    if (!isTutor && !isStudent) {
      throw new ForbiddenError('You are not authorized to join this session');
    }

    // Check session status
    if (session.status === SessionStatus.CANCELLED) {
      throw new ValidationError('Session has been cancelled');
    }

    if (session.status === SessionStatus.COMPLETED) {
      throw new ValidationError('Session has already ended');
    }

    // Verify session is within join window (10 minutes before to session end)
    const now = new Date();
    const tenMinutesBefore = new Date(session.startTime.getTime() - 10 * 60 * 1000);

    if (now < tenMinutesBefore) {
      throw new ValidationError('Session has not started yet. You can join 10 minutes before the scheduled time.');
    }

    if (now > session.endTime) {
      throw new ValidationError('Session has ended');
    }

    // Update session status to LIVE if not already
    if (session.status !== SessionStatus.LIVE) {
      await prisma.session.update({
        where: { id },
        data: { status: SessionStatus.LIVE },
      });
    }

    // Generate fresh Agora token (30 minute expiry)
    const agoraToken = generateSessionToken(
      session.agoraChannel,
      0,
      new Date(),
      30,
      AgoraRole.PUBLISHER
    );

    logSession.started(id, userId);

    const response: JoinSessionResponse = {
      agoraToken,
      agoraChannel: session.agoraChannel,
      agoraAppId: getAgoraAppId(),
      session: {
        sessionId: session.id,
        tutorId: session.tutorId,
        studentId: session.studentId!,
        subject: session.subject,
        board: session.board as any,
        language: session.language as any,
        type: session.type as any,
        title: session.title,
        description: session.description || undefined,
        startTime: session.startTime.toISOString(),
        endTime: session.endTime.toISOString(),
        duration: session.duration,
        status: SessionStatus.LIVE,
        amount: session.amount,
        currency: session.currency,
        agoraChannel: session.agoraChannel,
        notes: session.notes || undefined,
      },
    };

    res.json({
      success: true,
      data: response,
    });
  })
);

/**
 * POST /sessions/:id/complete
 * Complete a session (tutor only)
 */
router.post(
  '/:id/complete',
  authenticate,
  requireTutor,
  validateBody(completeSessionSchema),
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const { notes, whiteboardSnapshotUrl } = req.body;
    const tutorId = req.user!.userId;

    const session = await prisma.session.findUnique({
      where: { id },
      include: {
        student: true,
        tutor: true,
      },
    });

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    if (session.tutorId !== tutorId) {
      throw new ForbiddenError('Only the tutor can complete this session');
    }

    if (session.status !== SessionStatus.LIVE && session.status !== SessionStatus.CONFIRMED) {
      throw new ConflictError('Session cannot be completed in current state');
    }

    // 1. Update status
    await prisma.session.update({
      where: { id },
      data: {
        status: SessionStatus.COMPLETED,
        notes: notes || session.notes,
        whiteboardSnapshot: whiteboardSnapshotUrl,
      },
    });

    // 2. Trigger recording save (in production, call Agora Cloud Recording API)
    if (session.recordingUrl) {
      logger.info(`[RECORDING] Would trigger save for session ${id}`);
    }

    // 3. Update tutor earnings
    const tutorProfile = await prisma.tutorProfile.findUnique({
      where: { userId: tutorId },
    });

    if (tutorProfile) {
      const tutorEarnings = Math.round(session.amount * config.TUTOR_COMMISSION_RATE);
      await prisma.tutorProfile.update({
        where: { id: tutorProfile.id },
        data: {
          totalEarnings: tutorProfile.totalEarnings + tutorEarnings,
          pendingPayout: tutorProfile.pendingPayout + tutorEarnings,
          totalSessions: tutorProfile.totalSessions + 1,
        },
      });
    }

    // 4. Add XP to student
    const studentProfile = await prisma.studentProfile.findUnique({
      where: { userId: session.studentId },
    });

    if (studentProfile) {
      await prisma.studentProfile.update({
        where: { userId: session.studentId },
        data: {
          xpPoints: studentProfile.xpPoints + config.SESSION_XP_REWARD,
        },
      });

      // Create XP transaction
      await prisma.xPTransaction.create({
        data: {
          userId: session.studentId,
          points: config.SESSION_XP_REWARD,
          action: 'SESSION_COMPLETED',
          description: `Completed ${session.subject} session`,
          referenceId: id,
          referenceType: 'SESSION',
        },
      });
    }

    // 5. Send feedback request SMS
    await sendFeedbackRequestSMS(
      session.student?.phone || '',
      session.student?.name || 'Student',
      session.subject
    );

    logSession.completed(id);

    res.json({
      success: true,
      data: {
        message: 'Session completed successfully',
        recordingUrl: session.recordingUrl,
        xpEarned: config.SESSION_XP_REWARD,
      },
    });
  })
);

/**
 * POST /sessions/:id/cancel
 * Cancel a session
 */
router.post(
  '/:id/cancel',
  authenticate,
  validateBody(cancelSessionSchema),
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const { reason } = req.body;
    const userId = req.user!.userId;

    const session = await prisma.session.findUnique({
      where: { id },
      include: {
        student: true,
        tutor: true,
      },
    });

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    // Verify user is participant
    const isTutor = session.tutorId === userId;
    const isStudent = session.studentId === userId;

    if (!isTutor && !isStudent) {
      throw new ForbiddenError('You are not authorized to cancel this session');
    }

    // Check cancellation policy
    const now = new Date();
    const hoursUntilSession = (session.startTime.getTime() - now.getTime()) / (1000 * 60 * 60);
    const cancellationFree = hoursUntilSession >= config.CANCELLATION_FREE_HOURS;

    // 1. Update session status
    await prisma.session.update({
      where: { id },
      data: { status: SessionStatus.CANCELLED },
    });

    // 2. Process refund if applicable
    let refundAmount = session.amount;

    if (!cancellationFree) {
      refundAmount = session.amount - config.CANCELLATION_FEE_PAISAS;
    }

    // Find and update payment
    const payment = await prisma.payment.findFirst({
      where: {
        userId: session.studentId,
        status: 'CAPTURED',
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    if (payment && refundAmount > 0) {
      if (isRazorpayConfigured() && payment.gatewayPaymentId) {
        try {
          await refundPayment(payment.gatewayPaymentId, refundAmount);
          logPayment.refunded(`refund_${Date.now()}`, payment.gatewayPaymentId, refundAmount);
        } catch (error) {
          logger.error('Refund failed', { error });
        }
      }

      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: 'REFUNDED',
          refundAmount,
          refundReason: reason || 'Session cancelled',
        },
      });
    }

    // 3. Send notification
    const cancelledBy = isTutor ? session.tutor?.name : session.student?.name;
    const dateStr = session.startTime.toLocaleDateString('en-IN');

    await sendCancellationSMS(
      session.student?.phone || '',
      session.student?.name || 'Student',
      session.subject,
      dateStr,
      cancelledBy || 'System',
      reason
    );

    await sendCancellationSMS(
      session.tutor?.phone || '',
      session.tutor?.name || 'Tutor',
      session.subject,
      dateStr,
      cancelledBy || 'System',
      reason
    );

    logSession.cancelled(id, userId, reason);

    res.json({
      success: true,
      data: {
        message: 'Session cancelled successfully',
        refundAmount: cancellationFree ? session.amount : refundAmount,
        cancellationFee: cancellationFree ? 0 : config.CANCELLATION_FEE_PAISAS,
      },
    });
  })
);

/**
 * GET /sessions/student/:userId
 * Get student's sessions
 */
router.get(
  '/student/:userId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const { userId } = req.params;
    const { status, page, limit, startDate, endDate } = req.query as any;

    // Verify authorization
    if (req.user!.userId !== userId && req.user!.role !== 'ADMIN') {
      throw new ForbiddenError('You can only view your own sessions');
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where: any = {
      studentId: userId,
    };

    if (status) {
      where.status = status;
    }

    if (startDate || endDate) {
      where.startTime = {};
      if (startDate) where.startTime.gte = new Date(startDate);
      if (endDate) where.startTime.lte = new Date(endDate);
    }

    const [sessions, total] = await Promise.all([
      prisma.session.findMany({
        where,
        include: {
          tutor: {
            select: {
              id: true,
              name: true,
              avatarUrl: true,
              tutorProfile: {
                select: {
                  rating: true,
                  subjects: true,
                },
              },
            },
          },
        },
        orderBy: { startTime: 'desc' },
        skip,
        take: parseInt(limit),
      }),
      prisma.session.count({ where }),
    ]);

    res.json({
      success: true,
      data: sessions,
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  })
);

/**
 * GET /sessions/tutor/:tutorId
 * Get tutor's sessions
 */
router.get(
  '/tutor/:tutorId',
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const { tutorId } = req.params;
    const { status, page, limit, startDate, endDate } = req.query as any;

    // Verify authorization
    if (req.user!.userId !== tutorId && req.user!.role !== 'ADMIN') {
      throw new ForbiddenError('You can only view your own sessions');
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where: any = {
      tutorId,
    };

    if (status) {
      where.status = status;
    }

    if (startDate || endDate) {
      where.startTime = {};
      if (startDate) where.startTime.gte = new Date(startDate);
      if (endDate) where.startTime.lte = new Date(endDate);
    }

    const [sessions, total] = await Promise.all([
      prisma.session.findMany({
        where,
        include: {
          student: {
            select: {
              id: true,
              name: true,
              avatarUrl: true,
              phone: true,
            },
          },
        },
        orderBy: { startTime: 'desc' },
        skip,
        take: parseInt(limit),
      }),
      prisma.session.count({ where }),
    ]);

    res.json({
      success: true,
      data: sessions,
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  })
);

/**
 * GET /sessions/upcoming/all
 * Get all upcoming sessions (admin only)
 */
router.get(
  '/upcoming/all',
  authenticate,
  requireAdmin,
  asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const sessions = await prisma.session.findMany({
      where: {
        startTime: {
          gte: now,
          lte: tomorrow,
        },
        status: {
          in: [SessionStatus.CONFIRMED, SessionStatus.SCHEDULED],
        },
      },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            phone: true,
          },
        },
        tutor: {
          select: {
            id: true,
            name: true,
            phone: true,
          },
        },
      },
      orderBy: { startTime: 'asc' },
    });

    res.json({
      success: true,
      data: sessions,
      meta: {
        count: sessions.length,
        from: now.toISOString(),
        to: tomorrow.toISOString(),
      },
    });
  })
);

export default router;
