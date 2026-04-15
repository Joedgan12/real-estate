// API Mock Service - Backup of mock implementations
// These are used when NEXT_PUBLIC_API_MOCK_MODE=true

export interface Property {
  id: number;
  title: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  location: string;
  image?: string;
  description?: string;
  type: 'residential' | 'commercial' | 'mixed';
  verified: boolean;
  fraudScore: number;
  areaScore: number;
  seller?: {
    name: string;
    email: string;
    phone: string;
  };
}

export interface Offer {
  id: number;
  propertyId: number;
  buyerId: number;
  offerPrice: number;
  status: 'pending' | 'accepted' | 'rejected' | 'countered' | 'withdrawn';
  createdAt: string;
  expiresAt: string;
  downPayment: number;
  notes?: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  userType: 'buyer' | 'landlord' | 'agent' | 'renter' | 'service_provider';
  verified: boolean;
  kycStatus: 'pending' | 'verified' | 'rejected';
}

export interface Job {
  id: number;
  title: string;
  description: string;
  type: string;
  propertyId: number;
  clientId: number;
  serviceProviderId?: number;
  budget: number;
  status: 'pending' | 'in_progress' | 'completed' | 'rejected';
  startDate: string;
  dueDate: string;
}

export interface VerificationCheck {
  name: string;
  status: 'verified' | 'pending' | 'failed';
  score?: number;
  details?: string;
}

export interface VerificationReport {
  propertyId: number;
  overallScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  checks: VerificationCheck[];
  recommendations: string[];
}

export interface PaymentMethod {
  id: string;
  type: 'mpesa' | 'bank' | 'card';
  name: string;
  isDefault: boolean;
  lastUsed?: string;
}

export interface DashboardStats {
  totalViews?: number;
  totalApplications?: number;
  totalOffers?: number;
  activeListings?: number;
  monthlyEarnings?: number;
  completedJobs?: number;
}

export interface SearchResult {
  type: 'property' | 'agent' | 'service_provider';
  id: number;
  title: string;
  description?: string;
  rating?: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  status: number;
  timestamp: string;
}

