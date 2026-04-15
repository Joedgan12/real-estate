import { logger } from '@/lib/logging';
import { automationQueue, notificationQueue } from '@/lib/queue';
import { prisma } from '@/lib/db';
import {
  runLeadScoringAutomation,
  runBuyerMatchingAutomation,
  runCommissionCalculationAutomation,
  runLeaseRenewalAutomation,
  runMaintenanceMatchingAutomation,
} from '@/lib/automation-engine';
import { sendNotification } from '@/lib/notifications';

/**
 * Setup queue processors for all automation and notification job types
 * This file is called on application startup to register all queue listeners
 */

export async function setupQueueProcessors() {
  logger.info('Initializing queue processors...');

  // ==========================================
  // AUTOMATION QUEUE PROCESSORS
  // ==========================================

  /**
   * Lead Scoring Automation
   * Runs daily to score all open leads and identify hot prospects
   */
  automationQueue.process('lead-scoring', async (job) => {
    logger.info('Processing lead-scoring job', { jobId: job.id });
    try {
      const agentId = job.data.agentId as string;
      const result = await runLeadScoringAutomation(agentId);

      await prisma.automationExecution.create({
        data: {
          triggerId: `job-${job.id}`,
          triggerEvent: 'lead_scoring_queued',
          role: 'agent',
          agentId,
          action: 'lead_scoring_batch',
          status: 'completed',
          result: JSON.stringify(result),
        },
      });

      return { success: true, leadsProcessed: result.leadsProcessed };
    } catch (error) {
      logger.error('Failed to process lead-scoring job:', error);
      throw error;
    }
  });

  /**
   * Buyer Matching Automation
   * Distributes leads to qualified buyers based on preferences
   */
  automationQueue.process('buyer-matching', async (job) => {
    logger.info('Processing buyer-matching job', { jobId: job.id });
    try {
      const leadId = job.data.leadId as string;
      const result = await runBuyerMatchingAutomation(leadId);

      return { success: true, buyersMatched: result.matchedBuyers };
    } catch (error) {
      logger.error('Failed to process buyer-matching job:', error);
      throw error;
    }
  });

  /**
   * Commission Recalculation Automation
   * Triggered when deal prices change or commissions need adjustment
   */
  automationQueue.process('commission-recalc', async (job) => {
    logger.info('Processing commission-recalc job', { jobId: job.id });
    try {
      const agentId = job.data.agentId as string;
      const commissionId = job.data.commissionId as string;
      const result = await runCommissionCalculationAutomation(agentId, commissionId);

      return { success: true, newAmount: result.newAmount };
    } catch (error) {
      logger.error('Failed to process commission-recalc job:', error);
      throw error;
    }
  });

  /**
   * Lease Renewal Automation
   * Sends renewal reminders and manages lease expiry workflows
   */
  automationQueue.process('lease-renewal', async (job) => {
    logger.info('Processing lease-renewal job', { jobId: job.id });
    try {
      const leaseId = job.data.leaseId as string;
      const result = await runLeaseRenewalAutomation(leaseId);

      return { success: true, leasesRenewed: result.renewalsTriggered };
    } catch (error) {
      logger.error('Failed to process lease-renewal job:', error);
      throw error;
    }
  });

  /**
   * Maintenance Job Matching Automation
   * Finds available service providers matching job requirements
   */
  automationQueue.process('maintenance-matching', async (job) => {
    logger.info('Processing maintenance-matching job', { jobId: job.id });
    try {
      const maintenanceJobId = job.data.jobId as string;
      const result = await runMaintenanceMatchingAutomation(maintenanceJobId);

      return { success: true, providersMatched: result.availableProviders.length };
    } catch (error) {
      logger.error('Failed to process maintenance-matching job:', error);
      throw error;
    }
  });

  // ==========================================
  // NOTIFICATION QUEUE PROCESSORS
  // ==========================================

  /**
   * Email Notification Processor
   * Sends emails via SendGrid
   */
  notificationQueue.process('send-email', async (job) => {
    logger.info('Processing email notification', { jobId: job.id });
    try {
      const { recipientId, recipientEmail, subject, templateId, templateData } = job.data;

      const result = await sendNotification({
        channel: 'email',
        recipient: recipientId,
        email: recipientEmail,
        templateId,
        data: templateData,
      });

      await prisma.notification.create({
        data: {
          recipientId,
          channel: 'email',
          status: 'sent',
          metadata: JSON.stringify({ jobId: job.id, result }),
        },
      });

      return { success: true, messageId: result.messageId };
    } catch (error) {
      logger.error('Failed to send email notification:', error);
      throw error;
    }
  });

  /**
   * SMS Notification Processor
   * Sends SMS via Twilio
   */
  notificationQueue.process('send-sms', async (job) => {
    logger.info('Processing SMS notification', { jobId: job.id });
    try {
      const { recipientId, phoneNumber, message } = job.data;

      const result = await sendNotification({
        channel: 'sms',
        recipient: recipientId,
        phone: phoneNumber,
        message,
      });

      await prisma.notification.create({
        data: {
          recipientId,
          channel: 'sms',
          status: 'sent',
          metadata: JSON.stringify({ jobId: job.id, result }),
        },
      });

      return { success: true, messageId: result.messageId };
    } catch (error) {
      logger.error('Failed to send SMS notification:', error);
      throw error;
    }
  });

  /**
   * Push Notification Processor
   * Sends push notifications via Firebase
   */
  notificationQueue.process('send-push', async (job) => {
    logger.info('Processing push notification', { jobId: job.id });
    try {
      const { recipientId, deviceToken, title, body, data } = job.data;

      const result = await sendNotification({
        channel: 'push',
        recipient: recipientId,
        deviceToken,
        title,
        body,
        data,
      });

      await prisma.notification.create({
        data: {
          recipientId,
          channel: 'push',
          status: 'sent',
          metadata: JSON.stringify({ jobId: job.id, result }),
        },
      });

      return { success: true, messageId: result.messageId };
    } catch (error) {
      logger.error('Failed to send push notification:', error);
      throw error;
    }
  });

  /**
   * In-App Notification Processor
   * Creates in-app notification records for users
   */
  notificationQueue.process('send-inapp', async (job) => {
    logger.info('Processing in-app notification', { jobId: job.id });
    try {
      const { recipientId, title, message, actionUrl } = job.data;

      const notification = await prisma.notification.create({
        data: {
          recipientId,
          channel: 'in-app',
          status: 'pending',
          metadata: JSON.stringify({ title, message, actionUrl, jobId: job.id }),
        },
      });

      return { success: true, notificationId: notification.id };
    } catch (error) {
      logger.error('Failed to create in-app notification:', error);
      throw error;
    }
  });

  // ==========================================
  // QUEUE EVENT HANDLERS
  // ==========================================

  /**
   * Automation Queue - Global Event Handlers
   */
  automationQueue.on('completed', (job) => {
    logger.info('Automation job completed', { jobId: job.id, jobName: job.name });
  });

  automationQueue.on('failed', (job, err) => {
    logger.error('Automation job failed', { jobId: job?.id, jobName: job?.name, error: err.message });
  });

  automationQueue.on('stalled', (job) => {
    logger.warn('Automation job stalled', { jobId: job?.id, jobName: job?.name });
  });

  /**
   * Notification Queue - Global Event Handlers
   */
  notificationQueue.on('completed', (job) => {
    logger.info('Notification job completed', { jobId: job.id, jobName: job.name });
  });

  notificationQueue.on('failed', (job, err) => {
    logger.error('Notification job failed', { jobId: job?.id, jobName: job?.name, error: err.message });
  });

  notificationQueue.on('stalled', (job) => {
    logger.warn('Notification job stalled', { jobId: job?.id, jobName: job?.name });
  });

  logger.info('✅ Queue processors initialized successfully');
}

/**
 * Graceful shutdown handler for queue processing
 * Waits for in-flight jobs to complete before shutting down
 */
export async function shutdownQueueProcessors() {
  logger.info('Shutting down queue processors...');
  try {
    await automationQueue.close();
    await notificationQueue.close();
    logger.info('✅ Queue processors shut down successfully');
  } catch (error) {
    logger.error('Error during queue processor shutdown:', error);
  }
}
