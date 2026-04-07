import { Router, Request, Response } from 'express';
import { Role } from '@prisma/client';
import prisma from '../utils/prisma';
import {
  CreateOrderSchema,
  VerifyPaymentSchema,
  PaymentHistoryQuerySchema,
  RefundSchema,
  CreateSubscriptionSchema,
  AuthenticatedRequest,
  AppError,
  ValidationError,
  NotFoundError,
  ForbiddenError,
  InvoiceData,
  InvoiceItem,
} from '../types/payment.types';
import {
  createRazorpayOrder,
  verifySignature,
  fetchPayment,
  refundPayment,
  verifyWebhookSignature,
} from '../utils/razorpay';
import { sendInvoiceEmail, sendPaymentConfirmationEmail, sendRefundEmail } from '../utils/sendgrid';
import {
  sendPaymentConfirmationWhatsApp,
  sendRefundNotificationWhatsApp,
  sendPaymentFailedWhatsApp,
  sendSubscriptionActivatedWhatsApp,
} from '../utils/whatsapp';
import { getSignedUrl } from '../utils/s3';
import { generateAndUploadInvoice, generateInvoiceNumber } from '../utils/invoice';
import { authenticate, requireRole } from '../middleware/authenticate';
import { asyncHandler, paymentRateLimiter, webhookRateLimiter, refundRateLimiter } from '../middleware';
import { logPayment, logWebhook } from '../utils/logger';
import { checkWebhookProcessed, markWebhookProcessed } from '../utils/redis';
import {
  SUBSCRIPTION_PRICING,
  SubscriptionPlanKey,
  BillingCycle,
  calculateGST,
  calculateTutorShare,
  GST_PERCENT,
} from '../config/pricing';
import config from '../config';

const router = Router();

