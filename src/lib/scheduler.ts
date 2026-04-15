import { automationQueue, notificationQueue } from './queue';
import * as automationEngine from './automation-engine';
import { logger } from './logging';

const log = logger.child({ context: 'scheduler' });

// ==========================================
// Job Processors
// ==========================================

export async function setupAutomationProcessors() {
  // Lead scoring jobs
  automationQueue.process('lead_scoring', async (job) => {
    log.info('Processing lead scoring job', { jobId: job.id });
    // Processor logic would go here
    return { success: true };
  });

  // Buyer matching jobs
  automationQueue.process('buyer_matching', async (job) => {
    log.info('Processing buyer matching job', { jobId: job.id });
    const { agentId, listingId } = job.data;
    if (agentId && listingId) {
      return automationEngine.runAgentBuyerMatching(agentId, listingId);
    }
    return { success: true };
  });

  // Commission recalc jobs
  automationQueue.process('commission_recalc', async (job) => {
    log.info('Processing commission recalc job', { jobId: job.id });
    const { agentId, commissionId } = job.data;
    if (agentId && commissionId) {
      return automationEngine.runAgentCommissionRecalculation(agentId, commissionId);
    }
    return { success: true };
  });

  // Rent reminder jobs
  automationQueue.process('rent_reminder', async (job) => {
    log.info('Processing rent reminder job', { jobId: job.id });
    const { landlordId } = job.data;
    if (landlordId) {
      return automationEngine.runLandlordRentReminder(landlordId);
    }
    return { success: true };
  });

  // Lease renewal jobs
  automationQueue.process('lease_renewal_reminder', async (job) => {
    log.info('Processing lease renewal job', { jobId: job.id });
    const { landlordId } = job.data;
    if (landlordId) {
      return automationEngine.runLandlordLeaseRenewalReminder(landlordId);
    }
    return { success: true };
  });

  // Service provider matching jobs
  automationQueue.process('service_provider_matching', async (job) => {
    log.info('Processing service provider matching job', { jobId: job.id });
    const { jobId } = job.data;
    if (jobId) {
      return automationEngine.runServiceProviderJobMatching(jobId);
    }
    return { success: true };
  });

  // Offer expiry jobs
  automationQueue.process('offer_expiry_reminder', async (job) => {
    log.info('Processing offer expiry job', { jobId: job.id });
    const { offerId } = job.data;
    if (offerId) {
      return automationEngine.runBuyerOfferExpiryReminder(offerId);
    }
    return { success: true };
  });

  // Payment reminder jobs
  automationQueue.process('payment_reminder', async (job) => {
    log.info('Processing payment reminder job', { jobId: job.id });
    const { renterId } = job.data;
    if (renterId) {
      return automationEngine.runRenterPaymentReminder(renterId);
    }
    return { success: true };
  });

  log.info('Automation processors registered');
}

export async function setupNotificationProcessors() {
  notificationQueue.process(async (job) => {
    log.info('Processing notification job', { jobId: job.id, type: job.name });
    // Notification processor logic would go here
    return { success: true };
  });

  log.info('Notification processors registered');
}

// ==========================================
// Recurring Schedulers
// ==========================================

export function startRecurringSchedules() {
  log.info('Starting recurring automation schedules');

  // Daily rent reminders (runs at 2 AM)
  const rentReminderCron = '0 2 * * *';
  automationQueue.add(
    'rent_reminder_daily',
    { type: 'daily_check' },
    {
      repeat: { cron: rentReminderCron },
      removeOnComplete: false,
    }
  );

  // Commission recalc checks (runs every 6 hours)
  automationQueue.add(
    'commission_recalc_batch',
    { type: 'batch_check' },
    {
      repeat: { cron: '0 */6 * * *' },
      removeOnComplete: false,
    }
  );

  // Monthly portfolio reports (runs on 1st at 9 AM)
  automationQueue.add(
    'portfolio_reports',
    { type: 'monthly' },
    {
      repeat: { cron: '0 9 1 * *' },
      removeOnComplete: false,
    }
  );

  // Compliance checks (runs weekly on Monday at 8 AM)
  automationQueue.add(
    'compliance_check',
    { type: 'weekly' },
    {
      repeat: { cron: '0 8 * * 1' },
      removeOnComplete: false,
    }
  );

  // Stalled deal detection (runs daily at 3 PM)
  automationQueue.add(
    'stalled_deals_check',
    { type: 'daily' },
    {
      repeat: { cron: '0 15 * * *' },
      removeOnComplete: false,
    }
  );

  log.info('Recurring schedules configured');
}

export async function startScheduler() {
  log.info('Starting automation scheduler');

  try {
    await setupAutomationProcessors();
    await setupNotificationProcessors();
    startRecurringSchedules();

    log.info('Automation scheduler started successfully');
  } catch (err) {
    log.error('Failed to start scheduler:', err);
    throw err;
  }
}
