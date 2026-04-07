import { z } from 'zod';

// ============================================================================
// Enums
// ============================================================================

export enum Role {
  STUDENT = 'STUDENT',
  TUTOR = 'TUTOR',
  PARENT = 'PARENT',
  SCHOOL = 'SCHOOL',
  ADMIN = 'ADMIN',
}

export enum SessionType {
  ONE_ON_ONE = 'ONE_ON_ONE',
  GROUP = 'GROUP',
  WEBINAR = 'WEBINAR',
}

export enum SessionStatus {
  SCHEDULED = 'SCHEDULED',
  CONFIRMED = 'CONFIRMED',
  LIVE = 'LIVE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW',
}

export enum Language {
  MARATHI = 'MARATHI',
  HINDI = 'HINDI',
  ENGLISH = 'ENGLISH',
  TAMIL = 'TAMIL',
  TELUGU = 'TELUGU',
  KANNADA = 'KANNADA',
  GUJARATI = 'GUJARATI',
  BENGALI = 'BENGALI',
}

export enum Board {
  CBSE = 'CBSE',
  ICSE = 'ICSE',
  SSC = 'SSC',
  HSC = 'HSC',
  Karnataka = 'KARNATAKA',
  OTHER = 'OTHER',
}

// ============================================================================
// Zod Schemas
// ============================================================================

export const bookSessionSchema = z.object({
  tutorId: z.string().min(1, 'Tutor ID is required'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time format (HH:MM)'),
  duration: z.enum(['30', '45', '60', '90'], {
    errorMap: () => ({ message: 'Duration must be 30, 45, 60, or 90 minutes' }),
  }),
  subject: z.string().min(1, 'Subject is required').max(100),
  type: z.nativeEnum(SessionType),
  board: z.nativeEnum(Board).optional(),
  language: z.nativeEnum(Language).default(Language.MARATHI),
  notes: z.string().max(500).optional(),
});

export const confirmBookingSchema = z.object({
  sessionId: z.string().min(1, 'Session ID is required'),
  razorpayPaymentId: z.string().min(1, 'Payment ID is required'),
  razorpaySignature: z.string().min(1, 'Signature is required'),
});

export const cancelSessionSchema = z.object({
  reason: z.string().max(500).optional(),
});

export const completeSessionSchema = z.object({
  notes: z.string().max(1000).optional(),
  whiteboardSnapshotUrl: z.string().url().optional(),
});

export const sessionQuerySchema = z.object({
  status: z.nativeEnum(SessionStatus).optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

// ============================================================================
// Type Exports
// ============================================================================

export type BookSessionInput = z.infer<typeof bookSessionSchema>;
export type ConfirmBookingInput = z.infer<typeof confirmBookingSchema>;
export type CancelSessionInput = z.infer<typeof cancelSessionSchema>;
export type CompleteSessionInput = z.infer<typeof completeSessionSchema>;
export type SessionQueryInput = z.infer<typeof sessionQuerySchema>;

// ============================================================================
// API Response Types
// ============================================================================

export interface SessionResponse {
  sessionId: string;
  tutorId: string;
  studentId: string;
  subject: string;
  board?: Board;
  language: Language;
  type: SessionType;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  duration: number;
  status: SessionStatus;
  amount: number;
  currency: string;
  agoraChannel: string;
  notes?: string;
}

export interface BookingResponse {
  sessionId: string;
  razorpayOrderId: string;
  amount: number;
  currency: string;
  agoraChannel: string;
}

export interface BookingConfirmationResponse {
  session: SessionResponse;
  agoraToken: string;
  agoraChannel: string;
}

export interface JoinSessionResponse {
  agoraToken: string;
  agoraChannel: string;
  agoraAppId: string;
  session: SessionResponse;
}

// ============================================================================
// JWT Payload
// ============================================================================

export interface JwtPayload {
  userId: string;
  email: string;
  role: Role;
  type: 'access' | 'refresh';
}

// ============================================================================
// Express Extended Request
// ============================================================================

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

// ============================================================================
// Error Classes
// ============================================================================

export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;
  public code: string;

  constructor(message: string, statusCode: number, code: string = 'ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    this.code = code;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden') {
    super(message, 403, 'FORBIDDEN');
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(message, 404, 'NOT_FOUND');
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409, 'CONFLICT');
  }
}

export class PaymentError extends AppError {
  constructor(message: string) {
    super(message, 402, 'PAYMENT_FAILED');
  }
}
