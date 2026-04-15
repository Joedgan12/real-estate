// Real API Service Layer with Mock Fallback
// Handles switching between mock and real backend APIs
// Configure via environment variables:
// - NEXT_PUBLIC_API_BASE_URL: Base URL of backend API
// - NEXT_PUBLIC_API_MOCK_MODE: true to use mock, false for real API

import { apiClient, ApiResponse as ClientApiResponse, setAuthToken, clearAuthToken } from '@/lib/api-client';
import * as MockAPI from './api-mock';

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

// Simulated delay to mimic network requests
const delay = (ms: number = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// Feature detection - use real API if configured
const USE_MOCK_API = process.env.NEXT_PUBLIC_API_MOCK_MODE === 'true';

export async function getProperties(filters?: {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  type?: string;
}): Promise<Property[]> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.getProperties(filters);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch properties');
    }

    // Real API call
    const query = new URLSearchParams();
    if (filters?.location) query.append('location', filters.location);
    if (filters?.minPrice) query.append('minPrice', filters.minPrice.toString());
    if (filters?.maxPrice) query.append('maxPrice', filters.maxPrice.toString());
    if (filters?.beds) query.append('beds', filters.beds.toString());
    if (filters?.type) query.append('type', filters.type);

    const response = await apiClient.get<Property[]>(`/properties?${query.toString()}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch properties');
  } catch (error) {
    console.error('Error fetching properties:', error);
    throw error;
  }
}

export async function getPropertyById(id: number): Promise<Property | null> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.getPropertyById(id);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Property not found');
    }

    const response = await apiClient.get<Property>(`/properties/${id}`);
    if (response.success && response.data) {
      return response.data;
    }
    if (response.status === 404) {
      return null;
    }
    throw new Error(response.error || 'Failed to fetch property');
  } catch (error) {
    console.error(`Error fetching property ${id}:`, error);
    throw error;
  }
}

// ============ OFFER ENDPOINTS ============

export async function getOffers(buyerId: number): Promise<Offer[]> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.getOffers(buyerId);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch offers');
    }

    const response = await apiClient.get<Offer[]>(`/offers?buyerId=${buyerId}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch offers');
  } catch (error) {
    console.error('Error fetching offers:', error);
    throw error;
  }
}

export async function createOffer(offer: Omit<Offer, 'id' | 'createdAt'>): Promise<Offer> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.createOffer(offer);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to create offer');
    }

    const response = await apiClient.post<Offer>('/offers', offer);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to create offer');
  } catch (error) {
    console.error('Error creating offer:', error);
    throw error;
  }
}

export async function updateOfferStatus(offerId: number, status: Offer['status']): Promise<Offer | null> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.updateOfferStatus(offerId, status);
      if (response.success && response.data) {
        return response.data;
      }
      return null;
    }

    const response = await apiClient.patch<Offer>(`/offers/${offerId}`, { status });
    if (response.success && response.data) {
      return response.data;
    }
    if (response.status === 404) {
      return null;
    }
    throw new Error(response.error || 'Failed to update offer');
  } catch (error) {
    console.error(`Error updating offer ${offerId}:`, error);
    throw error;
  }
}

// ============ USER ENDPOINTS ============

export async function getUserProfile(userId: number): Promise<User | null> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.getUserProfile(userId);
      if (response.success && response.data) {
        return response.data;
      }
      return null;
    }

    const response = await apiClient.get<User>(`/users/${userId}`);
    if (response.success && response.data) {
      return response.data;
    }
    if (response.status === 404) {
      return null;
    }
    throw new Error(response.error || 'Failed to fetch user profile');
  } catch (error) {
    console.error(`Error fetching user profile ${userId}:`, error);
    throw error;
  }
}

export async function updateUserProfile(userId: number, updates: Partial<User>): Promise<User | null> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.updateUserProfile(userId, updates);
      if (response.success && response.data) {
        return response.data;
      }
      return null;
    }

    const response = await apiClient.put<User>(`/users/${userId}`, updates);
    if (response.success && response.data) {
      return response.data;
    }
    if (response.status === 404) {
      return null;
    }
    throw new Error(response.error || 'Failed to update user profile');
  } catch (error) {
    console.error(`Error updating user profile ${userId}:`, error);
    throw error;
  }
}

// ============ JOB ENDPOINTS (Service Provider) ============

