import { automationEngine } from '@/lib/automations/engine';
import { allAutomations } from '@/lib/automations/triggers';
import { AutomationContext, NotificationPayload } from '@/lib/automations/types';

/**
 * Automation Service - Coordinates automation execution across all agent types
 * Provides unified interface for triggering automations and handling results
 */

class AutomationService {
  private initialized = false;

  async initialize() {
    if (this.initialized) return;
    
    // Register all automations with the engine
    allAutomations.forEach(automation => {
      automationEngine.registerTrigger(automation);
    });

    this.initialized = true;
  }

  /**
   * Trigger automation workflow based on event
   */
  async triggerAutomation(context: AutomationContext) {
    if (!this.initialized) {
      await this.initialize();
    }

    try {
      const results = await automationEngine.executeTrigger(context);
      
      // Log automation execution
      console.log(`[Automation] Triggered: ${context.agentType} - ${context.event}`, {
        triggerId: context.triggerId,
        timestamp: context.timestamp,
        results: results,
      });

      return {
        success: true,
        execution: {
          triggerId: context.triggerId,
          event: context.event,
          agentType: context.agentType,
          executedAt: new Date(),
          results,
        },
      };
    } catch (error) {
      console.error('[Automation] Execution failed:', error);
      throw error;
    }
  }

  /**
   * Real Estate Agent - Trigger new inquiry automation
   */
  async realEstateAgent_newInquiry(
    agentId: string,
    inquiryData: {
      price: number;
      location: string;
      beds: number;
      baths: number;
      propertyType: string;
    },
    buyerProfiles: any[]
  ) {
    const context: AutomationContext = {
      triggerId: `inquiry_${Date.now()}`,
      userId: agentId,
      agentType: 'agent',
      event: 'new_inquiry',
      eventData: { inquiryData, buyerProfiles },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Real Estate Agent - Trigger offer submission
   */
  async realEstateAgent_offerSubmitted(
    agentId: string,
    dealId: string,
    currentStage: string
  ) {
    const context: AutomationContext = {
      triggerId: `offer_${Date.now()}`,
      userId: agentId,
      agentType: 'agent',
      event: 'offer_submitted',
      eventData: { dealId, previousStage: currentStage },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Landlord - Trigger rent reminder
   */
  async landlord_rentDueSoon(
    landlordId: string,
    tenantId: string,
    amount: number,
    dueDate: Date
  ) {
    const context: AutomationContext = {
      triggerId: `rent_reminder_${Date.now()}`,
      userId: landlordId,
      agentType: 'landlord',
      event: 'rent_due_soon',
      eventData: { tenantId, dueDate, amount },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Landlord - Trigger maintenance routing
   */
  async landlord_maintenanceSubmitted(
    landlordId: string,
    jobId: string,
    location: string,
    serviceType: string
  ) {
    const context: AutomationContext = {
      triggerId: `maintenance_${Date.now()}`,
      userId: landlordId,
      agentType: 'landlord',
      event: 'maintenance_submitted',
      eventData: { jobId, location, serviceType },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Service Provider - Trigger job completed workflow
   */
  async serviceProvider_jobCompleted(
    providerId: string,
    jobId: string,
    amount: number,
    landlordId: string
  ) {
    const context: AutomationContext = {
      triggerId: `job_complete_${Date.now()}`,
      userId: providerId,
      agentType: 'service_provider',
      event: 'job_completed',
      eventData: { jobId, amount, serviceProviderId: providerId, landlordId },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Buyer - Trigger property price drop alert
   */
  async buyer_priceDropped(
    buyerId: string,
    propertyId: string,
    previousPrice: number,
    newPrice: number
  ) {
    const percentageChange = ((previousPrice - newPrice) / previousPrice * 100).toFixed(1);
    
    const context: AutomationContext = {
      triggerId: `price_alert_${Date.now()}`,
      userId: buyerId,
      agentType: 'buyer',
      event: 'property_price_dropped',
      eventData: { propertyId, percentageChange, buyerId },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Buyer - Trigger offer expiry reminder
   */
  async buyer_offerExpiring(
    buyerId: string,
    offerId: string,
    expiryTime: Date
  ) {
    const context: AutomationContext = {
      triggerId: `offer_expiry_${Date.now()}`,
      userId: buyerId,
      agentType: 'buyer',
      event: 'offer_expiring',
      eventData: { offerId, buyerId, expiryTime },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Renter - Trigger payment reminder
   */
  async renter_paymentDueSoon(
    renterId: string,
    propertyId: string,
    amount: number,
    dueDate: Date
  ) {
    const context: AutomationContext = {
      triggerId: `renter_payment_${Date.now()}`,
      userId: renterId,
      agentType: 'renter',
      event: 'payment_due_soon',
      eventData: { renterId, propertyId, amount, dueDate },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Renter - Trigger application status update
   */
  async renter_applicationStatusChanged(
    renterId: string,
    applicationId: string,
    newStatus: 'pending' | 'approved' | 'declined'
  ) {
    const context: AutomationContext = {
      triggerId: `app_status_${Date.now()}`,
      userId: renterId,
      agentType: 'renter',
      event: 'application_status_changed',
      eventData: { applicationId, newStatus, renterId },
      timestamp: new Date(),
    };

    return this.triggerAutomation(context);
  }

  /**
   * Send notification via multiple channels
   */
  async sendNotification(payload: NotificationPayload) {
    // In production, this would integrate with notification providers
    // (Twilio for SMS, SendGrid for email, Firebase for push, etc.)
    console.log(`[Notification] ${payload.type.toUpperCase()} to ${payload.recipientId}:`, payload.message);

    return {
      notificationId: `notif_${Date.now()}`,
      type: payload.type,
      recipientId: payload.recipientId,
      status: 'sent',
      sentAt: new Date(),
    };
  }

  /**
   * Get automation status/logs
   */
  async getAutomationStatus(triggerId: string) {
    // Would query database for automation execution history
    return {
      triggerId,
      status: 'completed',
      lastExecuted: new Date(),
    };
  }
}

// Export singleton instance
export const automationService = new AutomationService();

// Initialize on module load
automationService.initialize().catch(err => 
  console.error('[Automation] Failed to initialize service:', err)
);
