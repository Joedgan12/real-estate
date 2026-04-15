import { AutomationTrigger, AutomationAction, AutomationContext, NotificationPayload } from './types';

// Core automation engine
class AutomationEngine {
  private triggers: Map<string, AutomationTrigger[]> = new Map();
  private actionHandlers: Map<AutomationAction, (ctx: AutomationContext) => Promise<any>> = new Map();

  constructor() {
    this.initializeActionHandlers();
  }

  private initializeActionHandlers() {
    // Register all action handlers
    this.actionHandlers.set('lead_scoring', this.handleLeadScoring.bind(this));
    this.actionHandlers.set('stage_update', this.handleStageUpdate.bind(this));
    this.actionHandlers.set('payment_reminder', this.handlePaymentReminder.bind(this));
    this.actionHandlers.set('job_routing', this.handleJobRouting.bind(this));
    this.actionHandlers.set('commission_recalc', this.handleCommissionRecalc.bind(this));
    this.actionHandlers.set('buyer_match', this.handleBuyerMatch.bind(this));
    this.actionHandlers.set('follow_up_reminder', this.handleFollowUpReminder.bind(this));
    this.actionHandlers.set('compliance_check', this.handleComplianceCheck.bind(this));
    this.actionHandlers.set('compliance_report', this.handleComplianceReport.bind(this));
    this.actionHandlers.set('renewal_prompt', this.handleRenewalPrompt.bind(this));
    this.actionHandlers.set('portfolio_report', this.handlePortfolioReport.bind(this));
    this.actionHandlers.set('review_request', this.handleReviewRequest.bind(this));
    this.actionHandlers.set('payment_release', this.handlePaymentRelease.bind(this));
    this.actionHandlers.set('invoice_generation', this.handleInvoiceGeneration.bind(this));
    this.actionHandlers.set('price_alert', this.handlePriceAlert.bind(this));
    this.actionHandlers.set('recommendation_refresh', this.handleRecommendationRefresh.bind(this));
    this.actionHandlers.set('offer_reminder', this.handleOfferReminder.bind(this));
    this.actionHandlers.set('property_suggestion', this.handlePropertySuggestion.bind(this));
    this.actionHandlers.set('prequalification_check', this.handlePrequalificationCheck.bind(this));
    this.actionHandlers.set('application_update', this.handleApplicationUpdate.bind(this));
    this.actionHandlers.set('esignature_trigger', this.handleESignatureTrigger.bind(this));
    this.actionHandlers.set('status_notification', this.handleStatusNotification.bind(this));
  }

  // Register trigger-to-actions mapping
  registerTrigger(trigger: AutomationTrigger) {
    const key = `${trigger.agentType}:${trigger.event}`;
    if (!this.triggers.has(key)) {
      this.triggers.set(key, []);
    }
    this.triggers.get(key)!.push(trigger);
  }

  // Execute automation based on trigger event
  async executeTrigger(context: AutomationContext) {
    const key = `${context.agentType}:${context.event}`;
    const triggers = this.triggers.get(key) || [];

    const results = await Promise.allSettled(
      triggers.map(trigger =>
        this.executeActions(trigger.actions, context)
      )
    );

    return results;
  }

  private async executeActions(actions: AutomationAction[], context: AutomationContext) {
    const results = [];

    for (const action of actions) {
      const handler = this.actionHandlers.get(action);
      if (!handler) {
        console.warn(`No handler for action: ${action}`);
        continue;
      }

      try {
        const result = await handler(context);
        results.push({ action, status: 'success', result });
      } catch (error) {
        console.error(`Action failed: ${action}`, error);
        results.push({ 
          action, 
          status: 'failed', 
          error: error instanceof Error ? error.message : 'Unknown error' 
        });
      }
    }

    return results;
  }

  // Action handlers
  private async handleLeadScoring(ctx: AutomationContext) {
    // Score lead based on inquiry data
    const { inquiryData, buyerProfiles } = ctx.eventData;
    const scores = buyerProfiles.map((profile: any) => ({
      buyerId: profile.id,
      score: this.calculateLeadScore(inquiryData, profile),
    })).sort((a: any, b: any) => b.score - a.score);

    return { topMatches: scores.slice(0, 3), timestamp: new Date() };
  }

