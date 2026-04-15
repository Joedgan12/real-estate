// API Client Configuration
// Handles switching between mock and real API endpoints

export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retryAttempts: number;
  useCache: boolean;
}

// Get config from environment
export const getApiConfig = (): ApiConfig => {
  return {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
    timeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10),
    retryAttempts: parseInt(process.env.NEXT_PUBLIC_API_RETRY_ATTEMPTS || '3', 10),
    useCache: process.env.NEXT_PUBLIC_API_USE_CACHE !== 'false',
  };
};

// API Request/Response Types
export interface ApiRequest {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  endpoint: string;
  data?: Record<string, any>;
  headers?: Record<string, string>;
  timeout?: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
  status: number;
  timestamp: string;
}

// Cache storage (simple in-memory, can be enhanced with localStorage)
class ApiCache {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private readonly TTL = 5 * 60 * 1000; // 5 minutes

  get(key: string): any | null {
    const cached = this.cache.get(key);
    if (!cached) return null;

    if (Date.now() - cached.timestamp > this.TTL) {
      this.cache.delete(key);
      return null;
    }

    return cached.data;
  }

  set(key: string, data: any): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  clear(): void {
    this.cache.clear();
  }

  invalidate(pattern: string): void {
    const keys = Array.from(this.cache.keys());
    keys.forEach((key) => {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    });
  }
}

export const apiCache = new ApiCache();

// Token Management
export const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
};

export const setAuthToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
};

export const clearAuthToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
};

const CSRF_COOKIE_NAME = process.env.NEXT_PUBLIC_CSRF_COOKIE_NAME || 'csrf_token';
const CSRF_HEADER_NAME = process.env.NEXT_PUBLIC_CSRF_HEADER_NAME || 'x-csrf-token';

const getCookieValue = (cookieName: string): string | null => {
  if (typeof document === 'undefined') return null;

  const cookies = document.cookie.split(';').map((cookie) => cookie.trim());
  const cookie = cookies.find((entry) => entry.startsWith(`${cookieName}=`));
  if (!cookie) return null;

  const value = cookie.substring(cookieName.length + 1);
  return value ? decodeURIComponent(value) : null;
};

// Main API Client
export class ApiClient {
  private config: ApiConfig;
  private requestInterceptors: ((req: ApiRequest) => ApiRequest)[] = [];
  private responseInterceptors: ((res: ApiResponse) => ApiResponse)[] = [];

  constructor(config?: Partial<ApiConfig>) {
    this.config = { ...getApiConfig(), ...config };
  }

  // Add request interceptor
  addRequestInterceptor(interceptor: (req: ApiRequest) => ApiRequest): void {
    this.requestInterceptors.push(interceptor);
  }

  // Add response interceptor
  addResponseInterceptor(interceptor: (res: ApiResponse) => ApiResponse): void {
    this.responseInterceptors.push(interceptor);
  }

  // Apply interceptors
  private applyRequestInterceptors(req: ApiRequest): ApiRequest {
    return this.requestInterceptors.reduce((request, interceptor) => interceptor(request), req);
  }

  private applyResponseInterceptors(res: ApiResponse): ApiResponse {
    return this.responseInterceptors.reduce((response, interceptor) => interceptor(response), res);
  }

