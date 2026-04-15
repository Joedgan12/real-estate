// Real API Service Layer
// All calls go directly to configured backend APIs.

import { apiClient, ApiResponse as ClientApiResponse, setAuthToken, clearAuthToken } from '@/lib/api-client';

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

export interface PaymentMethod {
  id: string;
  type: 'mpesa' | 'bank' | 'card';
  name: string;
  isDefault: boolean;
  lastUsed?: string;
}

export interface SearchResult {
  type: 'property' | 'agent' | 'service_provider';
  id: number;
  title: string;
  description?: string;
  rating?: number;
}

export interface DashboardStats {
  totalViews?: number;
  totalApplications?: number;
  totalOffers?: number;
  activeListings?: number;
  monthlyEarnings?: number;
  completedJobs?: number;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface SignupPayload {
  email: string;
  password: string;
  name: string;
  userType: User['userType'];
}

function getErrorMessage(error: ClientApiResponse['error'], fallback: string): string {
  if (!error) {
    return fallback;
  }

  if (typeof error === 'string') {
    return error;
  }

  return error.message || fallback;
}

function requireData<T>(response: ClientApiResponse<T>, fallback: string): T {
  if (response.success && response.data !== undefined) {
    return response.data;
  }

  throw new Error(getErrorMessage(response.error, fallback));
}

function buildQuery(filters: Record<string, string | number | undefined>): string {
  const query = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, String(value));
    }
  });

  const queryString = query.toString();
  return queryString ? `?${queryString}` : '';
}

export async function getProperties(filters?: {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  type?: string;
}): Promise<Property[]> {
  try {
    const query = buildQuery({
      location: filters?.location,
      minPrice: filters?.minPrice,
      maxPrice: filters?.maxPrice,
      beds: filters?.beds,
      type: filters?.type,
    });

    const response = await apiClient.get<Property[]>(`/properties${query}`);
    return requireData(response, 'Failed to fetch properties');
  } catch (error) {
    console.error('Error fetching properties:', error);
    throw error;
  }
}

export async function getPropertyById(id: number): Promise<Property | null> {
  try {
    const response = await apiClient.get<Property>(`/properties/${id}`);

    if (response.status === 404) {
      return null;
    }

    return requireData(response, 'Failed to fetch property');
  } catch (error) {
    console.error(`Error fetching property ${id}:`, error);
    throw error;
  }
}

export async function getOffers(buyerId: number): Promise<Offer[]> {
  try {
    const response = await apiClient.get<Offer[]>(`/offers${buildQuery({ buyerId })}`);
    return requireData(response, 'Failed to fetch offers');
  } catch (error) {
    console.error('Error fetching offers:', error);
    throw error;
  }
}

export async function createOffer(offer: Omit<Offer, 'id' | 'createdAt'>): Promise<Offer> {
  try {
    const response = await apiClient.post<Offer>('/offers', offer);
    return requireData(response, 'Failed to create offer');
  } catch (error) {
    console.error('Error creating offer:', error);
    throw error;
  }
}

export async function updateOfferStatus(offerId: number, status: Offer['status']): Promise<Offer | null> {
  try {
    const response = await apiClient.patch<Offer>(`/offers/${offerId}`, { status });

    if (response.status === 404) {
      return null;
    }

    return requireData(response, 'Failed to update offer');
  } catch (error) {
    console.error(`Error updating offer ${offerId}:`, error);
    throw error;
  }
}

export async function getUserProfile(userId: number): Promise<User | null> {
  try {
    const response = await apiClient.get<User>(`/users/${userId}`);

    if (response.status === 404) {
      return null;
    }

    return requireData(response, 'Failed to fetch user profile');
  } catch (error) {
    console.error(`Error fetching user profile ${userId}:`, error);
    throw error;
  }
}

export async function updateUserProfile(userId: number, updates: Partial<User>): Promise<User | null> {
  try {
    const response = await apiClient.put<User>(`/users/${userId}`, updates as Record<string, unknown>);

    if (response.status === 404) {
      return null;
    }

    return requireData(response, 'Failed to update user profile');
  } catch (error) {
    console.error(`Error updating user profile ${userId}:`, error);
    throw error;
  }
}

