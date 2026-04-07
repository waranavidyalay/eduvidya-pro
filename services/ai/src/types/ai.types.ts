import { z } from 'zod';

export const DoubtQuestionSchema = z.object({
  question: z.string().min(1, 'Question is required').max(5000),
  subject: z.string().min(1, 'Subject is required'),
  board: z.enum(['CBSE', 'ICSE', 'SSC', 'HSC', 'STATE_BOARD']).optional(),
  grade: z.number().int().min(1).max(12).optional(),
  language: z.enum(['ENGLISH', 'HINDI', 'MARATHI']).default('ENGLISH'),
  conversationHistory: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .optional(),
});

export type DoubtQuestionInput = z.infer<typeof DoubtQuestionSchema>;

export const PhotoSolveInputSchema = z.object({
  subject: z.string().optional(),
  board: z.enum(['CBSE', 'ICSE', 'SSC', 'HSC', 'STATE_BOARD']).optional(),
  grade: z.number().int().min(1).max(12).optional(),
  language: z.enum(['ENGLISH', 'HINDI', 'MARATHI']).default('ENGLISH'),
});

export type PhotoSolveInput = z.infer<typeof PhotoSolveInputSchema>;

export const GenerateTestSchema = z.object({
  subject: z.string().min(1, 'Subject is required'),
  board: z.enum(['CBSE', 'ICSE', 'SSC', 'HSC', 'STATE_BOARD']),
  grade: z.number().int().min(1).max(12),
  chapter: z.string().min(1, 'Chapter is required'),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).default('MEDIUM'),
  questionCount: z.number().int().min(1).max(50).default(10),
  language: z.enum(['ENGLISH', 'HINDI', 'MARATHI']).default('ENGLISH'),
});

export type GenerateTestInput = z.infer<typeof GenerateTestSchema>;

export const LearningPathSchema = z.object({
  subject: z.string().min(1, 'Subject is required'),
  board: z.enum(['CBSE', 'ICSE', 'SSC', 'HSC', 'STATE_BOARD']),
  grade: z.number().int().min(1).max(12),
  weakTopics: z.array(z.string()).min(1, 'At least one weak topic required'),
  targetExam: z
    .enum(['NONE', 'JEE', 'NEET', 'MPSC', 'UPSC', 'SSC', 'BOARD_EXAM'])
    .optional(),
  daysAvailable: z.number().int().min(1).max(7).default(5),
});

export type LearningPathInput = z.infer<typeof LearningPathSchema>;

export const ConversationQuerySchema = z.object({
  subject: z.string().optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(20),
});

export type ConversationQuery = z.infer<typeof ConversationQuerySchema>;

export interface DoubtResponse {
  response: string;
  tokensUsed: number;
  doubtsRemaining: number | null;
  conversationId: string;
}

export interface PhotoSolveResponse {
  response: string;
  detectedSubject: string | null;
  detectedBoard: string | null;
  tokensUsed: number;
}

export interface GeneratedQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  marks: number;
}

export interface GenerateTestResponse {
  questions: GeneratedQuestion[];
  tokensUsed: number;
}

export interface WeeklyPlan {
  week: number;
  days: {
    day: string;
    topic: string;
    estimatedHours: number;
    activities: string[];
  }[];
}

export interface LearningPathResponse {
  weeklyPlan: WeeklyPlan[];
  recommendedTopics: string[];
  estimatedHours: number;
  tips: string[];
  tokensUsed: number;
}

export interface ConversationRecord {
  id: string;
  userId: string;
  subject: string;
  board: string | null;
  grade: number | null;
  question: string;
  response: string;
  language: string;
  tokensUsed: number;
  createdAt: Date;
}

export interface ConversationListResponse {
  conversations: ConversationRecord[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(400, 'VALIDATION_ERROR', message, details);
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication required') {
    super(401, 'AUTHENTICATION_ERROR', message);
    this.name = 'AuthenticationError';
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Access denied') {
    super(403, 'FORBIDDEN', message);
    this.name = 'ForbiddenError';
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(404, 'NOT_FOUND', message);
    this.name = 'NotFoundError';
  }
}

export class RateLimitError extends AppError {
  constructor(message: string = 'Daily limit reached') {
    super(429, 'RATE_LIMIT_EXCEEDED', message);
    this.name = 'RateLimitError';
  }
}

export class SubscriptionRequiredError extends AppError {
  constructor(requiredPlan: string) {
    super(403, 'SUBSCRIPTION_REQUIRED', `This feature requires ${requiredPlan} plan or higher`);
    this.name = 'SubscriptionRequiredError';
  }
}

export class ClaudeAPIError extends AppError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(500, 'CLAUDE_API_ERROR', message, details);
    this.name = 'ClaudeAPIError';
  }
}
