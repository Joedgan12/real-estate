export type AutomationRole = 'agent' | 'landlord' | 'service_provider' | 'buyer' | 'renter';

export type AutomationPriority = 'HIGHEST' | 'VERY_HIGH' | 'MODERATE';

export interface AutomationCapability {
	manualTask: string;
	automatedAction: string;
}

export interface AutomationTrigger {
	triggerEvent: string;
	actionPerformed: string;
	output: string;
}

export interface RoleAutomationSpec {
	role: AutomationRole;
	priority: AutomationPriority;
	score: number;
	coreAutomations: number;
	overview: string;
	currentResponsibilities: string[];
	capabilities: AutomationCapability[];
	triggers: AutomationTrigger[];
	outcomes: string[];
}

export interface BuyerProfile {
	id: string;
	name: string;
	budget: number;
	preferredArea: string;
	intentScore: number;
}

export interface ListingProfile {
	id: string;
	property: string;
	price: number;
	area: string;
}

export interface ServiceProviderProfile {
	id: string;
	name: string;
	serviceType: string;
	area: string;
	rating: number;
	isAvailable: boolean;
}

export interface MaintenanceJobProfile {
	id: string;
	issueType: string;
	area: string;
	priority: 'low' | 'normal' | 'high' | 'critical';
}