const delay = (ms: number = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// Auth
export async function login(credentials: { email: string; password: string }): Promise<ApiResponse<{ token: string; user: User }>> {
  await delay(800);
  if (credentials.email && credentials.password) {
    return {
      success: true,
      data: {
        token: `token-${Date.now()}`,
        user: {
          id: 1,
          email: credentials.email,
          name: credentials.email.split('@')[0],
          userType: 'buyer',
          verified: true,
          kycStatus: 'verified',
        },
      },
      status: 200,
      timestamp: new Date().toISOString(),
    };
  }
  return {
    success: false,
    error: { code: 'INVALID_CREDENTIALS', message: 'Invalid credentials' },
    status: 401,
    timestamp: new Date().toISOString(),
  };
}

export async function signup(data: { email: string; password: string; name: string; userType: string }): Promise<ApiResponse<{ token: string; user: User }>> {
  await delay(1000);
  if (data.email && data.password) {
    return {
      success: true,
      data: {
        token: `token-${Date.now()}`,
        user: {
          id: Math.floor(Math.random() * 10000),
          email: data.email,
          name: data.name,
          userType: data.userType as User['userType'],
          verified: false,
          kycStatus: 'pending',
        },
      },
      status: 201,
      timestamp: new Date().toISOString(),
    };
  }
  return {
    success: false,
    error: { code: 'SIGNUP_FAILED', message: 'Signup failed' },
    status: 400,
    timestamp: new Date().toISOString(),
  };
}

export async function verifyToken(): Promise<ApiResponse<User>> {
  await delay(300);
  return {
    success: true,
    data: {
      id: 1,
      email: 'demo@example.com',
      name: 'Demo User',
      userType: 'buyer',
      verified: true,
      kycStatus: 'verified',
    },
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

// Properties
export async function getProperties(filters?: {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  type?: string;
}): Promise<Property[]> {
  await delay();

  const mockProperties: Property[] = [
    {
      id: 1,
      title: 'Lavington Modern Penthouse',
      price: 85000000,
      beds: 3,
      baths: 3,
      sqft: 2500,
      location: 'Lavington, Nairobi',
      description: 'Stunning modern penthouse with panoramic city views.',
      type: 'residential',
      verified: true,
      fraudScore: 0.08,
      areaScore: 92,
      seller: { name: 'James Kipchoge', email: 'james@example.com', phone: '+254712345678' },
    },
    {
      id: 2,
      title: 'Karen Garden Estate',
      price: 65000000,
      beds: 2,
      baths: 2,
      sqft: 1850,
      location: 'Karen, Nairobi',
      description: 'Spacious garden apartment in secure community.',
      type: 'residential',
      verified: true,
      fraudScore: 0.05,
      areaScore: 88,
      seller: { name: 'Mary Otieno', email: 'mary@example.com', phone: '+254787654321' },
    },
  ];

  if (filters) {
    return mockProperties.filter((prop) => {
      if (filters.location && !prop.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
      if (filters.minPrice && prop.price < filters.minPrice) return false;
      if (filters.maxPrice && prop.price > filters.maxPrice) return false;
      if (filters.beds && prop.beds !== filters.beds) return false;
      if (filters.type && prop.type !== filters.type) return false;
      return true;
    });
  }

  return mockProperties;
}

export async function getPropertyById(id: number): Promise<ApiResponse<Property | null>> {
  await delay();
  const properties = await getProperties();
  const property = properties.find((p) => p.id === id) || null;
  
  if (!property) {
    return {
      success: false,
      error: 'Property not found',
      status: 404,
      timestamp: new Date().toISOString(),
    };
  }
  
  return {
    success: true,
    data: property,
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

// Offers
export async function getOffers(buyerId: number): Promise<ApiResponse<Offer[]>> {
  await delay();
  return {
    success: true,
    data: [
      {
        id: 1,
        propertyId: 1,
        buyerId,
        offerPrice: 80000000,
        status: 'pending',
        createdAt: '2024-01-20',
        expiresAt: '2024-01-27',
        downPayment: 16000000,
        notes: 'Flexible on closing date',
      },
      {
        id: 2,
        propertyId: 2,
        buyerId,
        offerPrice: 63000000,
        status: 'accepted',
        createdAt: '2024-01-15',
        expiresAt: '2024-01-22',
        downPayment: 12600000,
        notes: 'Deal in progress',
      },
    ],
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

export async function createOffer(offer: Omit<Offer, 'id' | 'createdAt'>): Promise<ApiResponse<Offer>> {
  await delay(500);
  return {
    success: true,
    data: {
      id: Math.floor(Math.random() * 10000),
      ...offer,
      createdAt: new Date().toISOString().split('T')[0],
    },
    status: 201,
    timestamp: new Date().toISOString(),
  };
}

export async function updateOfferStatus(offerId: number, status: Offer['status']): Promise<ApiResponse<Offer>> {
  await delay(500);
  return {
    success: true,
    data: { id: offerId, propertyId: 1, buyerId: 1, offerPrice: 80000000, status, createdAt: '2024-01-20', expiresAt: '2024-01-27', downPayment: 16000000 },
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

// Users
export async function getUserProfile(userId: number): Promise<ApiResponse<User>> {
  await delay();
  return {
    success: true,
    data: {
      id: userId,
      email: 'demo@example.com',
      name: 'Demo User',
      userType: 'buyer',
      verified: true,
      kycStatus: 'verified',
    },
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

export async function updateUserProfile(userId: number, updates: Partial<User>): Promise<ApiResponse<User>> {
  await delay(500);
  const user = await getUserProfile(userId);
  return {
    success: true,
    data: { ...user.data!, ...updates },
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

// Jobs
export async function getJobs(filters?: { serviceProviderId?: number; clientId?: number; status?: string }): Promise<ApiResponse<Job[]>> {
  await delay();

  const mockJobs: Job[] = [
    {
      id: 1,
      title: 'Fix leaking faucet',
      description: 'Fix leaking faucet and replace pipes',
      type: 'Plumbing',
      propertyId: 1,
      clientId: 1,
      serviceProviderId: filters?.serviceProviderId || 1,
      budget: 8500,
      status: 'in_progress',
      startDate: '2024-01-22',
      dueDate: '2024-01-25',
    },
    {
      id: 2,
      title: 'Install lighting system',
      description: 'Install new lighting system throughout property',
      type: 'Electrical',
      propertyId: 2,
      clientId: 1,
      serviceProviderId: filters?.serviceProviderId || 1,
      budget: 32000,
      status: 'pending',
      startDate: '2024-01-24',
      dueDate: '2024-02-02',
    },
  ];

  let jobs = mockJobs;
  if (filters?.serviceProviderId) {
    jobs = jobs.filter((j) => j.serviceProviderId === filters.serviceProviderId);
  }
  if (filters?.clientId) {
    jobs = jobs.filter((j) => j.clientId === filters.clientId);
  }
  if (filters?.status) {
    jobs = jobs.filter((j) => j.status === filters.status);
  }

  return {
    success: true,
    data: jobs,
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

export async function createJob(job: Omit<Job, 'id'>): Promise<ApiResponse<Job>> {
  await delay(500);
  return {
    success: true,
    data: { id: Math.floor(Math.random() * 10000), ...job },
    status: 201,
    timestamp: new Date().toISOString(),
  };
}

export async function updateJobStatus(jobId: number, status: Job['status']): Promise<ApiResponse<Job>> {
  await delay(500);
  return {
    success: true,
    data: { id: jobId, title: 'Job', description: '', type: '', propertyId: 1, clientId: 1, budget: 0, status, startDate: '', dueDate: '' },
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

// Verification
export async function getVerificationReport(propertyId: number): Promise<ApiResponse<VerificationReport>> {
  await delay();
  return {
    success: true,
    data: {
      propertyId,
      overallScore: 92,
      riskLevel: 'low',
      checks: [
        { name: 'Title Verification', status: 'verified', score: 98 },
        { name: 'Caveats Check', status: 'verified' },
      ],
      recommendations: [
        'Schedule property inspection',
        'Verify mortgage history',
      ],
    },
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

// Payments
export async function getPaymentMethods(userId: number): Promise<ApiResponse<PaymentMethod[]>> {
  await delay();
  return {
    success: true,
    data: [
      { id: '1', type: 'mpesa', name: 'M-Pesa', isDefault: true },
      { id: '2', type: 'bank', name: 'Bank Account', isDefault: false },
    ],
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

export async function processPayment(amount: number, methodId: string, description: string): Promise<ApiResponse<{
  transactionId: string;
  status: 'pending' | 'completed' | 'failed';
  amount: number;
  timestamp: string;
}>> {
  await delay(1500);
  return {
    success: true,
    data: {
      transactionId: `TXN-${Date.now()}`,
      status: 'completed',
      amount,
      timestamp: new Date().toISOString(),
    },
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

// Search
export async function search(query: string): Promise<ApiResponse<SearchResult[]>> {
  await delay();
  return {
    success: true,
    data: [],
    status: 200,
    timestamp: new Date().toISOString(),
  };
}

// Analytics
export async function getDashboardStats(userType: string): Promise<ApiResponse<DashboardStats>> {
  await delay();

  const stats: { [key: string]: DashboardStats } = {
    buyer: {
      totalViews: 24,
      totalOffers: 3,
      activeListings: 15,
    },
    landlord: {
      totalApplications: 12,
      activeListings: 8,
      monthlyEarnings: 185000,
    },
    agent: {
      activeListings: 8,
      totalOffers: 5,
      monthlyEarnings: 2800000,
    },
    service_provider: {
      completedJobs: 34,
      activeListings: 7,
      monthlyEarnings: 185000,
    },
    renter: {
      totalViews: 18,
      totalApplications: 3,
    },
  };

  return {
    success: true,
    data: stats[userType] || {},
    status: 200,
    timestamp: new Date().toISOString(),
  };
}