  // Main request method with retry
  async request<T = any>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
    endpoint: string,
    data?: Record<string, any>,
    headers: Record<string, string> = {}
  ): Promise<ApiResponse<T>> {
    let request: ApiRequest = {
      method,
      endpoint,
      data,
      headers,
      timeout: this.config.timeout,
    };

    // Apply request interceptors
    request = this.applyRequestInterceptors(request);

    // Check cache for GET requests
    if (method === 'GET' && this.config.useCache) {
      const cached = apiCache.get(`${method}:${endpoint}`);
      if (cached) {
        return { ...cached, status: 200, timestamp: new Date().toISOString() };
      }
    }

    // Retry logic
    let lastError: Error | null = null;
    for (let attempt = 0; attempt < this.config.retryAttempts; attempt++) {
      try {
        const response = await this.executeRequest<T>(request);
        const finalResponse = this.applyResponseInterceptors(response);

        // Cache successful GET requests
        if (method === 'GET' && response.success && this.config.useCache) {
          apiCache.set(`${method}:${endpoint}`, finalResponse);
        }

        return finalResponse;
      } catch (error) {
        lastError = error as Error;
        if (attempt < this.config.retryAttempts - 1) {
          // Exponential backoff
          await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        }
      }
    }

    return {
      success: false,
      error: {
        code: 'REQUEST_FAILED',
        message: lastError?.message || 'Request failed after retries',
      },
      status: 500,
      timestamp: new Date().toISOString(),
    };
  }

  // Execute individual request
  private async executeRequest<T = any>(request: ApiRequest): Promise<ApiResponse<T>> {
    const url = `${this.config.baseUrl}${request.endpoint}`;

    const fetchOptions: RequestInit = {
      method: request.method,
      headers: {
        'Content-Type': 'application/json',
        ...request.headers,
      },
      signal: AbortSignal.timeout(request.timeout || this.config.timeout),
    };

    // Add auth token if available
    const token = getAuthToken();
    if (token) {
      fetchOptions.headers = {
        ...fetchOptions.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    // Send CSRF token for mutating requests.
    if (request.method !== 'GET' && request.method !== 'DELETE') {
      const csrfToken = getCookieValue(CSRF_COOKIE_NAME);
      if (csrfToken) {
        fetchOptions.headers = {
          ...fetchOptions.headers,
          [CSRF_HEADER_NAME]: csrfToken,
        };
      }
    }

    if (request.data && (request.method !== 'GET' && request.method !== 'DELETE')) {
      fetchOptions.body = JSON.stringify(request.data);
    }

    try {
      const response = await fetch(url, fetchOptions);

      const contentType = response.headers.get('content-type');
      let responseData: any;

      if (contentType?.includes('application/json')) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      // Handle 401 Unauthorized
      if (response.status === 401) {
        clearAuthToken();
        // Could trigger re-login flow here
      }

      return {
        success: response.ok,
        data: responseData.data || responseData,
        error: !response.ok ? responseData.error : undefined,
        status: response.status,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('fetch')) {
        return {
          success: false,
          error: {
            code: 'NETWORK_ERROR',
            message: 'Failed to connect to server. Check your connection.',
          },
          status: 0,
          timestamp: new Date().toISOString(),
        };
      }

      throw error;
    }
  }

  // Convenience methods
  async get<T = any>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>('GET', endpoint, undefined, headers);
  }

  async post<T = any>(endpoint: string, data?: Record<string, any>, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>('POST', endpoint, data, headers);
  }

  async put<T = any>(endpoint: string, data?: Record<string, any>, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>('PUT', endpoint, data, headers);
  }

  async patch<T = any>(endpoint: string, data?: Record<string, any>, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>('PATCH', endpoint, data, headers);
  }

  async delete<T = any>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', endpoint, undefined, headers);
  }

  // Cache control
  clearCache(): void {
    apiCache.clear();
  }

  invalidateCache(pattern: string): void {
    apiCache.invalidate(pattern);
  }
}

// Global API client instance
export const apiClient = new ApiClient();

// Add default interceptors
apiClient.addRequestInterceptor((req) => {
  // Log requests in development
  if (process.env.NODE_ENV === 'development') {
    console.log(`[API] ${req.method} ${req.endpoint}`, req.data || '');
  }
  return req;
});

apiClient.addResponseInterceptor((res) => {
  // Log responses in development
  if (process.env.NODE_ENV === 'development' && !res.success) {
    console.error(`[API] Error: ${res.error?.code} - ${res.error?.message}`);
  }
  return res;
});