  private async handleStageUpdate(ctx: AutomationContext) {
    const { dealId, newStage } = ctx.eventData;
    // Update deal stage in database
    return {
      dealId,
      previousStage: ctx.eventData.previousStage,
      newStage,
      updatedAt: new Date(),
      notificationsSent: ['agent', 'landlord'],
    };
  }

  private async handlePaymentReminder(ctx: AutomationContext) {
    const { tenantId, dueDate, amount } = ctx.eventData;
    const payload: NotificationPayload = {
      type: 'sms',
      recipientId: tenantId,
      message: `Rent payment of ${amount} is due on ${dueDate}. Please submit payment.`,
    };
    return { notification: payload, scheduled: true };
  }

  private async handleJobRouting(ctx: AutomationContext) {
    const { jobId, location, serviceType } = ctx.eventData;
    // Match job to best available provider
    const provider = await this.findBestProvider(location, serviceType);
    return { jobId, assignedTo: provider?.id, eta: provider?.estimatedTime };
  }

  private async handleCommissionRecalc(ctx: AutomationContext) {
    const { dealId, newPrice, originalTerms } = ctx.eventData;
    const commission = (newPrice * 0.05);
    return {
      dealId,
      previousCommission: ctx.eventData.previousCommission,
      newCommission: commission,
      recalculatedAt: new Date(),
    };
  }

  private async handleBuyerMatch(ctx: AutomationContext) {
    const { buyerProfiles, propertyData } = ctx.eventData;
    const matches = buyerProfiles
      .map((profile: any) => ({
        buyerId: profile.id,
        matchScore: this.calculatePropertyMatch(profile, propertyData),
      }))
      .filter((m: any) => m.matchScore > 0.6)
      .sort((a: any, b: any) => b.matchScore - a.matchScore);

    return { matches: matches.slice(0, 5) };
  }

  private async handleFollowUpReminder(ctx: AutomationContext) {
    const { dealId, agentId, delayDays } = ctx.eventData;
    return {
      dealId,
      agentId,
      reminderScheduledFor: new Date(Date.now() + delayDays * 24 * 60 * 60 * 1000),
      type: 'stalled_deal',
    };
  }

  private async handleComplianceCheck(ctx: AutomationContext) {
    const { tenantDocuments, requiredDocs } = ctx.eventData;
    const missing = requiredDocs.filter((doc: string) => !tenantDocuments.includes(doc));
    return { compliant: missing.length === 0, missingDocuments: missing };
  }

  private async handleComplianceReport(ctx: AutomationContext) {
    const { landlordId, properties } = ctx.eventData;
    // Generate compliance report
    return {
      landlordId,
      reportGeneratedAt: new Date(),
      properties: properties.length,
      complianceStatus: 'needs_review',
    };
  }

