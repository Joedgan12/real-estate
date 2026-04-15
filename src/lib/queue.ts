import Queue from 'bull';
import Redis from 'redis';
import { logger } from './logging';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

// Job queue types
export type AutomationJobType =
  | 'lead_scoring'
  | 'buyer_matching'
  | 'commission_recalc'
  | 'rent_reminder'
  | 'lease_renewal_reminder'
  | 'maintenance_routing'
  | 'compliance_check'
  | 'portfolio_report'
  | 'payment_reminder'
  | 'offer_expiry_reminder'
  | 'service_provider_matching'
  | 'offer_rejection_alternatives';

export interface AutomationJobPayload {
  entityId: string;
  entityType: string;
  data?: Record<string, unknown>;
  [key: string]: unknown;
}

// Redis client for health checks
export const redisClient = Redis.createClient({
  url: REDIS_URL,
  password: process.env.REDIS_PASSWORD,
});

redisClient.on('error', (err) => logger.error('Redis error:', err));
redisClient.on('connect', () => logger.info('Redis connected'));

// Create automation job queue
export const automationQueue = new Queue<AutomationJobPayload>('automation', {
  redis: { url: REDIS_URL, password: process.env.REDIS_PASSWORD },
});

// Create notification job queue
export const notificationQueue = new Queue('notifications', {
  redis: { url: REDIS_URL, password: process.env.REDIS_PASSWORD },
});

// Create report generation queue
export const reportQueue = new Queue('reports', {
  redis: { url: REDIS_URL, password: process.env.REDIS_PASSWORD },
});

// Queue event listeners
automationQueue.on('completed', (job) => {
  logger.info(`Automation job ${job.id} completed`, { jobData: job.data });
});

automationQueue.on('failed', (job, err) => {
  logger.error(`Automation job ${job.id} failed: ${err.message}`, { jobData: job.data });
});

notificationQueue.on('completed', (job) => {
  logger.debug(`Notification job ${job.id} completed`);
});

notificationQueue.on('failed', (job, err) => {
  logger.error(`Notification job ${job.id} failed: ${err.message}`);
});

// Check queue connectivity
export async function checkQueueConnection(): Promise<boolean> {
  try {
    await redisClient.ping();
    logger.info('✓ Queue (Redis) connection successful');
    return true;
  } catch (err) {
    logger.error('✗ Queue (Redis) connection failed:', err);
    return false;
  }
}

// Graceful shutdown
export async function closeQueues(): Promise<void> {
  await automationQueue.close();
  await notificationQueue.close();
  await reportQueue.close();
  redisClient.disconnect();
}

// Job registration helpers
export async function scheduleAutomationJob(
  jobType: AutomationJobType,
  payload: AutomationJobPayload,
  delay?: number
): Promise<void> {
  const jobOptions: Record<string, unknown> = {
    attempts: 3,
    backoff: { type: 'exponential', delay: 2000 },
    removeOnComplete: true,
  };

  if (delay) {
    jobOptions.delay = delay;
  }

  await automationQueue.add(jobType, payload, jobOptions as any);
  logger.info(`Scheduled automation job: ${jobType}`, { payload });
}

export async function scheduleNotificationJob(
  notificationType: string,
  recipientId: string,
  message: string
): Promise<void> {
  await notificationQueue.add(
    notificationType,
    { recipientId, message },
    {
      attempts: 2,
      backoff: { type: 'exponential', delay: 1000 },
      removeOnComplete: true,
    }
  );
}

export async function scheduleReportJob(
  reportType: string,
  userId: string,
  params?: Record<string, unknown>
): Promise<void> {
  await reportQueue.add(
    reportType,
    { userId, params },
    {
      attempts: 2,
      removeOnComplete: true,
    }
  );
}
