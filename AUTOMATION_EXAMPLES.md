/**
 * Integration Examples - How to use KROS Automations in Your Code
 * 
 * This file demonstrates real-world examples of triggering automations
 * across all agent types and different contexts (client-side, server-side, API)
 */

// ============  REAL ESTATE AGENT EXAMPLES ============

// Example 1: Trigger lead scoring when new inquiry arrives (Agent Dashboard)
export async function handleNewPropertyInquiry(
  agentId: string,
  propertyData: {
    price: number;
    location: string;
    beds: number;
    baths: number;
    propertyType: string;
    details: string;
  }
) {
  try {
    // Fetch agent's active buyer profiles
    const activeRuyers = await fetch(`/api/agent/${agentId}/buyers`).then(r => r.json());

    // Trigger automation: Lead Scoring + Buyer Matching
    const response = await fetch('/api/automations/agent/trigger-inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentId,
        inquiryData: propertyData,
        buyerProfiles: activeRuyers,
      }),
    });

    const result = await response.json();
    
    // Display top-3 matches to agent immediately
    console.log('Top matching buyers:', result.execution.results[0].result.topMatches);
    
    return result;
  } catch (error) {
    console.error('Failed to process inquiry:', error);
    throw error;
  }
}

// Example 2: Trigger deal pipeline update when offer is submitted
export async function handleOfferSubmitted(
  agentId: string,
  dealId: string,
  offerData: {
    buyerId: string;
    price: number;
    terms: string;
    offerExpiryDate: Date;
  }
) {
  try {
    // Save offer to database
    const offer = await fetch(`/api/offers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(offerData),
    }).then(r => r.json());

    // Trigger automation: Deal Stage Update + Commission Calc
    await fetch('/api/automations/agent/offer-submitted', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentId,
        dealId,
        currentStage: 'Inquiry', // Will auto-update to 'Under Offer'
      }),
    });

    return offer;
  } catch (error) {
    console.error('Failed to submit offer:', error);
    throw error;
  }
}

// ============  LANDLORD EXAMPLES ============

// Example 3: Automated rent reminder workflow
export async function initializeRentReminderCycle(
  landlordId: string,
  tenantId: string,
  monthlyRent: number,
  rentDueDate: Date
) {
  try {
    // Trigger: 5 days before rent due
    const reminderDate = new Date(rentDueDate.getTime() - 5 * 24 * 60 * 60 * 1000);

    await fetch('/api/automations/landlord/rent-reminder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        landlordId,
        tenantId,
        amount: monthlyRent,
        dueDate: rentDueDate,
      }),
    });

    console.log('Rent reminder scheduled successfully');
  } catch (error) {
    console.error('Failed to schedule rent reminder:', error);
    throw error;
  }
}

// Example 4: Trigger maintenance auto-routing when tenant submits request
export async function handleMaintenanceRequest(
  landlordId: string,
  maintenanceData: {
    propertyId: string;
    propertyLocation: string;
    serviceType: 'plumbing' | 'electrical' | 'general' | 'cleaning';
    description: string;
    urgency: 'low' | 'medium' | 'high';
    tenantId: string;
  }
) {
  try {
    // Save maintenance request
    const request = await fetch(`/api/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(maintenanceData),
    }).then(r => r.json());

    // Trigger automation: Intelligent Provider Matching
    const routing = await fetch('/api/automations/landlord/maintenance-routing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        landlordId,
        jobId: request.id,
        location: maintenanceData.propertyLocation,
        serviceType: maintenanceData.serviceType,
      }),
    }).then(r => r.json());

    // Best provider automatically matched and notified
    console.log('Maintenance auto-routed to provider:', routing.execution.results[0].result);

    return { request, routing };
  } catch (error) {
    console.error('Failed to process maintenance request:', error);
    throw error;
  }
}

// ============  SERVICE PROVIDER EXAMPLES ============

