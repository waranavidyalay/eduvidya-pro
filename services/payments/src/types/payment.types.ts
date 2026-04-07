import { z } from 'zod';

export const PaymentTypeEnum = z.enum(['SESSION', 'SUBSCRIPTION', 'COURSE', 'TEST']);
export type PaymentType = z.infer<typeof PaymentTypeEnum>;

export const CreateOrderSchema = z.object({
  amount: z.number().int().positive('Amount must be positive'),
  currency: z.string().default('INR'),
  type: PaymentTypeEnum,
  referenceId: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;

export const VerifyPaymentSchema = z.object({
  razorpayOrderId: z.string().min(1, 'Razorpay order ID is required'),
  razorpayPaymentId: z.string().min(1, 'Razorpay payment ID is required'),
  razorpaySignature: z.string().min(1, 'Razorpay signature is required'),
  paymentDbId: z.string().min(1, 'Payment database ID is required'),
});

export type VerifyPaymentInput = z.infer<typeof VerifyPaymentSchema>;

export const PaymentHistoryQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  status: z.enum(['PENDING', 'PROCESSING', 'CAPTURED', 'FAILED', 'REFUNDED']).optional(),
  type: PaymentTypeEnum.optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
});

export type PaymentHistoryQuery = z.infer<typeof PaymentHistoryQuerySchema>;

export const RefundSchema = z.object({
  paymentId: z.string().min(1, 'Payment ID is required'),
  reason: z.string().min(1, 'Refund reason is required'),
});

export type RefundInput = z.infer<typeof RefundSchema>;

export const SubscriptionPlanEnum = z.enum(['BASIC', 'STANDARD', 'PREMIUM', 'COMPETITIVE']);
export type SubscriptionPlanInput = z.infer<typeof SubscriptionPlanEnum>;

export const BillingCycleEnum = z.enum(['MONTHLY', 'ANNUAL']);
export type BillingCycleInput = z.infer<typeof BillingCycleEnum>;

export const CreateSubscriptionSchema = z.object({
  plan: SubscriptionPlanEnum,
  billingCycle: BillingCycleEnum.default('MONTHLY'),
});

export type CreateSubscriptionInput = z.infer<typeof CreateSubscriptionSchema>;

export interface CreateOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  invoiceUrl: string | null;
}

export interface PaymentHistoryResponse {
  payments: PaymentRecord[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PaymentRecord {
  id: string;
  amount: number;
  currency: string;
  status: string;
  type: string;
  method: string | null;
  gatewayPaymentId: string | null;
  gstAmount: number | null;
  invoiceUrl: string | null;
  createdAt: Date;
}

export interface CreateSubscriptionResponse {
  subscriptionId: string;
  shortUrl: string;
}

export interface RefundResponse {
  success: boolean;
  refundId: string;
  refundAmount: number;
  message: string;
}

export interface InvoiceData {
  invoiceNumber: string;
  invoiceDate: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress?: string;
  gstNumber?: string;
  items: InvoiceItem[];
  subtotal: number;
  gstPercent: number;
  gstAmount: number;
  total: number;
  paymentMethod: string;
  transactionId: string;
  orderId: string;
  platformName: string;
  platformAddress: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface WebhookEvent {
  event: string;
  payload: {
    payment?: {
      id: string;
      entity: string;
      amount: number;
      currency: string;
      status: string;
      method: string;
      order_id: string;
      invoice_id: string | null;
      description: string | null;
      created_at: number;
    };
    subscription?: {
      id: string;
      entity: string;
      status: string;
      current_start: number;
      current_end: number;
    };
    refund?: {
      id: string;
      entity: string;
      amount: number;
      status: string;
      payment_id: string;
      created_at: number;
    };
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

export class ConflictError extends AppError {
  constructor(message: string) {
    super(409, 'CONFLICT', message);
    this.name = 'ConflictError';
  }
}

export class RazorpayError extends AppError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(400, 'RAZORPAY_ERROR', message, details);
    this.name = 'RazorpayError';
  }
}
