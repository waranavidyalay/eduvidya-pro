import { Router, Request, Response } from 'express';
import { Role } from '@prisma/client';
import multer from 'multer';
import sharp from 'sharp';
import prisma from '../utils/prisma';
import {
  DoubtQuestionSchema,
  PhotoSolveInputSchema,
  GenerateTestSchema,
  LearningPathSchema,
  ConversationQuerySchema,
  AuthenticatedRequest,
  NotFoundError,
  RateLimitError,
  SubscriptionRequiredError,
  ClaudeAPIError,
  GeneratedQuestion,
} from '../types/ai.types';
import { callClaudeWithRetry, callClaudeVision, MessageInput } from '../utils/claude';
import {
  VIDYABOT_SYSTEM_PROMPT,
  PHOTO_SOLVE_SYSTEM_PROMPT,
  TEST_GENERATION_PROMPT,
  LEARNING_PATH_PROMPT,
} from '../prompts/vidyabot';
import { authenticate, requireRole } from '../middleware/authenticate';
import { asyncHandler, aiRateLimiter, photoSolveRateLimiter, testGenRateLimiter } from '../middleware';
import { logAI } from '../utils/logger';
import { getDailyDoubtCount, incrementDailyDoubtCount } from '../utils/redis';
import config, { AI_RATE_LIMITS } from '../config';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
      cb(null, true);
    } else {
      cb(new Error('Only JPG and PNG images are allowed'));
    }
  },
});

router.post(
  '/ai/doubt',
  authenticate,
  requireRole(Role.STUDENT),
  aiRateLimiter,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const validatedData = DoubtQuestionSchema.parse(req.body);
    const userId = req.user!.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        subscription: true,
        studentProfile: true,
      },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    const plan = user.subscription?.plan || 'FREE';
    const dailyLimit = AI_RATE_LIMITS[plan as keyof typeof AI_RATE_LIMITS] || AI_RATE_LIMITS.FREE;

    if (dailyLimit > 0) {
      const currentUsage = await getDailyDoubtCount(userId);

      if (currentUsage >= dailyLimit) {
        throw new RateLimitError(
          `Daily limit reached. You have used ${currentUsage}/${dailyLimit} doubts today. Upgrade to Basic or higher for unlimited doubts.`
        );
      }

      logAI.info('Doubt request', {
        userId,
        dailyLimit,
        currentUsage,
        subject: validatedData.subject,
      });
    }

    const conversationHistory = validatedData.conversationHistory || [];
    const messages: MessageInput[] = [
      ...conversationHistory.map((msg) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
      {
        role: 'user',
        content: validatedData.question,
      },
    ];

    const boardContext = validatedData.board
      ? `Student is studying ${validatedData.board} board`
      : '';
    const gradeContext = validatedData.grade
      ? `Class ${validatedData.grade}`
      : '';
    const studentName = user.name.split(' ')[0];

    const enhancedSystemPrompt = `${VIDYABOT_SYSTEM_PROMPT}

Current student context:
- Name: ${studentName}
- ${boardContext}
- ${gradeContext}
- Subject: ${validatedData.subject}
- Language preference: ${validatedData.language}

Remember to use the student's name and respond in ${validatedData.language}.`;

    try {
      const response = await callClaudeWithRetry(enhancedSystemPrompt, messages);

      if (dailyLimit > 0) {
        await incrementDailyDoubtCount(userId);
      }

      const conversation = await prisma.vidyaBotConversation.create({
        data: {
          userId,
          subject: validatedData.subject,
          board: validatedData.board || null,
          grade: validatedData.grade || null,
          language: validatedData.language,
        },
      });

      await prisma.vidyaBotMessage.createMany({
        data: [
          {
            conversationId: conversation.id,
            role: 'user',
            content: validatedData.question,
          },
          {
            conversationId: conversation.id,
            role: 'assistant',
            content: response.content,
            inputTokens: response.tokensUsed,
          },
        ],
      });

      const newCount = dailyLimit > 0 ? await getDailyDoubtCount(userId) : null;
      const doubtsRemaining = dailyLimit > 0 ? dailyLimit - newCount : null;

      logAI.success('Doubt resolved', {
        conversationId: conversation.id,
        userId,
        tokensUsed: response.tokensUsed,
      });

      res.json({
        success: true,
        data: {
          response: response.content,
          tokensUsed: response.tokensUsed,
          doubtsRemaining,
          conversationId: conversation.id,
        },
      });
    } catch (error) {
      if (error instanceof ClaudeAPIError) {
        throw error;
      }
      logAI.error('Failed to process doubt', { error });
      throw new ClaudeAPIError('Failed to process your question. Please try again.');
    }
  })
);