// Example 5: Trigger job completion workflow with payment release
export async function completeJob(
  providerId: string,
  jobId: string,
  jobAmount: number,
  landlordId: string
) {
  try {
    // Mark job as complete
    const completedJob = await fetch(`/api/jobs/${jobId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'completed', completedAt: new Date() }),
    }).then(r => r.json());

    // Trigger automation: Review Request + Payment Release + Invoice
    await fetch('/api/automations/service-provider/job-completed', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        providerId,
        jobId,
        amount: jobAmount,
        landlordId,
      }),
    });

    console.log('Job completed - Review + Payment + Invoice auto-generated');

    return completedJob;
  } catch (error) {
    console.error('Failed to complete job:', error);
    throw error;
  }
}

// ============  BUYER EXAMPLES ============

// Example 6: Monitor property price and trigger alert
export async function monitorPropertyPrice(
  buyerId: string,
  propertyId: string,
  currentPrice: number
) {
  try {
    // Fetch previous price
    const property = await fetch(`/api/properties/${propertyId}`).then(r => r.json());
    const previousPrice = property.lastKnownPrice || property.originalPrice;

    // Check if price dropped
    if (currentPrice < previousPrice) {
      const percentageChange = ((previousPrice - currentPrice) / previousPrice * 100).toFixed(1);

      // Trigger automation: Price Drop Alert
      await fetch('/api/automations/buyer/price-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerId,
          propertyId,
          previousPrice,
          newPrice: currentPrice,
        }),
      });

      console.log(`Price dropped ${percentageChange}% - Buyer notified instantly`);
    }
  } catch (error) {
    console.error('Failed to monitor property price:', error);
    throw error;
  }
}

// Example 7: Trigger offer expiry reminders
export async function scheduleOfferExpiryReminder(
  buyerId: string,
  offerId: string,
  offerExpiryTime: Date
) {
  try {
    // Calculate when to send reminder (24 hours before expiry)
    const reminderTime = new Date(offerExpiryTime.getTime() - 24 * 60 * 60 * 1000);

    // If less than 24 hours away, send immediately
    if (reminderTime <= new Date()) {
      await fetch('/api/automations/buyer/offer-reminder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerId,
          offerId,
          expiryTime: offerExpiryTime,
        }),
      });

      console.log('Offer expiry reminder sent to buyer');
    }
  } catch (error) {
    console.error('Failed to schedule offer reminder:', error);
    throw error;
  }
}

// ============  RENTER EXAMPLES ============

// Example 8: Trigger payment reminder for upcoming rent
export async function scheduleRentPaymentReminder(
  renterId: string,
  propertyId: string,
  rentAmount: number,
  rentDueDate: Date
) {
  try {
    await fetch('/api/automations/renter/payment-reminder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        renterId,
        propertyId,
        amount: rentAmount,
        dueDate: rentDueDate,
      }),
    });

    console.log('Rent payment reminder scheduled');
  } catch (error) {
    console.error('Failed to schedule payment reminder:', error);
    throw error;
  }
}

// Example 9: Update application status with automatic notification
export async function updateApplicationStatus(
  renterId: string,
  applicationId: string,
  newStatus: 'pending' | 'approved' | 'declined'
) {
  try {
    // Update application in database
    await fetch(`/api/applications/${applicationId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, updatedAt: new Date() }),
    });

    // Trigger automation: Application Status Update + Notification
    await fetch('/api/automations/renter/application-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        renterId,
        applicationId,
        newStatus,
      }),
    });

    console.log(`Application status updated and renter notified: ${newStatus}`);
  } catch (error) {
    console.error('Failed to update application status:', error);
    throw error;
  }
}

// Example 10: Trigger e-signature workflow for lease
export async function initiateLeaseSigning(
  renterId: string,
  leaseId: string,
  leaseDocumentUrl: string
) {
  try {
    await fetch('/api/automations/renter/esignature-lease', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        renterId,
        leaseId,
        documentUrl: leaseDocumentUrl,
      }),
    });

    console.log('E-signature workflow initiated for lease');
  } catch (error) {
    console.error('Failed to initiate lease signing:', error);
    throw error;
  }
}

// ============  ADVANCED PATTERNS ============

// Example 11: Batch trigger multiple automations
export async function processBulkAutomations(
  agentType: string,
  automations: Array<{ event: string; data: Record<string, any> }>
) {
  try {
    const results = await Promise.all(
      automations.map(automation =>
        fetch(`/api/automations/${agentType}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(automation.data),
        }).then(r => r.json())
      )
    );

    console.log(`Bulk automations processed: ${results.length} completed`);
    return results;
  } catch (error) {
    console.error('Failed to process bulk automations:', error);
    throw error;
  }
}

// Example 12: Retry automation with exponential backoff
export async function triggerWithRetry(
  endpoint: string,
  data: Record<string, any>,
  maxRetries: number = 3
) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(`/api/automations${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        return await response.json();
      }

      if (attempt === maxRetries) throw new Error(`Failed after ${maxRetries} attempts`);

      // Exponential backoff: 1s, 2s, 4s, etc.
      const delay = Math.pow(2, attempt - 1) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    } catch (error) {
      if (attempt === maxRetries) throw error;
      console.warn(`Automation attempt ${attempt} failed, retrying...`);
    }
  }
}
