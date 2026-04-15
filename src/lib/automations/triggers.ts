import { AutomationTrigger } from './types';

/**
 * Automation trigger maps for each agent type
 * Based on the Kros Upgraded Agent Specifications
 */

// ============ REAL ESTATE AGENT AUTOMATIONS ============
export const realEstateAgentAutomations: AutomationTrigger[] = [
  {
    event: 'new_inquiry',
    agentType: 'agent',
    actions: ['lead_scoring', 'buyer_match'],
    conditions: { requiredFields: ['price', 'location', 'beds'] },
  },
  {
    event: 'offer_submitted',
    agentType: 'agent',
    actions: ['stage_update'],
    conditions: { stageTransition: 'Under Offer' },
  },
  {
    event: 'offer_accepted',
    agentType: 'agent',
    actions: ['stage_update', 'commission_recalc'],
    conditions: { stageTransition: 'Closed' },
  },
  {
    event: 'price_changed',
    agentType: 'agent',
    actions: ['commission_recalc', 'buyer_match'],
  },
  {
    event: 'listing_live',
    agentType: 'agent',
    actions: ['buyer_match'],
  },
  {
    event: 'deal_stalled',
    agentType: 'agent',
    actions: ['follow_up_reminder'],
    conditions: { stalledThresholdDays: 7 },
  },
];

// ============ LANDLORD AUTOMATIONS ============
export const landlordAutomations: AutomationTrigger[] = [
  {
    event: 'rent_due_soon',
    agentType: 'landlord',
    actions: ['payment_reminder'],
    conditions: { daysBefore: 5 },
    executeAfterDelay: 0,
  },
  {
    event: 'rent_overdue',
    agentType: 'landlord',
    actions: ['payment_reminder'],
    conditions: { daysOverdue: 3, includeLateFee: true },
  },
  {
    event: 'maintenance_submitted',
    agentType: 'landlord',
    actions: ['job_routing'],
  },
  {
    event: 'lease_expiry_warning',
    agentType: 'landlord',
    actions: ['renewal_prompt'],
    conditions: { daysBeforeExpiry: [90, 60, 30] },
  },
  {
    event: 'document_expired',
    agentType: 'landlord',
    actions: ['compliance_check'],
  },
  {
    event: 'month_end',
    agentType: 'landlord',
    actions: ['portfolio_report', 'compliance_report'],
    executeAfterDelay: 86400000, // Execute next day
  },
];

// ============ SERVICE PROVIDER AUTOMATIONS ============
export const serviceProviderAutomations: AutomationTrigger[] = [
  {
    event: 'job_created',
    agentType: 'service_provider',
    actions: ['job_routing'],
  },
  {
    event: 'job_accepted',
    agentType: 'service_provider',
    actions: ['status_notification'],
    conditions: { notifyParties: ['landlord', 'tenant'] },
  },
  {
    event: 'job_completed',
    agentType: 'service_provider',
    actions: ['review_request', 'payment_release', 'invoice_generation'],
  },
  {
    event: 'maintenance_submitted',
    agentType: 'service_provider',
    actions: ['job_routing'],
  },
];

// ============ BUYER AUTOMATIONS ============
export const buyerAutomations: AutomationTrigger[] = [
  {
    event: 'property_saved',
    agentType: 'buyer',
    actions: ['buyer_match', 'price_alert'],
  },
  {
    event: 'property_price_dropped',
    agentType: 'buyer',
    actions: ['price_alert'],
  },
  {
    event: 'offer_expiring',
    agentType: 'buyer',
    actions: ['offer_reminder'],
    conditions: { hoursBeforeExpiry: 24 },
  },
  {
    event: 'offer_rejected',
    agentType: 'buyer',
    actions: ['property_suggestion'],
  },
];

// ============ RENTER AUTOMATIONS ============
export const renterAutomations: AutomationTrigger[] = [
  {
    event: 'application_status_changed',
    agentType: 'renter',
    actions: ['application_update', 'status_notification'],
  },
  {
    event: 'payment_due_soon',
    agentType: 'renter',
    actions: ['payment_reminder'],
    conditions: { daysBefore: 5 },
  },
  {
    event: 'lease_generated',
    agentType: 'renter',
    actions: ['esignature_trigger'],
  },
  {
    event: 'maintenance_complete',
    agentType: 'renter',
    actions: ['status_notification', 'review_request'],
  },
];

// Combined automation map
export const automationMap = {
  agent: realEstateAgentAutomations,
  landlord: landlordAutomations,
  service_provider: serviceProviderAutomations,
  buyer: buyerAutomations,
  renter: renterAutomations,
};

// Export all for registration
export const allAutomations = [
  ...realEstateAgentAutomations,
  ...landlordAutomations,
  ...serviceProviderAutomations,
  ...buyerAutomations,
  ...renterAutomations,
];