export async function getJobs(serviceProviderId?: number, clientId?: number): Promise<Job[]> {
  try {
    const query = buildQuery({ serviceProviderId, clientId });
    const response = await apiClient.get<Job[]>(`/jobs${query}`);
    return requireData(response, 'Failed to fetch jobs');
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
}

export async function createJob(job: Omit<Job, 'id'>): Promise<Job> {
  try {
    const response = await apiClient.post<Job>('/jobs', job as Record<string, unknown>);
    return requireData(response, 'Failed to create job');
  } catch (error) {
    console.error('Error creating job:', error);
    throw error;
  }
}

export async function updateJobStatus(jobId: number, status: Job['status']): Promise<Job | null> {
  try {
    const response = await apiClient.patch<Job>(`/jobs/${jobId}`, { status });

    if (response.status === 404) {
      return null;
    }

    return requireData(response, 'Failed to update job');
  } catch (error) {
    console.error(`Error updating job ${jobId}:`, error);
    throw error;
  }
}

export async function getVerificationReport(propertyId: number): Promise<VerificationReport> {
  try {
    const response = await apiClient.get<VerificationReport>(`/verification/${propertyId}`);
    return requireData(response, 'Failed to fetch verification report');
  } catch (error) {
    console.error(`Error fetching verification report for property ${propertyId}:`, error);
    throw error;
  }
}

export async function getPaymentMethods(userId: number): Promise<PaymentMethod[]> {
  try {
    const response = await apiClient.get<PaymentMethod[]>(`/users/${userId}/payment-methods`);
    return requireData(response, 'Failed to fetch payment methods');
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
    const response = await apiClient.post<{
      transactionId: string;
      status: 'pending' | 'completed' | 'failed';
      amount: number;
      timestamp: string;
    }>('/payments', {
      amount,
      paymentMethodId,
      description,
    });

    return requireData(response, 'Payment failed');
  } catch (error) {
    console.error('Error processing payment:', error);
    throw error;
  }
}

export async function search(query: string): Promise<SearchResult[]> {
  try {
    const response = await apiClient.get<SearchResult[]>(`/search${buildQuery({ q: query })}`);
    return requireData(response, 'Search failed');
  } catch (error) {
    console.error('Error searching:', error);
    throw error;
  }
}

export function login(email: string, password: string): Promise<{ token: string; user: User }>;
export function login(credentials: LoginCredentials): Promise<{ token: string; user: User }>;
export async function login(
  emailOrCredentials: string | LoginCredentials,
  password?: string
): Promise<{ token: string; user: User }> {
  try {
    const payload: LoginCredentials =
      typeof emailOrCredentials === 'string'
        ? { email: emailOrCredentials, password: password || '' }
        : emailOrCredentials;

    if (!payload.email || !payload.password) {
      throw new Error('Email and password are required');
    }

    const response = await apiClient.post<{ token: string; user: User }>(
      '/auth/login',
      payload as unknown as Record<string, unknown>
    );

    const result = requireData(response, 'Login failed');
    setAuthToken(result.token);
    return result;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
}

export function signup(email: string, password: string, userType: User['userType'], name?: string): Promise<{ token: string; user: User }>;
export function signup(data: SignupPayload): Promise<{ token: string; user: User }>;
export async function signup(
  emailOrPayload: string | SignupPayload,
  password?: string,
  userType?: User['userType'],
  name?: string
): Promise<{ token: string; user: User }> {
  try {
    const payload: SignupPayload =
      typeof emailOrPayload === 'string'
        ? {
            email: emailOrPayload,
            password: password || '',
            userType: userType || 'buyer',
            name: name || emailOrPayload.split('@')[0],
          }
        : emailOrPayload;

    if (!payload.email || !payload.password || !payload.userType || !payload.name) {
      throw new Error('Signup requires email, password, name, and user type');
    }

    const response = await apiClient.post<{ token: string; user: User }>(
      '/auth/signup',
      payload as unknown as Record<string, unknown>
    );

    const result = requireData(response, 'Signup failed');
    setAuthToken(result.token);
    return result;
  } catch (error) {
    console.error('Error signing up:', error);
    throw error;
  }
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const response = await apiClient.get<User>('/auth/me');

    if (response.status === 401) {
      clearAuthToken();
      return null;
    }

    return requireData(response, 'Failed to fetch current user');
  } catch (error) {
    console.error('Error fetching current user:', error);
    return null;
  }
}

export async function logout(): Promise<void> {
  try {
    await apiClient.post('/auth/logout', {});
  } catch (error) {
    console.warn('Logout endpoint failed, clearing token locally:', error);
  } finally {
    clearAuthToken();
  }
}

export async function getDashboardStats(userType: string): Promise<DashboardStats> {
  try {
    const response = await apiClient.get<DashboardStats>(`/analytics/dashboard${buildQuery({ userType })}`);
    return requireData(response, 'Failed to fetch dashboard stats');
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    throw error;
  }
}

export default {
  getProperties,
  getPropertyById,
  getOffers,
  createOffer,
  updateOfferStatus,
  getUserProfile,
  updateUserProfile,
  getJobs,
  createJob,
  updateJobStatus,
  getVerificationReport,
  getPaymentMethods,
  processPayment,
  search,
  login,
  signup,
  getCurrentUser,
  logout,
  getDashboardStats,
};