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

  // Restore from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('authUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to restore user from localStorage', e);
      }
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { user: apiUser } = await apiService.login(email, password);
      const loginUser: User = {
        id: apiUser.id.toString(),
        email: apiUser.email,
        name: apiUser.name,
        userType: apiUser.userType,
        kycVerified: apiUser.kycStatus === 'verified',
      };
      setUser(loginUser);
      localStorage.setItem('authUser', JSON.stringify(loginUser));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { user: apiUser } = await apiService.signup(email, password, 'buyer');
      const newUser: User = {
        id: apiUser.id.toString(),
        email: apiUser.email,
        name: apiUser.name,
        userType: apiUser.userType,
        kycVerified: apiUser.kycStatus === 'verified',
      };
      setUser(newUser);
      localStorage.setItem('authUser', JSON.stringify(newUser));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('authUser');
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