export async function getJobs(serviceProviderId?: number, clientId?: number): Promise<Job[]> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.getJobs(serviceProviderId, clientId);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch jobs');
    }

    const query = new URLSearchParams();
    if (serviceProviderId) query.append('serviceProviderId', serviceProviderId.toString());
    if (clientId) query.append('clientId', clientId.toString());

    const response = await apiClient.get<Job[]>(`/jobs?${query.toString()}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch jobs');
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
}

export async function createJob(job: Omit<Job, 'id'>): Promise<Job> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.createJob(job);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to create job');
    }

    const response = await apiClient.post<Job>('/jobs', job);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to create job');
  } catch (error) {
    console.error('Error creating job:', error);
    throw error;
  }
}

export async function updateJobStatus(jobId: number, status: Job['status']): Promise<Job | null> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.updateJobStatus(jobId, status);
      if (response.success && response.data) {
        return response.data;
      }
      return null;
    }

    const response = await apiClient.patch<Job>(`/jobs/${jobId}`, { status });
    if (response.success && response.data) {
      return response.data;
    }
    if (response.status === 404) {
      return null;
    }
    throw new Error(response.error || 'Failed to update job');
  } catch (error) {
    console.error(`Error updating job ${jobId}:`, error);
    throw error;
  }
}

// ============ VERIFICATION ENDPOINTS ============

export interface VerificationReport {
  propertyId: number;
  overallScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  checks: VerificationCheck[];
  recommendations: string[];
}

export interface VerificationCheck {
  name: string;
  status: 'verified' | 'pending' | 'failed';
  score?: number;
  details?: string;
}

export async function getVerificationReport(propertyId: number): Promise<VerificationReport> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.getVerificationReport(propertyId);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch verification report');
    }

    const response = await apiClient.get<VerificationReport>(`/verification/${propertyId}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch verification report');
  } catch (error) {
    console.error(`Error fetching verification report for property ${propertyId}:`, error);
    throw error;
  }
}

// ============ PAYMENT ENDPOINTS ============

export interface PaymentMethod {
  id: string;
  type: 'mpesa' | 'bank' | 'card';
  name: string;
  isDefault: boolean;
  lastUsed?: string;
}

export async function getPaymentMethods(userId: number): Promise<PaymentMethod[]> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.getPaymentMethods(userId);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch payment methods');
    }

    const response = await apiClient.get<PaymentMethod[]>(`/users/${userId}/payment-methods`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch payment methods');
  } catch (error) {
    console.error('Error fetching payment methods:', error);
    throw error;
  }
}

export async function processPayment(
  amount: number,
  paymentMethodId: string,
  description: string
): Promise<{
  transactionId: string;
  status: 'pending' | 'completed' | 'failed';
  amount: number;
  timestamp: string;
}> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.processPayment(amount, paymentMethodId, description);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Payment failed');
    }

    interface PaymentResponse {
      transactionId: string;
      status: 'pending' | 'completed' | 'failed';
      amount: number;
      timestamp: string;
    }

    const response = await apiClient.post<PaymentResponse>('/payments', {
      amount,
      paymentMethodId,
      description,
    });
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Payment failed');
  } catch (error) {
    console.error('Error processing payment:', error);
    throw error;
  }
}

// ============ SEARCH & DISCOVERY ENDPOINTS ============

export interface SearchResult {
  type: 'property' | 'agent' | 'service_provider';
  id: number;
  title: string;
  description?: string;
  rating?: number;
}

export async function search(query: string): Promise<SearchResult[]> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.search(query);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Search failed');
    }

    const response = await apiClient.get<SearchResult[]>(`/search?q=${encodeURIComponent(query)}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Search failed');
  } catch (error) {
    console.error('Error searching:', error);
    throw error;
  }
}

// ============ AUTHENTICATION ENDPOINTS ============

export async function login(credentials: {
  email: string;
  password: string;
}): Promise<{ token: string; user: User }> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.login(credentials);
      if (response.success && response.data) {
        const { token, user } = response.data;
        setAuthToken(token);
        return { token, user };
      }
      throw new Error(response.error || 'Login failed');
    }

    const response = await apiClient.post<{ token: string; user: User }>('/auth/login', credentials);
    if (response.success && response.data) {
      const { token, user } = response.data;
      setAuthToken(token);
      return { token, user };
    }
    throw new Error(response.error || 'Login failed');
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
}

export async function signup(data: {
  email: string;
  password: string;
  name: string;
  userType: string;
}): Promise<{ token: string; user: User }> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.signup(data);
      if (response.success && response.data) {
        const { token, user } = response.data;
        setAuthToken(token);
        return { token, user };
      }
      throw new Error(response.error || 'Signup failed');
    }

    const response = await apiClient.post<{ token: string; user: User }>('/auth/signup', data);
    if (response.success && response.data) {
      const { token, user } = response.data;
      setAuthToken(token);
      return { token, user };
    }
    throw new Error(response.error || 'Signup failed');
  } catch (error) {
    console.error('Error signing up:', error);
    throw error;
  }
}

// ============ ANALYTICS ENDPOINTS ============

export interface DashboardStats {
  totalViews?: number;
  totalApplications?: number;
  totalOffers?: number;
  activeListings?: number;
  monthlyEarnings?: number;
  completedJobs?: number;
}

export async function getDashboardStats(userType: string): Promise<DashboardStats> {
  try {
    if (USE_MOCK_API) {
      const response = await MockAPI.getDashboardStats(userType);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error(response.error || 'Failed to fetch dashboard stats');
    }

    const response = await apiClient.get<DashboardStats>(`/analytics/dashboard?userType=${userType}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch dashboard stats');
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    throw error;
  }
}

export default {
  // Properties
  getProperties,
  getPropertyById,

  // Offers
  getOffers,
  createOffer,
  updateOfferStatus,

  // Users
  getUserProfile,
  updateUserProfile,

  // Jobs
  getJobs,
  createJob,
  updateJobStatus,

  // Verification
  getVerificationReport,

  // Payments
  getPaymentMethods,
  processPayment,

  // Search
  search,

  // Auth
  login,
  signup,

  // Analytics
  getDashboardStats,
};