router.post(
  '/ai/photo-solve',
  authenticate,
  requireRole(Role.STUDENT),
  photoSolveRateLimiter,
  upload.single('image'),
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.user!.userId;

    if (!req.file) {
      res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Image file is required',
        },
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { subscription: true },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    const plan = user.subscription?.plan || 'FREE';
    const premiumPlans = ['PREMIUM', 'COMPETITIVE'];

    if (!premiumPlans.includes(plan)) {
      throw new SubscriptionRequiredError('Premium');
    }

    const validatedQuery = PhotoSolveInputSchema.parse(req.body);

    let imageBuffer = req.file.buffer;
    const imageMimeType = req.file.mimetype;

    if (req.file.size > 1024 * 1024) {
      imageBuffer = await sharp(req.file.buffer)
        .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 80 })
        .toBuffer();
    }

    const imageBase64 = imageBuffer.toString('base64');

    try {
      const response = await callClaudeVision(
        PHOTO_SOLVE_SYSTEM_PROMPT,
        imageBase64,
        imageMimeType,
        1024
      );

      const detectedSubjectMatch = response.content.match(/subject[:\s]+([A-Za-z]+)/i);
      const detectedBoardMatch = response.content.match(/(CBSE|ICSE|SSC|HSC)/i);

      await prisma.aIDoubtSubmission.create({
        data: {
          userId,
          type: 'IMAGE',
          content: 'Photo solve request',
          imageUrl: `data:${imageMimeType};base64,${imageBase64.substring(0, 100)}...`,
          subject: validatedQuery.subject || detectedSubjectMatch?.[1] || null,
          board: validatedQuery.board || detectedBoardMatch?.[1] as 'CBSE' | 'ICSE' | 'SSC' | 'HSC' || null,
          grade: validatedQuery.grade || null,
          response: response.content,
          responseTime: 0,
          tokensUsed: response.tokensUsed,
        },
      });

      logAI.success('Photo solve completed', {
        userId,
        tokensUsed: response.tokensUsed,
      });

      res.json({
        success: true,
        data: {
          response: response.content,
          detectedSubject: detectedSubjectMatch?.[1] || null,
          detectedBoard: detectedBoardMatch?.[1] || null,
          tokensUsed: response.tokensUsed,
        },
      });
    } catch (error) {
      if (error instanceof ClaudeAPIError) {
        throw error;
      }
      logAI.error('Photo solve failed', { error });
      throw new ClaudeAPIError('Failed to analyze image. Please try again.');
    }
  })
);

router.post(
  '/ai/generate-test',
  authenticate,
  requireRole(Role.TUTOR, Role.ADMIN),
  testGenRateLimiter,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const validatedData = GenerateTestSchema.parse(req.body);

    const prompt = TEST_GENERATION_PROMPT
      .replace('{count}', validatedData.questionCount.toString())
      .replace('{subject}', validatedData.subject)
      .replace('{chapter}', validatedData.chapter)
      .replace('{grade}', validatedData.grade.toString())
      .replace('{board}', validatedData.board)
      .replace('{language}', validatedData.language);

    try {
      const response = await callClaudeWithRetry(prompt, [], 2000);

      let questions: GeneratedQuestion[] = [];
      try {
        const jsonMatch = response.content.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          questions = JSON.parse(jsonMatch[0]);
        }
      } catch {
        logAI.failure('Failed to parse test questions JSON', {
          content: response.content.substring(0, 200),
        });
        throw new ClaudeAPIError('Failed to generate valid test questions');
      }

      logAI.success('Test generated', {
        questionCount: questions.length,
        subject: validatedData.subject,
        chapter: validatedData.chapter,
      });

      res.json({
        success: true,
        data: {
          questions,
          tokensUsed: response.tokensUsed,
        },
      });
    } catch (error) {
      if (error instanceof ClaudeAPIError) {
        throw error;
      }
      logAI.error('Test generation failed', { error });
      throw new ClaudeAPIError('Failed to generate test. Please try again.');
    }
  })
);