  private async handleRenewalPrompt(ctx: AutomationContext) {
    const { leaseId, tenantId, expiryDate } = ctx.eventData;
    const daysUntilExpiry = Math.floor((expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return { leaseId, tenantId, daysUntilExpiry, renewalPromptSent: true };
  }

  private async handlePortfolioReport(ctx: AutomationContext) {
    const { landlordId, properties } = ctx.eventData;
    // Generate portfolio analytics
    return { landlordId, reportType: 'monthly_analytics', generatedAt: new Date() };
  }

  private async handleReviewRequest(ctx: AutomationContext) {
    const { serviceProviderId, jobId, landlordId } = ctx.eventData;
    const payload: NotificationPayload = {
      type: 'in_app',
      recipientId: landlordId,
      message: 'Please rate your service provider experience',
      actionUrl: `/service-provider/${serviceProviderId}/review`,
    };
    return { notification: payload, scheduled: true };
  }

  private async handlePaymentRelease(ctx: AutomationContext) {
    const { serviceProviderId, amount, jobId } = ctx.eventData;
    return {
      serviceProviderId,
      amount,
      jobId,
      paymentStatus: 'queued',
      releaseTime: new Date(),
    };
  }

  private async handleInvoiceGeneration(ctx: AutomationContext) {
    const { jobId, amount, serviceProviderId } = ctx.eventData;
    const invoiceId = `INV-${Date.now()}`;
    return { invoiceId, jobId, amount, generatedAt: new Date() };
  }

  private async handlePriceAlert(ctx: AutomationContext) {
    const { propertyId, buyerId, percentageChange } = ctx.eventData;
    const message = `Price dropped ${percentageChange}% on a property you saved!`;
    const payload: NotificationPayload = {
      type: 'push',
      recipientId: buyerId,
      message,
      actionUrl: `/properties/${propertyId}`,
    };
    return { notification: payload, scheduled: true };
  }

  private async handleRecommendationRefresh(ctx: AutomationContext) {
    const { buyerId, preferences } = ctx.eventData;
    // Rerun matching algorithm
    return { buyerId, recommendationsUpdated: true, count: 5 };
  }

  private async handleOfferReminder(ctx: AutomationContext) {
    const { offerId, buyerId, expiryTime } = ctx.eventData;
    return {
      offerId,
      buyerId,
      reminderSentAt: new Date(),
      hoursUntilExpiry: 24,
    };
  }

  private async handlePropertySuggestion(ctx: AutomationContext) {
    const { buyerId, rejectionReason } = ctx.eventData;
    // Suggest comparable alternatives
    return { buyerId, suggestionsCount: 3 };
  }

  private async handlePrequalificationCheck(ctx: AutomationContext) {
    const { buyerId, profile } = ctx.eventData;
    return {
      buyerId,
      prequalified: true,
      suggestedProducts: ['mortgage', 'home_insurance'],
    };
  }

  private async handleApplicationUpdate(ctx: AutomationContext) {
    const { applicationId, newStatus, renterId } = ctx.eventData;
    const payload: NotificationPayload = {
      type: 'sms',
      recipientId: renterId,
      message: `Your application status: ${newStatus}`,
      actionUrl: `/rental-application/${applicationId}`,
    };
    return { notification: payload, status: newStatus };
  }

  private async handleESignatureTrigger(ctx: AutomationContext) {
    const { leaseId, renterId, documentUrl } = ctx.eventData;
    return {
      leaseId,
      renterId,
      eSignatureRequested: true,
      signatureProvider: 'docusign',
    };
  }

  private async handleStatusNotification(ctx: AutomationContext) {
    const { statusUpdate, recipientId, notificationType } = ctx.eventData;
    const payload: NotificationPayload = {
      type: notificationType || 'in_app',
      recipientId,
      message: statusUpdate,
    };
    return { notification: payload, delivered: true };
  }

  // Helper methods
  private calculateLeadScore(inquiry: any, buyerProfile: any): number {
    let score = 0;
    if (inquiry.price >= buyerProfile.minPrice && inquiry.price <= buyerProfile.maxPrice) score += 25;
    if (inquiry.location === buyerProfile.preferredArea) score += 25;
    if (inquiry.beds === buyerProfile.preferredBeds) score += 20;
    if (inquiry.baths === buyerProfile.preferredBaths) score += 15;
    if (buyerProfile.creditScore > 750) score += 15;
    return Math.min(score, 100);
  }

  private calculatePropertyMatch(profile: any, property: any): number {
    let score = 0.5;
    if (property.price >= profile.minPrice && property.price <= profile.maxPrice) score += 0.2;
    if (property.beds === profile.preferredBeds) score += 0.1;
    if (property.distance <= profile.maxDistance) score += 0.1;
    if (property.areaScore >= profile.minAreaScore) score += 0.1;
    return Math.min(score, 1.0);
  }

  private async findBestProvider(location: string, serviceType: string) {
    // Mock provider matching - would query database in production
    return {
      id: `provider_${serviceType}_${location}`,
      rating: 4.8,
      estimatedTime: '2 hours',
    };
  }
}

// Export singleton instance
export const automationEngine = new AutomationEngine();
