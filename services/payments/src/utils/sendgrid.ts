import sgMail from '@sendgrid/mail';
import config from '../config';
import { logPayment } from './logger';

if (config.SENDGRID_API_KEY) {
  sgMail.setApiKey(config.SENDGRID_API_KEY);
}

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(options: SendEmailOptions): Promise<boolean> {
  if (!config.SENDGRID_API_KEY) {
    logPayment.failure('SendGrid not configured - email not sent', { to: options.to });
    return false;
  }

  try {
    const msg = {
      to: options.to,
      from: options.from || {
        email: config.SENDGRID_FROM_EMAIL,
        name: config.SENDGRID_FROM_NAME,
      },
      subject: options.subject,
      html: options.html,
    };

    await sgMail.send(msg);
    logPayment.success('Email sent', { to: options.to, subject: options.subject });
    return true;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to send email', { to: options.to, error: errorMessage });
    return false;
  }
}

export async function sendInvoiceEmail(
  to: string,
  customerName: string,
  invoiceNumber: string,
  invoicePdfUrl: string,
  amount: number
): Promise<boolean> {
  const formattedAmount = (amount / 100).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
  });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Invoice ${invoiceNumber}</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #1B3A6B 0%, #2E5A9B 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 28px;">EduVidya Pro</h1>
        <p style="color: #E8D5B7; margin: 10px 0 0;">Online Tutoring Platform</p>
      </div>
      
      <div style="background: #fff; padding: 30px; border: 1px solid #E5E7EB;">
        <p style="margin-top: 0;">Dear ${customerName},</p>
        <p>Thank you for your payment! Your invoice is attached below.</p>
        
        <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0;"><strong>Invoice Number:</strong> ${invoiceNumber}</p>
          <p style="margin: 10px 0 0;"><strong>Amount:</strong> ${formattedAmount}</p>
        </div>
        
        <p>You can download your invoice from the link below:</p>
        <a href="${invoicePdfUrl}" style="display: inline-block; background: #1B3A6B; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0;">Download Invoice</a>
        
        <p style="margin-top: 30px;">If you have any questions, please contact us at <a href="mailto:${config.PLATFORM_EMAIL}">${config.PLATFORM_EMAIL}</a></p>
        
        <p>Best regards,<br><strong>EduVidya Pro Team</strong></p>
      </div>
      
      <div style="background: #F9FAFB; padding: 20px; text-align: center; font-size: 12px; color: #6B7280; border-radius: 0 0 10px 10px; border: 1px solid #E5E7EB; border-top: none;">
        <p style="margin: 0;">${config.PLATFORM_NAME} | ${config.PLATFORM_ADDRESS}</p>
        <p style="margin: 5px 0 0;">This is an automated message. Please do not reply to this email.</p>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to,
    subject: `Payment Successful - Invoice ${invoiceNumber}`,
    html,
  });
}

export async function sendPaymentConfirmationEmail(
  to: string,
  customerName: string,
  amount: number,
  paymentId: string,
  invoiceUrl: string | null
): Promise<boolean> {
  const formattedAmount = (amount / 100).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
  });

  const invoiceSection = invoiceUrl
    ? `<a href="${invoiceUrl}" style="display: inline-block; background: #1B3A6B; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 15px;">Download Invoice</a>`
    : '<p style="color: #6B7280;">Invoice will be sent separately.</p>';

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Payment Confirmation</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #059669 0%, #10B981 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 24px;">✓ Payment Confirmed</h1>
      </div>
      
      <div style="background: #fff; padding: 30px; border: 1px solid #E5E7EB;">
        <p style="margin-top: 0;">Dear ${customerName},</p>
        <p>We are pleased to confirm that your payment has been received successfully.</p>
        
        <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0;"><strong>Payment ID:</strong> ${paymentId}</p>
          <p style="margin: 10px 0 0;"><strong>Amount Paid:</strong> ${formattedAmount}</p>
          <p style="margin: 10px 0 0;"><strong>Status:</strong> <span style="color: #059669; font-weight: bold;">SUCCESS</span></p>
        </div>
        
        ${invoiceSection}
        
        <p style="margin-top: 30px;">Thank you for choosing EduVidya Pro!</p>
        <p>Best regards,<br><strong>EduVidya Pro Team</strong></p>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to,
    subject: `Payment Confirmed - ${formattedAmount}`,
    html,
  });
}

export async function sendRefundEmail(
  to: string,
  customerName: string,
  amount: number,
  refundId: string,
  reason: string
): Promise<boolean> {
  const formattedAmount = (amount / 100).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
  });

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Refund Processed</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #D97706 0%, #F59E0B 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 24px;">Refund Processed</h1>
      </div>
      
      <div style="background: #fff; padding: 30px; border: 1px solid #E5E7EB;">
        <p style="margin-top: 0;">Dear ${customerName},</p>
        <p>Your refund has been processed successfully.</p>
        
        <div style="background: #FEF3C7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #D97706;">
          <p style="margin: 0;"><strong>Refund ID:</strong> ${refundId}</p>
          <p style="margin: 10px 0 0;"><strong>Amount Refunded:</strong> ${formattedAmount}</p>
          <p style="margin: 10px 0 0;"><strong>Reason:</strong> ${reason}</p>
        </div>
        
        <p>The refund has been initiated to your original payment method. Please allow 5-7 business days for the amount to reflect in your account.</p>
        
        <p style="margin-top: 30px;">If you have any questions, please contact us at <a href="mailto:${config.PLATFORM_EMAIL}">${config.PLATFORM_EMAIL}</a></p>
        <p>Best regards,<br><strong>EduVidya Pro Team</strong></p>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to,
    subject: `Refund Processed - ${formattedAmount}`,
    html,
  });
}
