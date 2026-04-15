import { prisma } from './db';
import { scheduleAutomationJob } from './queue';
import { sendNotification } from './notifications';
import {
  calculateLeadScore,
  classifyLead,
  generateBuyerMatches,
  findStalledDeals,
  buildLeaseRenewalSchedule,
  detectComplianceGaps,
  matchServiceProvider,
  createInvoiceId,
  calculateCommissionFromSale,
  getOfferExpiryReminder,
} from './agent-automation';
import { logger } from './logging';

const createChildLogger = (context: string) => logger.child({ context });

// ==========================================
// Agent Automations
// ==========================================

export async function runAgentLeadScoring(agentId: string, inquiryData: Record<string, unknown>) {
  const log = createChildLogger('agent.lead_scoring');

  try {
    const score = calculateLeadScore(inquiryData);
    const classification = classifyLead(score);

    await prisma.automationExecution.create({
      data: {
        triggerId: `inquiry_${Date.now()}`,
        triggerEvent: 'new_inquiry',
        role: 'agent',
        agentId,
        action: 'lead_scoring',
        status: 'completed',
        result: JSON.stringify({ score, classification }),
      },
    });

    log.info('Lead scored', { score, classification });

    return { score, classification };
  } catch (err) {
    log.error('Lead scoring failed:', err);
    throw err;
  }
}

export async function runAgentBuyerMatching(agentId: string, listingId: string) {
  const log = createChildLogger('agent.buyer_matching');

  try {
    const listing = await prisma.listing.findUnique({ where: { id: listingId } });
    if (!listing) throw new Error('Listing not found');

    const buyers = await prisma.buyer.findMany({ take: 10 });
    const buyerProfiles = buyers.map((b) => ({
      id: b.id,
      name: 'Buyer',
      budget: b.budget,
      preferredArea: b.preferredAreas[0] || 'Any',
      intentScore: b.intentScore,
    }));

    const matches = generateBuyerMatches(
      {
        id: listing.id,
        property: listing.title,
        price: listing.price,
        area: listing.area,
      },
      buyerProfiles,
      3
    );

    await prisma.automationExecution.create({
      data: {
        triggerId: listingId,
        triggerEvent: 'new_listing_or_price_change',
        role: 'agent',
        agentId,
        action: 'buyer_matching',
        status: 'completed',
        result: JSON.stringify({ matchCount: matches.length, matches }),
      },
    });

    log.info('Buyer matches generated', { count: matches.length });

    // Send notifications to top matches
    for (const match of matches.slice(0, 3)) {
      await sendNotification({
        userId: match.id,
        type: 'in_app',
        subject: 'New Property Match',
        message: `Found a property matching your preferences: ${listing.title}`,
      });
    }

    return matches;
  } catch (err) {
    log.error('Buyer matching failed:', err);
    throw err;
  }
}

export async function runAgentCommissionRecalculation(agentId: string, commissionId: string) {
  const log = createChildLogger('agent.commission_recalc');

  try {
    const commission = await prisma.commission.findUnique({ where: { id: commissionId } });
    if (!commission) throw new Error('Commission not found');

    const newAmount = calculateCommissionFromSale(commission.salePrice, commission.rate);

    await prisma.commission.update({
      where: { id: commissionId },
      data: { amount: newAmount },
    });

    await prisma.automationExecution.create({
      data: {
        triggerId: commissionId,
        triggerEvent: 'commission_recalc',
        role: 'agent',
        agentId,
        action: 'commission_recalculation',
        status: 'completed',
        result: JSON.stringify({ previousAmount: commission.amount, newAmount }),
      },
    });

    log.info('Commission recalculated', { newAmount });

    return { newAmount };
  } catch (err) {
    log.error('Commission recalculation failed:', err);
    throw err;
  }
}

export async function runAgentStalledDealDetection(agentId: string) {
  const log = createChildLogger('agent.stalled_deal_detection');

  try {
    const deals = await prisma.deal.findMany({
      where: { agentId },
      select: { id: true, stage: true, updatedAt: true },
    });

    const now = Date.now();
    const stalledDeals = deals
      .map((d) => ({
        ...d,
        daysInStage: Math.floor((now - d.updatedAt.getTime()) / (1000 * 60 * 60 * 24)),
      }))
      .filter((d) => d.daysInStage > 7);

    await prisma.automationExecution.create({
      data: {
        triggerId: agentId,
        triggerEvent: 'daily_check',
        role: 'agent',
        agentId,
        action: 'stalled_deal_detection',
        status: 'completed',
        result: JSON.stringify({ stalledCount: stalledDeals.length }),
      },
    });

    log.info('Stalled deals detected', { count: stalledDeals.length });

    // Schedule reminders for stalled deals
    for (const deal of stalledDeals) {
      await scheduleAutomationJob('lead_scoring', { entityId: deal.id, daysStalled: deal.daysInStage });
    }

    return stalledDeals;
  } catch (err) {
    log.error('Stalled deal detection failed:', err);
    throw err;
  }
}