router.post(
  '/payments/create-order',
  authenticate,
  paymentRateLimiter,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const validatedData = CreateOrderSchema.parse(req.body);
    const userId = req.user!.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, phone: true, name: true },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    const receipt = `rcpt_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    const order = await createRazorpayOrder({
      amount: validatedData.amount,
      currency: validatedData.currency,
      receipt,
      notes: {
        userId,
        type: validatedData.type,
        referenceId: validatedData.referenceId || '',
      },
    });

    const payment = await prisma.payment.create({
      data: {
        userId,
        amount: validatedData.amount,
        currency: validatedData.currency,
        method: 'UPI',
        gateway: 'RAZORPAY',
        gatewayOrderId: order.id,
        status: 'PENDING',
        type: validatedData.type,
        description: `Payment for ${validatedData.type}`,
        metadata: validatedData.metadata as object,
      },
    });

    logPayment.info('Order created', {
      orderId: order.id,
      paymentDbId: payment.id,
      userId,
      amount: validatedData.amount,
    });

    res.json({
      success: true,
      data: {
        orderId: order.id,
        amount: validatedData.amount,
        currency: validatedData.currency,
        keyId: config.RAZORPAY_KEY_ID,
      },
    });
  })
);

router.post(
  '/payments/verify',
  authenticate,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, paymentDbId } = VerifyPaymentSchema.parse(req.body);
    const userId = req.user!.userId;

    const payment = await prisma.payment.findUnique({
      where: { id: paymentDbId },
      include: { user: true },
    });

    if (!payment) {
      throw new NotFoundError('Payment not found');
    }

    if (payment.userId !== userId) {
      throw new ForbiddenError('You do not have permission to verify this payment');
    }

    if (payment.status === 'CAPTURED') {
      res.json({
        success: true,
        data: {
          success: true,
          invoiceUrl: payment.invoiceUrl,
        },
      });
      return;
    }

    const isValid = verifySignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);
    if (!isValid) {
      throw new AppError(400, 'INVALID_SIGNATURE', 'Payment verification failed');
    }

    const razorpayPayment = await fetchPayment(razorpayPaymentId);

    const { baseAmount, gstAmount, total } = calculateGST(payment.amount);

    const updatedPayment = await prisma.payment.update({
      where: { id: paymentDbId },
      data: {
        status: 'CAPTURED',
        gatewayPaymentId: razorpayPaymentId,
        method: razorpayPayment.method.toUpperCase().replace('-', '_'),
        gstAmount,
        gstPercent: GST_PERCENT,
      },
    });

    if (payment.type === 'SUBSCRIPTION') {
      const subscriptionData = payment.metadata as { plan?: string; billingCycle?: string } | undefined;
      if (subscriptionData?.plan) {
        const planEnd = new Date();
        if (subscriptionData.billingCycle === 'ANNUAL') {
          planEnd.setFullYear(planEnd.getFullYear() + 1);
        } else {
          planEnd.setMonth(planEnd.getMonth() + 1);
        }

        await prisma.subscription.upsert({
          where: { userId },
          create: {
            userId,
            plan: subscriptionData.plan as 'BASIC' | 'STANDARD' | 'PREMIUM' | 'COMPETITIVE',
            status: 'ACTIVE',
            currentPeriodStart: new Date(),
            currentPeriodEnd: planEnd,
            autoRenew: true,
            razorpaySubId: razorpayOrderId,
            features: JSON.stringify(SUBSCRIPTION_PRICING[subscriptionData.plan as SubscriptionPlanKey].features),
          },
          update: {
            status: 'ACTIVE',
            currentPeriodStart: new Date(),
            currentPeriodEnd: planEnd,
            razorpaySubId: razorpayOrderId,
            features: JSON.stringify(SUBSCRIPTION_PRICING[subscriptionData.plan as SubscriptionPlanKey].features),
          },
        });

        await sendSubscriptionActivatedWhatsApp(
          payment.user.phone,
          payment.user.name,
          SUBSCRIPTION_PRICING[subscriptionData.plan as SubscriptionPlanKey].name
        );
      }
    } else if (payment.type === 'SESSION' && payment.metadata) {
      const sessionData = payment.metadata as { sessionId?: string; tutorId?: string };
      if (sessionData.sessionId) {
        const { tutorShare, platformFee } = calculateTutorShare(payment.amount);

        await prisma.sessionBooking.updateMany({
          where: { sessionId: sessionData.sessionId, studentId: userId },
          data: { paymentId: payment.id },
        });

        await prisma.tutorProfile.update({
          where: { userId: sessionData.tutorId },
          data: { pendingPayout: { increment: tutorShare } },
        });

        await prisma.payment.update({
          where: { id: payment.id },
          data: { tutorId: sessionData.tutorId, tutorShare, platformFee },
        });
      }
    } else if (payment.type === 'COURSE' && payment.metadata) {
      const courseData = payment.metadata as { courseId?: string };
      if (courseData.courseId) {
        await prisma.enrollment.upsert({
          where: { studentId_courseId: { studentId: userId, courseId: courseData.courseId } },
          create: {
            studentId: userId,
            courseId: courseData.courseId,
            paymentId: payment.id,
            amountPaid: payment.amount,
          },
          update: {
            paymentId: payment.id,
            amountPaid: payment.amount,
          },
        });
      }
    }

    let invoiceUrl: string | null = null;
    try {
      const invoiceNumber = generateInvoiceNumber();
      const invoiceData: InvoiceData = {
        invoiceNumber,
        invoiceDate: new Date().toLocaleDateString('en-IN'),
        customerName: payment.user.name,
        customerEmail: payment.user.email,
        customerPhone: payment.user.phone,
        items: [
          {
            description: `EduVidya Pro - ${payment.type} Payment`,
            quantity: 1,
            unitPrice: baseAmount,
            amount: baseAmount,
          },
        ],
        subtotal: baseAmount,
        gstPercent: GST_PERCENT,
        gstAmount,
        total: payment.amount,
        paymentMethod: razorpayPayment.method.toUpperCase(),
        transactionId: razorpayPaymentId,
        orderId: razorpayOrderId,
        platformName: config.PLATFORM_NAME,
        platformAddress: config.PLATFORM_ADDRESS,
      };

      invoiceUrl = await generateAndUploadInvoice(invoiceData, `invoices/${invoiceNumber}.pdf`);

      await prisma.payment.update({
        where: { id: payment.id },
        data: { invoiceUrl },
      });

      await sendInvoiceEmail(
        payment.user.email,
        payment.user.name,
        invoiceNumber,
        invoiceUrl,
        payment.amount
      );
    } catch (error) {
      logPayment.error('Failed to generate invoice', { error });
    }

    await sendPaymentConfirmationWhatsApp(
      payment.user.phone,
      payment.user.name,
      payment.amount,
      razorpayPaymentId
    );

    logPayment.success('Payment verified and captured', {
      paymentDbId: payment.id,
      razorpayPaymentId,
    });

    res.json({
      success: true,
      data: {
        success: true,
        invoiceUrl,
      },
    });
  })
);

router.post(
  '/payments/webhook',
  webhookRateLimiter,
  asyncHandler(async (req: Request, res: Response) => {
    const signature = req.headers['x-razorpay-signature'] as string;
    const rawBody = req.body;

    if (!signature) {
      throw new AppError(400, 'MISSING_SIGNATURE', 'Webhook signature is required');
    }

    const bodyString = typeof rawBody === 'string' ? rawBody : JSON.stringify(rawBody);

    const isValid = verifyWebhookSignature(bodyString, signature);
    if (!isValid) {
      logWebhook.failure('Invalid webhook signature');
      throw new AppError(400, 'INVALID_WEBHOOK_SIGNATURE', 'Webhook signature verification failed');
    }

    const event = rawBody.event;
    const payload = rawBody.payload;

    logWebhook.info('Webhook received', { event });

    if (event === 'payment.captured') {
      const paymentEntity = payload.payment;
      if (!paymentEntity) {
        res.json({ success: true });
        return;
      }

      const existingPayment = await prisma.payment.findFirst({
        where: { gatewayPaymentId: paymentEntity.id },
      });

      if (existingPayment) {
        logWebhook.info('Payment already processed', { paymentId: paymentEntity.id });
        res.json({ success: true });
        return;
      }

      if (await checkWebhookProcessed(paymentEntity.id)) {
        logWebhook.info('Webhook already processed', { eventId: paymentEntity.id });
        res.json({ success: true });
        return;
      }

      const { baseAmount, gstAmount } = calculateGST(paymentEntity.amount);

      await prisma.payment.update({
        where: { gatewayOrderId: paymentEntity.order_id },
        data: {
          status: 'CAPTURED',
          gatewayPaymentId: paymentEntity.id,
          method: paymentEntity.method?.toUpperCase().replace('-', '_') || 'UPI',
          gstAmount,
          gstPercent: GST_PERCENT,
        },
      });

      await markWebhookProcessed(paymentEntity.id);
      logWebhook.success('Payment captured via webhook', { paymentId: paymentEntity.id });
    } else if (event === 'payment.failed') {
      const paymentEntity = payload.payment;
      if (!paymentEntity) {
        res.json({ success: true });
        return;
      }

      await prisma.payment.update({
        where: { gatewayOrderId: paymentEntity.order_id },
        data: { status: 'FAILED' },
      });

      const failedPayment = await prisma.payment.findFirst({
        where: { gatewayOrderId: paymentEntity.order_id },
        include: { user: true },
      });

      if (failedPayment) {
        await sendPaymentFailedWhatsApp(
          failedPayment.user.phone,
          failedPayment.user.name,
          paymentEntity.error_description || 'Payment failed'
        );
      }

      logWebhook.success('Payment failed via webhook', { orderId: paymentEntity.order_id });
    } else if (event === 'refund.processed') {
      const refundEntity = payload.refund;
      if (!refundEntity) {
        res.json({ success: true });
        return;
      }

      await prisma.payment.update({
        where: { gatewayPaymentId: refundEntity.payment_id },
        data: {
          status: 'REFUNDED',
          refundId: refundEntity.id,
          refundAmount: refundEntity.amount,
          refundedAt: new Date(),
        },
      });

      const refundedPayment = await prisma.payment.findFirst({
        where: { gatewayPaymentId: refundEntity.payment_id },
        include: { user: true },
      });

      if (refundedPayment) {
        await sendRefundNotificationWhatsApp(
          refundedPayment.user.phone,
          refundedPayment.user.name,
          refundEntity.amount
        );
      }

      logWebhook.success('Refund processed via webhook', { refundId: refundEntity.id });
    }

    res.json({ success: true });
  })
);

router.get(
  '/payments/history/:userId',
  authenticate,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const { userId } = req.params;
    const query = PaymentHistoryQuerySchema.parse(req.query);
    const currentUserId = req.user!.userId;
    const userRole = req.user!.role;

    if (userId !== currentUserId && userRole !== Role.ADMIN) {
      throw new ForbiddenError('You can only view your own payment history');
    }

    const where: Record<string, unknown> = { userId };

    if (query.status) {
      where.status = query.status;
    }
    if (query.type) {
      where.type = query.type;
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

    const [payments, total] = await Promise.all([
      prisma.payment.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (query.page - 1) * query.limit,
        take: query.limit,
        select: {
          id: true,
          amount: true,
          currency: true,
          status: true,
          type: true,
          method: true,
          gatewayPaymentId: true,
          gstAmount: true,
          invoiceUrl: true,
          createdAt: true,
        },
      }),
      prisma.payment.count({ where }),
    ]);

    res.json({
      success: true,
      data: {
        payments,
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

router.post(
  '/payments/refund',
  authenticate,
  requireRole(Role.ADMIN),
  refundRateLimiter,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const { paymentId, reason } = RefundSchema.parse(req.body);

    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: { user: true },
    });

    if (!payment) {
      throw new NotFoundError('Payment not found');
    }

    if (payment.status !== 'CAPTURED') {
      throw new AppError(400, 'INVALID_STATUS', 'Only captured payments can be refunded');
    }

    if (payment.status === 'REFUNDED') {
      throw new AppError(400, 'ALREADY_REFUNDED', 'Payment has already been refunded');
    }

    const refund = await refundPayment(payment.gatewayPaymentId!);

    await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: 'REFUNDED',
        refundId: refund.id,
        refundAmount: refund.amount,
        refundReason: reason,
        refundedAt: new Date(),
      },
    });

    await sendRefundEmail(payment.user.email, payment.user.name, refund.amount, refund.id, reason);

    await sendRefundNotificationWhatsApp(payment.user.phone, payment.user.name, refund.amount);

    logPayment.success('Refund processed', {
      paymentId,
      refundId: refund.id,
      amount: refund.amount,
    });

    res.json({
      success: true,
      data: {
        success: true,
        refundId: refund.id,
        refundAmount: refund.amount,
        message: 'Refund processed successfully',
      },
    });
  })
);

router.get(
  '/payments/invoice/:paymentId',
  authenticate,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const { paymentId } = req.params;
    const currentUserId = req.user!.userId;
    const userRole = req.user!.role;

    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      select: {
        userId: true,
        invoiceUrl: true,
      },
    });

    if (!payment) {
      throw new NotFoundError('Payment not found');
    }

    if (payment.userId !== currentUserId && userRole !== Role.ADMIN) {
      throw new ForbiddenError('You do not have permission to view this invoice');
    }

    if (!payment.invoiceUrl) {
      throw new NotFoundError('Invoice not available');
    }

    const keyParts = payment.invoiceUrl.split('/');
    const key = keyParts.slice(keyParts.indexOf('invoices')).join('/');
    const signedUrl = await getSignedUrl(key, 3600);

    res.json({
      success: true,
      data: {
        invoiceUrl: signedUrl,
        expiresIn: 3600,
      },
    });
  })
);

router.post(
  '/payments/subscription/create',
  authenticate,
  requireRole(Role.STUDENT),
  paymentRateLimiter,
  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const { plan, billingCycle } = CreateSubscriptionSchema.parse(req.body);
    const userId = req.user!.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, phone: true, name: true },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    const existingSubscription = await prisma.subscription.findUnique({
      where: { userId },
    });

    if (existingSubscription && existingSubscription.status === 'ACTIVE' && !existingSubscription.cancelAtPeriodEnd) {
      throw new AppError(400, 'SUBSCRIPTION_EXISTS', 'You already have an active subscription');
    }

    const planConfig = SUBSCRIPTION_PRICING[plan];
    const amount = planConfig[billingCycle as BillingCycle];

    const receipt = `sub_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    const razorpaySubscription = await createRazorpayOrder({
      amount,
      currency: 'INR',
      receipt,
      notes: {
        userId,
        plan,
        billingCycle,
      },
    });

    const planEnd = new Date();
    if (billingCycle === 'ANNUAL') {
      planEnd.setFullYear(planEnd.getFullYear() + 1);
    } else {
      planEnd.setMonth(planEnd.getMonth() + 1);
    }

    const payment = await prisma.payment.create({
      data: {
        userId,
        amount,
        currency: 'INR',
        method: 'UPI',
        gateway: 'RAZORPAY',
        gatewayOrderId: razorpaySubscription.id,
        status: 'PENDING',
        type: 'SUBSCRIPTION',
        description: `Subscription - ${planConfig.name} (${billingCycle})`,
        metadata: { plan, billingCycle } as object,
      },
    });

    logPayment.info('Subscription order created', {
      subscriptionId: razorpaySubscription.id,
      plan,
      billingCycle,
      amount,
    });

    res.json({
      success: true,
      data: {
        subscriptionId: razorpaySubscription.id,
        amount,
        currency: 'INR',
        keyId: config.RAZORPAY_KEY_ID,
      },
    });
  })
);

export default router;
