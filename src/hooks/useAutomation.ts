import { automationService } from '@/services/automations';
import type { AgentType, TriggerEvent } from '@/lib/automations/types';

/**
 * Hook for triggering agent automations from React components
 */

export function useAutomation(agentType: AgentType) {
  const triggerAutomation = async (
    event: TriggerEvent,
    eventData: Record<string, any>
  ) => {
    try {
      // Construct API endpoint based on agent type
      const endpoint = `/api/automations/${agentType}`;
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData),
      });

      if (!response.ok) {
        throw new Error(`Automation failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`[Automation Hook] Error triggering ${event}:`, error);
      throw error;
    }
  };

  return { triggerAutomation };
}

/**
 * Direct service method triggers (for server-side operations)
 */

export async function triggerAgentInquiry(
  agentId: string,
  inquiryData: any,
  buyerProfiles: any[]
) {
  return automationService.realEstateAgent_newInquiry(
    agentId,
    inquiryData,
    buyerProfiles
  );
}

export async function triggerlandlordReminder(
  landlordId: string,
  tenantId: string,
  amount: number,
  dueDate: Date
) {
  return automationService.landlord_rentDueSoon(
    landlordId,
    tenantId,
    amount,
    dueDate
  );
}

export async function triggerBuyerAlert(
  buyerId: string,
  propertyId: string,
  previousPrice: number,
  newPrice: number
) {
  return automationService.buyer_priceDropped(
    buyerId,
    propertyId,
    previousPrice,
    newPrice
  );
}

export async function triggerRenterNotification(
  renterId: string,
  propertyId: string,
  amount: number,
  dueDate: Date
) {
  return automationService.renter_paymentDueSoon(
    renterId,
    propertyId,
    amount,
    dueDate
  );
}
