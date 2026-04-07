import Razorpay from 'razorpay';
import crypto from 'crypto';
import config from '../config';
import logger, { logPayment } from './logger';

const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET } = config;

let razorpay: Razorpay | null = null;

function getRazorpay(): Razorpay {
  if (!razorpay) {
    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
      throw new Error('Razorpay credentials not configured');
    }
    razorpay = new Razorpay({
      key_id: RAZORPAY_KEY_ID,
      key_secret: RAZORPAY_KEY_SECRET,
    });
  }
  return razorpay;
}

export interface CreateOrderParams {
  amount: number; // in paisa
  currency?: string;
  receipt: string;
  notes?: Record<string, string>;
}

export interface OrderResponse {
  id: string;
  entity: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
  created_at: number;
}

/**
 * Create a Razorpay order for session payment
 */
export async function createOrder(params: CreateOrderParams): Promise<OrderResponse> {
  try {
    const razorpayInstance = getRazorpay();

    const orderOptions = {
      amount: params.amount,
      currency: params.currency || 'INR',
      receipt: params.receipt,
      notes: params.notes || {},
    };

    const order = await razorpayInstance.orders.create(orderOptions);

    logPayment.initiated(order.id, params.receipt, params.amount);

    return {
      id: order.id,
      entity: order.entity,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      status: order.status,
      created_at: order.created_at,
    };
  } catch (error) {
    const message = (error as Error).message;
    logPayment.failed(params.receipt, message);
    throw new Error(`Failed to create Razorpay order: ${message}`);
  }
}

/**
 * Verify Razorpay payment signature
 */
export function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  try {
    const payload = `${orderId}|${paymentId}`;
    const expectedSignature = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(payload)
      .digest('hex');

    const isValid = crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );

    return isValid;
  } catch {
    return false;
  }
}

/**
 * Verify webhook signature
 */
export function verifyWebhookSignature(payload: string, signature: string): boolean {
  try {
    const expectedSignature = crypto
      .createHmac('sha256', RAZORPAY_WEBHOOK_SECRET)
      .update(payload)
      .digest('hex');

    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );
  } catch {
    return false;
  }
}

/**
 * Capture a payment
 */
export async function capturePayment(paymentId: string, amount: number): Promise<void> {
  try {
    const razorpayInstance = getRazorpay();
    await razorpayInstance.payments.capture(paymentId, amount);
    logPayment.captured(paymentId, '');
  } catch (error) {
    const message = (error as Error).message;
    logger.error('Failed to capture payment', { paymentId, error: message });
    throw new Error(`Failed to capture payment: ${message}`);
  }
}

/**
 * Refund a payment
 */
export async function refundPayment(
  paymentId: string,
  amount?: number
): Promise<{ id: string; status: string }> {
  try {
    const razorpayInstance = getRazorpay();

    const refundOptions: { payment_id: string; amount?: number } = {
      payment_id: paymentId,
    };

    if (amount) {
      refundOptions.amount = amount;
    }

    const refund = await razorpayInstance.payments.refund(refundOptions);

    logPayment.refunded(refund.id, paymentId, amount || 0);

    return {
      id: refund.id,
      status: refund.status,
    };
  } catch (error) {
    const message = (error as Error).message;
    logger.error('Failed to refund payment', { paymentId, error: message });
    throw new Error(`Failed to refund payment: ${message}`);
  }
}

/**
 * Get payment details
 */
export async function getPayment(paymentId: string): Promise<{
  id: string;
  status: string;
  amount: number;
  currency: string;
  method: string;
}> {
  try {
    const razorpayInstance = getRazorpay();
    const payment = await razorpayInstance.payments.fetch(paymentId);

    return {
      id: payment.id,
      status: payment.status,
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method,
    };
  } catch (error) {
    const message = (error as Error).message;
    throw new Error(`Failed to fetch payment: ${message}`);
  }
}

/**
 * Check if Razorpay is configured
 */
export function isRazorpayConfigured(): boolean {
  return Boolean(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET);
}

/**
 * Generate mock order for development
 */
export function generateMockOrder(params: CreateOrderParams): OrderResponse {
  return {
    id: `order_mock_${Date.now()}`,
    entity: 'order',
    amount: params.amount,
    currency: params.currency || 'INR',
    receipt: params.receipt,
    status: 'created',
    created_at: Math.floor(Date.now() / 1000),
  };
}
