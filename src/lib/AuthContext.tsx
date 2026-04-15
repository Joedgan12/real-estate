'use client';

import React, { createContext, useState, useCallback, useContext, ReactNode, useEffect } from 'react';
import * as apiService from '@/services/api';

interface User {
  id: string;
  email: string;
  name: string;
  userType: 'buyer' | 'renter' | 'landlord' | 'agent' | 'service_provider' | 'admin';
  kycVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const mapApiUserToUser = useCallback((apiUser: apiService.User): User => {
    return {
      id: apiUser.id.toString(),
      email: apiUser.email,
      name: apiUser.name,
      userType: apiUser.userType,
      kycVerified: apiUser.kycStatus === 'verified',
    };
  }, []);

  // Restore session from token and backend user profile.
  useEffect(() => {
    let mounted = true;

    const restoreSession = async () => {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        return;
      }

      setIsLoading(true);
      try {
        const apiUser = await apiService.getCurrentUser();
        if (!mounted) {
          return;
        }

        if (!apiUser) {
          setUser(null);
          await apiService.logout();
          return;
        }

        setUser(mapApiUserToUser(apiUser));
      } catch (e) {
        if (mounted) {
          setUser(null);
        }
        await apiService.logout();
        console.error('Failed to restore user session', e);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    void restoreSession();

    return () => {
      mounted = false;
    };
  }, [mapApiUserToUser]);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { user: apiUser } = await apiService.login(email, password);
      setUser(mapApiUserToUser(apiUser));
    } finally {
      setIsLoading(false);
    }
  }, [mapApiUserToUser]);

  const signup = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { user: apiUser } = await apiService.signup(email, password, 'buyer');
      setUser(mapApiUserToUser(apiUser));
    } finally {
      setIsLoading(false);
    }
  }, [mapApiUserToUser]);

  const logout = useCallback(() => {
    setUser(null);
    void apiService.logout();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
