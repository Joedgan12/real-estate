import nodemailer from 'nodemailer';
import { Twilio } from 'twilio';
import admin from 'firebase-admin';
import { prisma } from './db';
import { logger } from './logging';

// ==========================================
// Email (SendGrid via Nodemailer)
// ==========================================

const emailTransporter = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: {
    user: 'apikey',
    pass: process.env.SENDGRID_API_KEY || '',
  },
});

export async function sendEmail(
  to: string,
  subject: string,
  html: string,
  retries = 0
): Promise<boolean> {
  try {
    if (!process.env.SENDGRID_API_KEY && process.env.NODE_ENV === 'production') {
      throw new Error('SendGrid API key not configured');
    }

    if (!process.env.SENDGRID_API_KEY) {
      logger.warn(`[MOCK] Would send email to ${to}: ${subject}`);
      return true;
    }

    await emailTransporter.sendMail({
      from: process.env.SENDGRID_FROM_EMAIL || 'noreply@kros.example.com',
      to,
      subject,
      html,
    });

    logger.info(`Email sent to ${to}`, { subject });
    return true;
  } catch (err) {
    logger.error(`Failed to send email to ${to}:`, err);
    if (retries < 2) {
      return sendEmail(to, subject, html, retries + 1);
    }
    return false;
  }
}

// ==========================================
// SMS (Twilio)
// ==========================================

const twilioClient = new Twilio(
  process.env.TWILIO_ACCOUNT_SID || '',
  process.env.TWILIO_AUTH_TOKEN || ''
);

export async function sendSMS(
  phoneNumber: string,
  message: string,
  retries = 0
): Promise<boolean> {
  try {
    if (!process.env.TWILIO_ACCOUNT_SID && process.env.NODE_ENV === 'production') {
      throw new Error('Twilio credentials not configured');
    }

    if (!process.env.TWILIO_ACCOUNT_SID) {
      logger.warn(`[MOCK] Would send SMS to ${phoneNumber}: ${message}`);
      return true;
    }

    await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER || '+1234567890',
      to: phoneNumber,
    });

    logger.info(`SMS sent to ${phoneNumber}`);
    return true;
  } catch (err) {
    logger.error(`Failed to send SMS to ${phoneNumber}:`, err);
    if (retries < 2) {
      return sendSMS(phoneNumber, message, retries + 1);
    }
    return false;
  }
}

// ==========================================
// Push Notifications (Firebase)
// ==========================================

export async function sendPushNotification(
  deviceToken: string,
  title: string,
  body: string,
  data?: Record<string, string>
): Promise<boolean> {
  try {
    if (!process.env.FIREBASE_PROJECT_ID && process.env.NODE_ENV === 'production') {
      throw new Error('Firebase not configured');
    }

    if (!process.env.FIREBASE_PROJECT_ID) {
      logger.warn(`[MOCK] Would send push to ${deviceToken}: ${title}`);
      return true;
    }

    const message = {
      notification: { title, body },
      webpush: {
        data: data || {},
      },
      token: deviceToken,
    };

    await admin.messaging().send(message as any);

    logger.info(`Push notification sent to ${deviceToken}`);
    return true;
  } catch (err) {
    logger.error(`Failed to send push notification:`, err);
    return false;
  }
}

// ==========================================
// Unified Notification Handler
// ==========================================

export type NotificationType = 'email' | 'sms' | 'push' | 'in_app';

export interface SendNotificationParams {
  userId: string;
  type: NotificationType;
  subject?: string;
  message: string;
  recipient?: string; // email, phone, or device token
  data?: Record<string, string>;
}

export async function sendNotification(params: SendNotificationParams): Promise<boolean> {
  const { userId, type, subject, message, recipient, data } = params;

  try {
    let success = false;

    switch (type) {
      case 'email':
        if (!recipient) throw new Error('Email recipient required');
        success = await sendEmail(
          recipient,
          subject || 'Notification from KROS',
          message
        );
        break;

      case 'sms':
        if (!recipient) throw new Error('Phone number required');
        success = await sendSMS(recipient, message);
        break;

      case 'push':
        if (!recipient) throw new Error('Device token required');
        success = await sendPushNotification(recipient, subject || 'KROS', message, data);
        break;

      case 'in_app':
        // Store in_app notifications in database
        await prisma.notification.create({
          data: {
            userId,
            type: 'in_app',
            subject,
            message,
            recipient: userId,
            status: 'sent',
            sentAt: new Date(),
          },
        });
        success = true;
        break;
    }

    // Log notification attempt
    if (success) {
      await prisma.notification.create({
        data: {
          userId,
          type,
          subject,
          message,
          recipient: recipient || userId,
          status: 'sent',
          sentAt: new Date(),
        },
      });
    }

    return success;
  } catch (err) {
    logger.error(`Notification send failed:`, err);

    // Log failed notification
    await prisma.notification.create({
      data: {
        userId,
        type,
        subject,
        message,
        recipient: recipient || userId,
        status: 'failed',
        failureReason: err instanceof Error ? err.message : 'Unknown error',
      },
    });

    return false;
  }
}

// ==========================================
// Bulk Notification Helpers
// ==========================================

export async function sendBulkNotifications(
  userIds: string[],
  type: NotificationType,
  message: string,
  subject?: string
): Promise<number> {
  let sentCount = 0;

  for (const userId of userIds) {
    const sent = await sendNotification({
      userId,
      type,
      subject,
      message,
    });

    if (sent) sentCount++;
  }

  logger.info(`Bulk notification: ${sentCount}/${userIds.length} sent`);
  return sentCount;
}