const ROLE_AUTOMATION_SPECS: Record<AutomationRole, RoleAutomationSpec> = {
	agent: {
		role: 'agent',
		priority: 'HIGHEST',
		score: 5,
		coreAutomations: 6,
		overview:
			'High-value role with automation focused on lead velocity, real-time pipeline movement, and commission accuracy.',
		currentResponsibilities: [
			'Listing management',
			'Deal pipeline tracking',
			'Commission calculations',
			'Lead intake and qualification',
			'Buyer-property matching',
			'Follow-up scheduling',
		],
		capabilities: [
			{ manualTask: 'Listing management', automatedAction: 'Auto-publish and sync listings across channels' },
			{ manualTask: 'Deal pipeline tracking', automatedAction: 'Stage updates triggered by offer activities' },
			{ manualTask: 'Commission calculations', automatedAction: 'Instant recalculation on price/term changes' },
			{ manualTask: 'Lead intake and qualification', automatedAction: 'AI lead scoring from inquiry data' },
			{ manualTask: 'Buyer-property matching', automatedAction: 'Algorithmic matching by preference profile' },
			{ manualTask: 'Follow-up scheduling', automatedAction: 'Automated reminders for stalled deals beyond threshold' },
		],
		triggers: [
			{
				triggerEvent: 'New property inquiry',
				actionPerformed: 'Score lead against active buyer profiles',
				output: 'Top-3 matching buyer alert',
			},
			{
				triggerEvent: 'Offer submitted',
				actionPerformed: 'Move deal to Under Offer stage',
				output: 'Agent and landlord instant notification',
			},
			{
				triggerEvent: 'Offer accepted or rejected',
				actionPerformed: 'Update deal status and recalculate commission',
				output: 'Updated commission summary',
			},
			{
				triggerEvent: 'Deal stalled beyond 7 days',
				actionPerformed: 'Run follow-up reminder sequence',
				output: 'SMS and in-app nudge',
			},
			{
				triggerEvent: 'Price change on listing',
				actionPerformed: 'Rerun buyer-match algorithm',
				output: 'Match alerts to relevant buyers',
			},
			{
				triggerEvent: 'Listing goes live',
				actionPerformed: 'Distribute to integrated portals',
				output: 'Distribution receipt with portal links',
			},
		],
		outcomes: [
			'Estimated 60-70% reduction in manual admin time per deal',
			'Zero commission calculation errors',
			'Lead response time reduced to under 5 minutes',
		],
	},
	landlord: {
		role: 'landlord',
		priority: 'VERY_HIGH',
		score: 4,
		coreAutomations: 6,
		overview:
			'Recurring workflows are automated to improve collection, maintenance turnaround, and compliance reliability.',
		currentResponsibilities: [
			'Rent collection',
			'Maintenance coordination',
			'Tenant screening',
			'Compliance reporting',
			'Lease renewals',
			'Portfolio analytics',
		],
		capabilities: [
			{ manualTask: 'Rent collection', automatedAction: 'Automated reminders plus collection triggers' },
			{ manualTask: 'Maintenance coordination', automatedAction: 'Auto-routing to best-matched service provider' },
			{ manualTask: 'Tenant screening', automatedAction: 'Automated document compliance checks' },
			{ manualTask: 'Compliance reporting', automatedAction: 'Auto-generated monthly compliance reports' },
			{ manualTask: 'Lease renewals', automatedAction: '90/60/30-day reminder cadence before expiry' },
			{ manualTask: 'Portfolio analytics', automatedAction: 'Monthly performance dashboards generated automatically' },
		],
		triggers: [
			{
				triggerEvent: 'Rent due date minus 5 days',
				actionPerformed: 'Send payment reminder',
				output: 'SMS and email sent to tenant',
			},
			{
				triggerEvent: 'Rent overdue beyond 3 days',
				actionPerformed: 'Escalate with late fee notice',
				output: 'Landlord alert plus fee update',
			},
			{
				triggerEvent: 'Maintenance request submitted',
				actionPerformed: 'Match by provider type and location',
				output: 'Provider assignment with ETA',
			},
			{
				triggerEvent: 'Job marked complete',
				actionPerformed: 'Trigger review request and payment release',
				output: 'Receipt plus rating prompt',
			},
			{
				triggerEvent: 'Lease expiry minus 90 days',
				actionPerformed: 'Initiate renewal workflow',
				output: 'Renewal proposal to tenant',
			},
			{
				triggerEvent: 'Month end',
				actionPerformed: 'Generate portfolio analytics report',
				output: 'Monthly PDF report',
			},
		],
		outcomes: [
			'Collection rate improved through proactive reminders',
			'Maintenance response time reduced below 2 hours',
			'Compliance deadlines protected by automated tracking',
		],
	},
	service_provider: {
		role: 'service_provider',
		priority: 'VERY_HIGH',
		score: 4,
		coreAutomations: 5,
		overview:
			'Event-driven job lifecycle automation from assignment to payment and review collection.',
		currentResponsibilities: [
			'Job discovery',
			'Job management',
			'Payments',
			'Reviews',
			'Invoicing',
		],
		capabilities: [
			{ manualTask: 'Job discovery', automatedAction: 'AI job matching by type, location, and rating' },
			{ manualTask: 'Job management', automatedAction: 'Auto-status updates to all parties' },
			{ manualTask: 'Payment collection', automatedAction: 'Automated payment release after completion' },
			{ manualTask: 'Review collection', automatedAction: 'Auto-review requests to landlords' },
			{ manualTask: 'Invoice generation', automatedAction: 'Instant invoice generation on job close' },
		],
		triggers: [
			{
				triggerEvent: 'Maintenance job created',
				actionPerformed: 'Match provider by type, location, and availability',
				output: 'Push notification to matched provider',
			},
			{
				triggerEvent: 'Provider accepts job',
				actionPerformed: 'Notify landlord and tenant with ETA',
				output: 'Booking confirmation',
			},
			{
				triggerEvent: 'Job marked complete',
				actionPerformed: 'Initiate payment and review sequence',
				output: 'Review prompt plus payment queued',
			},
			{
				triggerEvent: 'Payment confirmed',
				actionPerformed: 'Release funds to provider',
				output: 'Receipts for provider and landlord',
			},
			{
				triggerEvent: 'No acceptance in 2 hours',
				actionPerformed: 'Re-match to next best provider',
				output: 'Escalation alert to landlord',
			},
		],
		outcomes: [
			'Job acceptance time reduced through targeted pushes',
			'Payment delays reduced by automated release flows',
			'Invoice generation shifted to zero manual effort',
		],
	},
	buyer: {
		role: 'buyer',
		priority: 'MODERATE',
		score: 3,
		coreAutomations: 4,
		overview:
			'Decision support automation keeps buyers informed of relevant listings, price drops, and offer deadlines.',
		currentResponsibilities: ['Property search', 'Offer management', 'Portfolio tracking', 'Financing research'],
		capabilities: [
			{ manualTask: 'Property search', automatedAction: 'Preference-based listing recommendations' },
			{ manualTask: 'Offer management', automatedAction: 'Offer expiry reminders before deadline' },
			{ manualTask: 'Portfolio tracking', automatedAction: 'Price-drop alerts on watched properties' },
			{ manualTask: 'Financing awareness', automatedAction: 'Pre-qualification suggestions based on profile' },
		],
		triggers: [
			{
				triggerEvent: 'Buyer saves search preferences',
				actionPerformed: 'Run matching algorithm against active listings',
				output: 'Daily top-match recommendations',
			},
			{
				triggerEvent: 'Watched property price drops',
				actionPerformed: 'Detect and alert buyer',
				output: 'Instant price-drop notification',
			},
			{
				triggerEvent: 'Offer submitted',
				actionPerformed: 'Track expiry timer',
				output: '24-hour pre-expiry reminder',
			},
			{
				triggerEvent: 'Offer rejected',
				actionPerformed: 'Suggest comparable active listings',
				output: 'Alternative property recommendations',
			},
		],
		outcomes: [
			'Relevant listing discovery without constant manual search',
			'Near-zero missed offer deadlines',
			'Passive engagement maintained by automated alerts',
		],
	},
	renter: {
		role: 'renter',
		priority: 'MODERATE',
		score: 3,
		coreAutomations: 4,
		overview:
			'Predictable recurring renter workflows are automated for status visibility, payment timeliness, and maintenance tracking.',
		currentResponsibilities: ['Application tracking', 'Rent payments', 'Lease management', 'Maintenance follow-up'],
		capabilities: [
			{ manualTask: 'Application tracking', automatedAction: 'Automatic status notifications at each stage' },
			{ manualTask: 'Rent payments', automatedAction: 'Pre-due payment reminders' },
			{ manualTask: 'Lease management', automatedAction: 'E-sign workflow when lease is generated' },
			{ manualTask: 'Maintenance follow-up', automatedAction: 'Real-time maintenance status updates' },
		],
		triggers: [
			{
				triggerEvent: 'Application submitted',
				actionPerformed: 'Trigger status tracking workflow',
				output: 'Instant submission confirmation',
			},
			{
				triggerEvent: 'Application status changes',
				actionPerformed: 'Detect change and notify renter',
				output: 'Approved/declined/pending update',
			},
			{
				triggerEvent: 'Rent due in 5 days',
				actionPerformed: 'Send payment reminder',
				output: 'SMS, email, and in-app reminder',
			},
			{
				triggerEvent: 'Lease generated by landlord',
				actionPerformed: 'Trigger e-signature workflow',
				output: 'E-sign request sent',
			},
			{
				triggerEvent: 'Maintenance job completed',
				actionPerformed: 'Notify renter and request satisfaction rating',
				output: 'Completion notification and one-click rating',
			},
		],
		outcomes: [
			'Application uncertainty reduced through proactive updates',
			'Late payment rates reduced through reminder cadence',
			'Maintenance transparency improved with live status signals',
		],
	},
};