router.post(
  '/ai/learning-path',
  authenticate,
  requireRole(Role.STUDENT),
  aiRateLimiter,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const validatedData = LearningPathSchema.parse(req.body);
    const userId = req.user!.userId;

    const studentAttempts = await prisma.testAttempt.findMany({
      where: { studentId: userId },
      orderBy: { completedAt: 'desc' },
      take: 10,
      select: { answers: true, score: true, totalMarks: true },
    });

    const weakTopics = validatedData.weakTopics.join(', ');

    const prompt = LEARNING_PATH_PROMPT
      .replace('{subject}', validatedData.subject)
      .replace('{board}', validatedData.board)
      .replace('{grade}', validatedData.grade.toString())
      .replace('{weakTopics}', weakTopics || 'Not specified')
      .replace('{targetExam}', validatedData.targetExam || 'Board Exam')
      .replace('{daysAvailable}', validatedData.daysAvailable.toString())
      .replace('{language}', 'ENGLISH');

    try {
      const response = await callClaudeWithRetry(prompt, [], 1500);

      let planData;
      try {
        const jsonMatch = response.content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          planData = JSON.parse(jsonMatch[0]);
        } else {
          planData = {
            weeklyPlan: [],
            recommendedTopics: validatedData.weakTopics,
            estimatedHours: validatedData.daysAvailable * 4,
            tips: ['Focus on weak areas', 'Practice daily', 'Take regular tests'],
          };
        }
      } catch {
        planData = {
          weeklyPlan: [],
          recommendedTopics: validatedData.weakTopics,
          estimatedHours: validatedData.daysAvailable * 4,
          tips: ['Focus on weak areas', 'Practice daily', 'Take regular tests'],
        };
      }

      logAI.success('Learning path generated', {
        userId,
        subject: validatedData.subject,
        tokensUsed: response.tokensUsed,
      });

      res.json({
        success: true,
        data: {
          ...planData,
          tokensUsed: response.tokensUsed,
        },
      });
    } catch (error) {
      if (error instanceof ClaudeAPIError) {
        throw error;
      }
      logAI.error('Learning path generation failed', { error });
      throw new ClaudeAPIError('Failed to generate learning path. Please try again.');
    }
  })
);

router.get(
  '/ai/conversation/:userId',
  authenticate,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const { userId } = req.params;
    const currentUserId = req.user!.userId;
    const currentRole = req.user!.role;

    if (userId !== currentUserId && currentRole !== Role.TUTOR && currentRole !== Role.ADMIN) {
      res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You can only view your own conversations',
        },
      });
      return;
    }

    const query = ConversationQuerySchema.parse(req.query);

    const where: Record<string, unknown> = { userId };

    if (query.subject) {
      where.subject = query.subject;
    }
    if (query.dateFrom || query.dateTo) {
      where.createdAt = {};
      if (query.dateFrom) {
        (where.createdAt as Record<string, Date>).gte = new Date(query.dateFrom);
      }
      if (query.dateTo) {
        (where.createdAt as Record<string, Date>).lte = new Date(query.dateTo);
      }
    }

    const [conversations, total] = await Promise.all([
      prisma.vidyaBotConversation.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (query.page - 1) * query.limit,
        take: query.limit,
        include: {
          messages: {
            orderBy: { createdAt: 'asc' },
            select: {
              id: true,
              role: true,
              content: true,
              createdAt: true,
            },
          },
        },
      }),
      prisma.vidyaBotConversation.count({ where }),
    ]);

    const conversationRecords = conversations.map((conv) => {
      const firstUserMessage = conv.messages.find((m) => m.role === 'user');
      const firstAssistantMessage = conv.messages.find((m) => m.role === 'assistant');

      return {
        id: conv.id,
        userId: conv.userId,
        subject: conv.subject,
        board: conv.board,
        grade: conv.grade,
        question: firstUserMessage?.content || '',
        response: firstAssistantMessage?.content || '',
        language: conv.language,
        tokensUsed: firstAssistantMessage ? 0 : 0,
        createdAt: conv.createdAt,
      };
    });

    res.json({
      success: true,
      data: {
        conversations: conversationRecords,
        pagination: {
          page: query.page,
          limit: query.limit,
          total,
          totalPages: Math.ceil(total / query.limit),
        },
      },
    });
  })
);

export default router;
