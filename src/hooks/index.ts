'use client';

import { useState, useCallback } from 'react';
export {
  useBuyer,
  useRenter,
  useLandlord,
  useAgent,
  useIsUserTypeSelected,
  useUserTypeLabel,
  useUserTypeColor,
} from './useUserType';

// Mock hook for authentication
export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      // Mock login
      setUser({ id: '1', email, userType: 'buyer' });
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return { user, loading, login, logout };
};

// Mock hook for property search
export const usePropertySearch = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async (criteria: any) => {
    setLoading(true);
    try {
      // Mock search results
      const mockProperties = [
        {
          id: '1',
          title: 'Lavington Apartment',
          location: 'Lavington, Nairobi',
          price: 16500000,
          beds: 2,
          baths: 2,
          sqft: 1200,
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ8Pkzazx5qk_LmEm1hu3EzC8OG-_C-fGX_qXBlm-oZw_Bv0eu-Pg8isyTYLMwRLy1CAAY_BuFKOiruZtkUqtxSiqRvttJFLH_xdaxbDLyt5bvrnrBUjINZPnMqJWUPpYbmx_coqrqFP4f0db6hTwETg96bfrWGbLR6_rVn7a03uwLOsOal3s1sWNYKHgDS-Tj_wQ_LwFJ4SXvH2itV9-OVKOu7Sr1yrcjLKjAGd8qU7Tf7J43djd5Bxr8e9FPM8YA3qWBJ3F-48Pj',
          fraudScore: 0.08,
          areaScore: 88,
        },
      ];
      setProperties(mockProperties);
    } finally {
      setLoading(false);
    }
  }, []);

  return { properties, loading, search };
};

// Mock hook for rent calculation
export const useRentCalculator = () => {
  const calculate = useCallback((monthlyIncome: number, rentPrice: number, location: string) => {
    // Mock calculation
    const commute = 7120;
    const utilities = 8500;
    const maintenance = 11000;
    const total = rentPrice + commute + utilities + maintenance;

    return {
      rent: rentPrice,
      commute,
      utilities,
      maintenance,
      total,
      affordabilityRatio: total / monthlyIncome,
      warning: total > monthlyIncome * 0.35,
    };
  }, []);

  return { calculate };
};