export function getAutomationSpec(role: AutomationRole): RoleAutomationSpec {
	return ROLE_AUTOMATION_SPECS[role];
}

export function listAutomationSpecs(): RoleAutomationSpec[] {
	return Object.values(ROLE_AUTOMATION_SPECS);
}

export function calculateLeadScore(inquiry: Record<string, unknown>): number {
	const budget = Number(inquiry.budget || inquiry.maxBudget || 0);
	const hasPreApproval = inquiry.preApproved === true;
	const hasPhone = typeof inquiry.phone === 'string' && inquiry.phone.length > 0;
	const hasEmail = typeof inquiry.email === 'string' && inquiry.email.length > 0;
	const urgency = typeof inquiry.urgency === 'string' ? inquiry.urgency : 'normal';

	let score = 35;
	if (budget >= 15_000_000) score += 20;
	if (budget >= 40_000_000) score += 10;
	if (hasPreApproval) score += 15;
	if (hasPhone) score += 8;
	if (hasEmail) score += 7;
	if (urgency === 'high') score += 10;

	return Math.max(0, Math.min(100, score));
}

export function classifyLead(score: number): 'hot' | 'warm' | 'cold' {
	if (score >= 80) return 'hot';
	if (score >= 55) return 'warm';
	return 'cold';
}

