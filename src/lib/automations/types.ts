// Automation system types and interfaces
export type AgentType = 'agent' | 'landlord' | 'service_provider' | 'buyer' | 'renter';
export type TriggerEvent = 
  | 'new_inquiry'
  | 'offer_submitted'
  | 'offer_accepted'
  | 'offer_rejected'
  | 'deal_stalled'
  | 'price_changed'
  | 'listing_live'
  | 'rent_due_soon'
  | 'rent_overdue'
  | 'maintenance_submitted'
  | 'job_completed'
  | 'job_created'
  | 'job_accepted'
  | 'lease_expiry_warning'
  | 'document_expired'
  | 'month_end'
  | 'property_saved'
  | 'property_price_dropped'
  | 'offer_expiring'
  | 'application_status_changed'
  | 'payment_due_soon'
  | 'lease_generated'
  | 'maintenance_complete';

export type AutomationAction = 
  | 'lead_scoring'
  | 'stage_update'
  | 'payment_reminder'
  | 'job_routing'
  | 'commission_recalc'
  | 'buyer_match'
  | 'follow_up_reminder'
  | 'compliance_check'
  | 'compliance_report'
  | 'renewal_prompt'
  | 'portfolio_report'
  | 'review_request'
  | 'payment_release'
  | 'invoice_generation'
  | 'price_alert'
  | 'recommendation_refresh'
  | 'offer_reminder'
  | 'property_suggestion'
  | 'prequalification_check'
  | 'application_update'
  | 'esignature_trigger'
  | 'status_notification';

export interface AutomationTrigger {
  event: TriggerEvent;
  agentType: AgentType;
  actions: AutomationAction[];
  conditions?: Record<string, any>;
  executeAfterDelay?: number; // milliseconds
}

export interface AutomationExecution {
  triggerId: string;
  executedAt: Date;
  action: AutomationAction;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  result?: any;
  error?: string;
  recipientIds: string[];
  metadata?: Record<string, any>;
}

export interface NotificationPayload {
  type: 'sms' | 'email' | 'in_app' | 'push';
  recipientId: string;
  subject?: string;
  message: string;
  actionUrl?: string;
  metadata?: Record<string, any>;
}

export interface AutomationContext {
  triggerId: string;
  userId: string;
  agentType: AgentType;
  event: TriggerEvent;
  eventData: Record<string, any>;
  timestamp: Date;
}
