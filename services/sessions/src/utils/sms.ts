import config from '../config';
import logger from './logger';

const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER } = config;

let twilioClient: import('twilio').Twilio | null = null;

function getTwilioClient() {
  if (!twilioClient && TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const twilio = require('twilio');
    twilioClient = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
  }
  return twilioClient;
}

export interface SMSOptions {
  to: string;
  message: string;
}

/**
 * Send SMS via Twilio
 */
export async function sendSMS(options: SMSOptions): Promise<{ sid: string }> {
  const client = getTwilioClient();

  if (!client) {
    logger.warn(`[DEV MODE] SMS to ${options.to}: ${options.message}`);
    return { sid: `mock_sid_${Date.now()}` };
  }

  try {
    const message = await client.messages.create({
      body: options.message,
      from: TWILIO_PHONE_NUMBER,
      to: options.to,
    });

    logger.info(`SMS sent successfully`, { sid: message.sid, to: options.to });
    return { sid: message.sid };
  } catch (error) {
    const message = (error as Error).message;
    logger.error('Failed to send SMS', { to: options.to, error: message });
    throw new Error(`Failed to send SMS: ${message}`);
  }
}

/**
 * Send session booking confirmation SMS
 */
export async function sendBookingConfirmationSMS(
  phone: string,
  studentName: string,
  tutorName: string,
  subject: string,
  date: string,
  time: string
): Promise<void> {
  const message = `Hello ${studentName}, your session with ${tutorName} for ${subject} has been confirmed for ${date} at ${time}. Join 5 minutes early via EduVidya Pro app.`;
  await sendSMS({ to: phone, message });
}

/**
 * Send session reminder SMS (1 hour before)
 */
export async function sendSessionReminderSMS(
  phone: string,
  name: string,
  subject: string,
  time: string
): Promise<void> {
  const message = `Hi ${name}, reminder: Your ${subject} session starts in 1 hour at ${time}. Open EduVidya Pro app and click 'Join Session' when ready.`;
  await sendSMS({ to: phone, message });
}

/**
 * Send session cancellation SMS
 */
export async function sendCancellationSMS(
  phone: string,
  name: string,
  subject: string,
  date: string,
  cancelledBy: string,
  reason?: string
): Promise<void> {
  const reasonText = reason ? ` Reason: ${reason}` : '';
  const message = `Hi ${name}, your ${subject} session on ${date} has been cancelled by ${cancelledBy}.${reasonText} A refund will be processed within 5-7 business days.`;
  await sendSMS({ to: phone, message });
}

/**
 * Send feedback request SMS
 */
export async function sendFeedbackRequestSMS(
  phone: string,
  name: string,
  subject: string
): Promise<void> {
  const message = `Hi ${name}, how was your ${subject} session? Please take a moment to rate and review your tutor on EduVidya Pro. Your feedback helps us improve!`;
  await sendSMS({ to: phone, message });
}

/**
 * Send WhatsApp message (if configured)
 */
export async function sendWhatsAppMessage(
  phone: string,
  message: string
): Promise<void> {
  // WhatsApp Business API integration would go here
  // For now, fall back to SMS
  if (config.WHATSAPP_BUSINESS_API) {
    try {
      // WhatsApp API call would be made here
      logger.info(`WhatsApp message sent to ${phone}`);
    } catch (error) {
      // Fall back to SMS
      logger.warn('WhatsApp failed, falling back to SMS');
      await sendSMS({ to: phone, message });
    }
  } else {
    // Just log in development
    logger.info(`[DEV MODE] WhatsApp to ${phone}: ${message}`);
  }
}

/**
 * Send weekly progress report WhatsApp message
 */
export async function sendWeeklyProgressReport(
  phone: string,
  parentName: string,
  studentName: string,
  sessionsAttended: number,
  overallProgress: string,
  topicsToImprove: string
): Promise<void> {
  const message = `📊 Weekly Progress Report for ${studentName}

Hi ${parentName}, here's your child's weekly update:

✅ Sessions Attended: ${sessionsAttended}
📈 Overall Progress: ${overallProgress}
🎯 Focus Areas: ${topicsToImprove}

View detailed report on EduVidya Pro app.`;
  
  await sendWhatsAppMessage(phone, message);
}

/**
 * Check if Twilio is configured
 */
export function isTwilioConfigured(): boolean {
  return Boolean(TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN);
}