export function generateBuyerMatches(
	listing: ListingProfile,
	buyers: BuyerProfile[],
	limit: number = 3
): Array<BuyerProfile & { matchScore: number }> {
	const scored = buyers.map((buyer) => {
		const budgetDelta = Math.abs(buyer.budget - listing.price);
		const budgetScore = Math.max(0, 100 - Math.round((budgetDelta / Math.max(listing.price, 1)) * 100));
		const areaScore = buyer.preferredArea.toLowerCase() === listing.area.toLowerCase() ? 100 : 65;
		const matchScore = Math.round(budgetScore * 0.55 + areaScore * 0.25 + buyer.intentScore * 0.2);

		return {
			...buyer,
			matchScore,
		};
	});

	return scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, limit);
}

export function findStalledDeals<T extends { id: string; daysInStage: number }>(
	deals: T[],
	thresholdDays: number = 7
): T[] {
	return deals.filter((deal) => deal.daysInStage > thresholdDays);
}

export function buildLeaseRenewalSchedule(leaseEndDateIso: string): Array<{ daysBeforeExpiry: number; sendOn: string }> {
	const leaseEnd = new Date(leaseEndDateIso);
	if (Number.isNaN(leaseEnd.getTime())) {
		return [];
	}

	return [90, 60, 30].map((daysBeforeExpiry) => {
		const sendOn = new Date(leaseEnd);
		sendOn.setDate(sendOn.getDate() - daysBeforeExpiry);
		return {
			daysBeforeExpiry,
			sendOn: sendOn.toISOString(),
		};
	});
}

export function detectComplianceGaps(documents: Record<string, string | null | undefined>): string[] {
	const required = ['leaseAgreement', 'idDocument', 'taxCertificate', 'insuranceCertificate'];

	return required.filter((docKey) => {
		const value = documents[docKey];
		return !value || value.trim().length === 0;
	});
}

export function matchServiceProvider(
	job: MaintenanceJobProfile,
	providers: ServiceProviderProfile[]
): Array<ServiceProviderProfile & { fitScore: number }> {
	const scored = providers
		.filter((provider) => provider.isAvailable)
		.map((provider) => {
			const serviceScore = provider.serviceType.toLowerCase() === job.issueType.toLowerCase() ? 100 : 50;
			const locationScore = provider.area.toLowerCase() === job.area.toLowerCase() ? 100 : 70;
			const ratingScore = Math.round((provider.rating / 5) * 100);
			const urgencyMultiplier = job.priority === 'critical' || job.priority === 'high' ? 1.1 : 1;
			const fitScore = Math.min(100, Math.round((serviceScore * 0.45 + locationScore * 0.3 + ratingScore * 0.25) * urgencyMultiplier));

			return {
				...provider,
				fitScore,
			};
		});

	return scored.sort((a, b) => b.fitScore - a.fitScore);
}

export function createInvoiceId(jobId: string): string {
	const suffix = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
	return `INV-${jobId.toUpperCase()}-${suffix}`;
}

export function calculateCommissionFromSale(salePrice: number, ratePercent: number): number {
	const commission = salePrice * (ratePercent / 100);
	return Math.round(commission);
}

export function getOfferExpiryReminder(expiresAtIso: string): { shouldNotify: boolean; message: string } {
	const now = Date.now();
	const expiresAt = new Date(expiresAtIso).getTime();
	if (Number.isNaN(expiresAt)) {
		return { shouldNotify: false, message: 'Invalid expiry date' };
	}

	const hoursRemaining = Math.round((expiresAt - now) / (1000 * 60 * 60));
	if (hoursRemaining <= 24 && hoursRemaining > 0) {
		return {
			shouldNotify: true,
			message: `Offer expires in ${hoursRemaining} hour${hoursRemaining === 1 ? '' : 's'}`,
		};
	}

	return { shouldNotify: false, message: 'No immediate reminder required' };
}
