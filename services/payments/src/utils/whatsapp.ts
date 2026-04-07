import config from '../config';
import { logPayment } from './logger';

interface WhatsAppMessage {
  to: string;
  templateName: string;
  language?: string;
  components?: {
    type: string;
    parameters: { type: string; text?: string }[];
  }[];
}

export async function sendWhatsAppMessage(message: WhatsAppMessage): Promise<boolean> {
  if (!config.WHATSAPP_API_URL || !config.WHATSAPP_API_TOKEN) {
    logPayment.failure('WhatsApp API not configured', { to: message.to });
    return false;
  }

  try {
    const formattedPhone = formatPhoneNumber(message.to);

    const payload = {
      messaging_product: 'whatsapp',
      to: formattedPhone,
      type: 'template',
      template: {
        name: message.templateName,
        language: {
          code: message.language || 'en',
        },
        components: message.components || [],
      },
    };

    const response = await fetch(`${config.WHATSAPP_API_URL}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.WHATSAPP_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      logPayment.error('WhatsApp API error', { status: response.status, error: errorText });
      return false;
    }

    logPayment.success('WhatsApp message sent', { to: formattedPhone, template: message.templateName });
    return true;
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    logPayment.error('Failed to send WhatsApp message', { error: errorMessage });
    return false;
  }
}

function formatPhoneNumber(phone: string): string {
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('91') && cleaned.length > 10) {
    return cleaned;
  }
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  return `91${cleaned}`;
}

export async function sendPaymentConfirmationWhatsApp(
  phone: string,
  customerName: string,
  amount: number,
  paymentId: string
): Promise<boolean> {
  const formattedAmount = (amount / 100).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  });

  return sendWhatsAppMessage({
    to: phone,
    templateName: 'payment_confirmation',
    language: 'en',
    components: [
      {
        type: 'body',
        parameters: [
          { type: 'text', text: customerName },
          { type: 'text', text: formattedAmount },
          { type: 'text', text: paymentId },
        ],
      },
    ],
  });
}

export async function sendRefundNotificationWhatsApp(
  phone: string,
  customerName: string,
  amount: number
): Promise<boolean> {
  const formattedAmount = (amount / 100).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  });

  return sendWhatsAppMessage({
    to: phone,
    templateName: 'refund_notification',
    language: 'en',
    components: [
      {
        type: 'body',
        parameters: [
          { type: 'text', text: customerName },
          { type: 'text', text: formattedAmount },
        ],
      },
    ],
  });
}

export async function sendPaymentFailedWhatsApp(
  phone: string,
  customerName: string,
  reason: string
): Promise<boolean> {
  return sendWhatsAppMessage({
    to: phone,
    templateName: 'payment_failed',
    language: 'en',
    components: [
      {
        type: 'body',
        parameters: [
          { type: 'text', text: customerName },
          { type: 'text', text: reason },
        ],
      },
    ],
  });
}

export async function sendSubscriptionActivatedWhatsApp(
  phone: string,
  customerName: string,
  planName: string
): Promise<boolean> {
  return sendWhatsAppMessage({
    to: phone,
    templateName: 'subscription_activated',
    language: 'en',
    components: [
      {
        type: 'body',
        parameters: [
          { type: 'text', text: customerName },
          { type: 'text', text: planName },
        ],
      },
    ],
  });
}
