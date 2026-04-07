import Razorpay from 'razorpay';
import crypto from 'crypto';
import config from '../config';
import { logPayment } from './logger';
import { AppError } from '../types/payment.types';

const razorpay = new Razorpay({
  key_id: config.RAZORPAY_KEY_ID,
  key_secret: config.RAZORPAY_KEY_SECRET,
});

export interface CreateOrderOptions {
  amount: number;
  currency: string;
  receipt: string;
  notes?: Record<string, string>;
}

export interface CreateOrderResult {
  id: string;
  entity: string;
  amount: number;
  amount_paid: number;
  amount_due: number;
  currency: string;
  receipt: string;
  status: string;
  created_at: number;
}

export async function createRazorpayOrder(options: CreateOrderOptions): Promise<CreateOrderResult> {
  try {
    const order = await razorpay.orders.create(options);
    logPayment.info('Razorpay order created', {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
    return order;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to create Razorpay order', { error: errorMessage });
    throw new AppError(500, 'RAZORPAY_ORDER_FAILED', 'Failed to create payment order');
  }
}

export function verifySignature(orderId: string, paymentId: string, signature: string): boolean {
  try {
    const expectedSignature = crypto
      .createHmac('sha256', config.RAZORPAY_KEY_SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const isValid = crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );

    if (!isValid) {
      logPayment.failure('Signature verification failed', { orderId, paymentId });
    }

    return isValid;
  } catch (error) {
    logPayment.error('Signature verification error', { error });
    return false;
  }
}

export async function fetchPayment(paymentId: string): Promise<Razorpay.Payment> {
  try {
    const payment = await razorpay.payments.fetch(paymentId);
    return payment;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to fetch Razorpay payment', { paymentId, error: errorMessage });
    throw new AppError(500, 'RAZORPAY_FETCH_FAILED', 'Failed to fetch payment details');
  }
}

export async function refundPayment(paymentId: string, amount?: number): Promise<Razorpay.Refund> {
  try {
    const options: Razorpay.RefundOptions = {};
    if (amount) {
      options.amount = amount;
    }

    const refund = await razorpay.payments.refund(paymentId, options);
    logPayment.success('Refund initiated', { paymentId, refundId: refund.id, amount: refund.amount });
    return refund;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to initiate refund', { paymentId, error: errorMessage });
    throw new AppError(500, 'RAZORPAY_REFUND_FAILED', 'Failed to process refund');
  }
}

export interface CreateSubscriptionOptions {
  planId: string;
  totalCount: number;
  quantity: number;
  customerNotify: boolean;
  notes?: Record<string, string>;
  startAt?: number;
}

export async function createSubscription(options: CreateSubscriptionOptions): Promise<Razorpay.Subscription> {
  try {
    const subscription = await razorpay.subscriptions.create(options);
    logPayment.info('Subscription created', { subscriptionId: subscription.id, planId: options.planId });
    return subscription;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to create subscription', { error: errorMessage });
    throw new AppError(500, 'RAZORPAY_SUBSCRIPTION_FAILED', 'Failed to create subscription');
  }
}

export function verifyWebhookSignature(payload: string, signature: string): boolean {
  try {
    const expectedSignature = crypto
      .createHmac('sha256', config.RAZORPAY_WEBHOOK_SECRET)
      .update(payload)
      .digest('hex');

    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
  } catch (error) {
    logPayment.error('Webhook signature verification error', { error });
    return false;
  }
}

export async function cancelSubscription(subscriptionId: string): Promise<Razorpay.Subscription> {
  try {
    const subscription = await razorpay.subscriptions.cancel(subscriptionId);
    logPayment.success('Subscription cancelled', { subscriptionId });
    return subscription;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to cancel subscription', { subscriptionId, error: errorMessage });
    throw new AppError(500, 'RAZORPAY_CANCEL_FAILED', 'Failed to cancel subscription');
  }
}

export default razorpay;
