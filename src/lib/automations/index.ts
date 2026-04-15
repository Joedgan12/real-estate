// Unified automation system exports
export { automationEngine } from './engine';
export { automationService } from '@/services/automations';
export {
  realEstateAgentAutomations,
  landlordAutomations,
  serviceProviderAutomations,
  buyerAutomations,
  renterAutomations,
  automationMap,
  allAutomations,
} from './triggers';

export type {
  AgentType,
  TriggerEvent,
  AutomationAction,
  AutomationTrigger,
  AutomationExecution,
  NotificationPayload,
  AutomationContext,
} from './types';