// ==========================================
// Landlord Automations
// ==========================================

export async function runLandlordRentReminder(landlordId: string) {
  const log = createChildLogger('landlord.rent_reminder');

  try {
    const dueLeases = await prisma.lease.findMany({
      where: { landlordId, status: 'active' },
      include: { renter: { include: { user: true } } },
    });

    let notifyCount = 0;

    for (const lease of dueLeases) {
      const dueDate = new Date(lease.endDate);
      const daysUntilDue = Math.floor((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

      if (daysUntilDue === 5) {
        // Remind 5 days before
        await sendNotification({
          userId: lease.renter.id,
          type: 'sms',
          message: `Your rent of KES ${lease.monthlyRent} is due in 5 days`,
          recipient: lease.renter.user.phone || undefined,
        });
        notifyCount++;
      }
    }

    await prisma.automationExecution.create({
      data: {
        triggerId: landlordId,
        triggerEvent: 'rent_reminder_check',
        role: 'landlord',
        landlordId,
        action: 'rent_reminders_sent',
        status: 'completed',
        result: JSON.stringify({ notified: notifyCount }),
      },
    });

    log.info('Rent reminders sent', { count: notifyCount });

    return { notified: notifyCount };
  } catch (err) {
    log.error('Rent reminder failed:', err);
    throw err;
  }
}

export async function runLandlordLeaseRenewalReminder(landlordId: string) {
  const log = createChildLogger('landlord.lease_renewal');

  try {
    const leases = await prisma.lease.findMany({
      where: { landlordId },
      include: { renter: { include: { user: true } } },
    });

    for (const lease of leases) {
      const renewalDates = buildLeaseRenewalSchedule(lease.endDate.toISOString());

      for (const renewal of renewalDates) {
        await scheduleAutomationJob('lease_renewal_reminder', {
          entityId: lease.id,
          entityType: 'lease',
          sendDate: renewal.sendOn,
          daysBeforeExpiry: renewal.daysBeforeExpiry,
        });
      }
    }

    await prisma.automationExecution.create({
      data: {
        triggerId: landlordId,
        triggerEvent: 'lease_renewal_setup',
        role: 'landlord',
        landlordId,
        action: 'renewal_schedules_created',
        status: 'completed',
        result: JSON.stringify({ leaseCount: leases.length }),
      },
    });

    log.info('Lease renewal schedules created', { count: leases.length });

    return { scheduled: leases.length };
  } catch (err) {
    log.error('Lease renewal setup failed:', err);
    throw err;
  }
}

export async function runLandlordComplianceCheck(landlordId: string) {
  const log = createChildLogger('landlord.compliance_check');

  try {
    const properties = await prisma.property.findMany({
      where: { landlordId },
    });

    const gaps: Record<string, string[]> = {};

    for (const property of properties) {
      const requiredDocs = ['leaseAgreement', 'taxCertificate', 'insuranceCertificate'];
      gaps[property.id] = detectComplianceGaps(Object.fromEntries(requiredDocs.map((d) => [d, null])));
    }

    await prisma.automationExecution.create({
      data: {
        triggerId: landlordId,
        triggerEvent: 'compliance_check',
        role: 'landlord',
        landlordId,
        action: 'compliance_gaps_detected',
        status: 'completed',
        result: JSON.stringify({ propertiesWithGaps: Object.keys(gaps).length }),
      },
    });

    log.info('Compliance check completed', { properties: Object.keys(gaps).length });

    return gaps;
  } catch (err) {
    log.error('Compliance check failed:', err);
    throw err;
  }
}

// ==========================================
// Service Provider Automations
// ==========================================

export async function runServiceProviderJobMatching(jobId: string) {
  const log = createChildLogger('service_provider.job_matching');

  try {
    const job = await prisma.maintenanceJob.findUnique({ where: { id: jobId } });
    if (!job) throw new Error('Job not found');

    const providers = await prisma.serviceProvider.findMany({
      where: { isAvailable: true },
    });

    const providerProfiles = providers.map((p) => ({
      id: p.id,
      name: p.serviceType,
      serviceType: p.serviceType,
      area: p.serviceArea,
      rating: p.rating,
      isAvailable: p.isAvailable,
    }));

    const matches = matchServiceProvider(
      {
        id: job.id,
        issueType: job.issueType,
        area: 'Nairobi', // Would come from job
        priority: job.priority as any,
      },
      providerProfiles
    );

    await prisma.automationExecution.create({
      data: {
        triggerId: jobId,
        triggerEvent: 'maintenance_job_created',
        role: 'service_provider',
        action: 'provider_matching',
        status: 'completed',
        result: JSON.stringify({ matchedCount: matches.length }),
      },
    });

    log.info('Providers matched for job', { count: matches.length });

    return matches;
  } catch (err) {
    log.error('Service provider matching failed:', err);
    throw err;
  }
}

// ==========================================
// Buyer Automations
// ==========================================

export async function runBuyerOfferExpiryReminder(offerId: string) {
  const log = createChildLogger('buyer.offer_expiry');

  try {
    const offer = await prisma.offer.findUnique({
      where: { id: offerId },
      include: { buyer: { include: { user: true } } },
    });

    if (!offer) throw new Error('Offer not found');

    const reminder = getOfferExpiryReminder(offer.expiresAt.toISOString());

    if (reminder.shouldNotify) {
      await sendNotification({
        userId: offer.buyer.id,
        type: 'in_app',
        subject: 'Offer Expiring Soon',
        message: reminder.message,
      });
    }

    await prisma.automationExecution.create({
      data: {
        triggerId: offerId,
        triggerEvent: 'offer_expiry_check',
        role: 'buyer',
        buyerId: offer.buyerId,
        action: 'expiry_reminder',
        status: 'completed',
        result: JSON.stringify({ notified: reminder.shouldNotify }),
      },
    });

    log.info('Offer expiry reminder', { notified: reminder.shouldNotify });

    return { notified: reminder.shouldNotify };
  } catch (err) {
    log.error('Offer expiry check failed:', err);
    throw err;
  }
}

// ==========================================
// Renter Automations
// ==========================================

export async function runRenterPaymentReminder(renterId: string) {
  const log = createChildLogger('renter.payment_reminder');

  try {
    const upcomingPayments = await prisma.rentPayment.findMany({
      where: { renterId, status: 'pending' },
      include: { renter: { include: { user: true } } },
    });

    let notifyCount = 0;

    for (const payment of upcomingPayments) {
      const daysUntilDue = Math.floor((payment.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

      if (daysUntilDue === 5 || daysUntilDue === 1) {
        await sendNotification({
          userId: renterId,
          type: 'sms',
          subject: 'Rent Payment Due',
          message: `Your rent payment of KES ${payment.amount} is due in ${daysUntilDue} day(s)`,
          recipient: payment.renter.user.phone || undefined,
        });
        notifyCount++;
      }
    }

    await prisma.automationExecution.create({
      data: {
        triggerId: renterId,
        triggerEvent: 'payment_reminder_check',
        role: 'renter',
        renterId,
        action: 'payment_reminders_sent',
        status: 'completed',
        result: JSON.stringify({ notified: notifyCount }),
      },
    });

    log.info('Payment reminders sent', { count: notifyCount });

    return { notified: notifyCount };
  } catch (err) {
    log.error('Payment reminder failed:', err);
    throw err;
  }
}

// ==========================================
// Automation Registry
// ==========================================

export const automationRegistry = {
  'agent.lead_scoring': runAgentLeadScoring,
  'agent.buyer_matching': runAgentBuyerMatching,
  'agent.commission_recalc': runAgentCommissionRecalculation,
  'agent.stalled_deals': runAgentStalledDealDetection,
  'landlord.rent_reminder': runLandlordRentReminder,
  'landlord.lease_renewal': runLandlordLeaseRenewalReminder,
  'landlord.compliance': runLandlordComplianceCheck,
  'service_provider.matching': runServiceProviderJobMatching,
  'buyer.offer_expiry': runBuyerOfferExpiryReminder,
  'renter.payment_reminder': runRenterPaymentReminder,
};
