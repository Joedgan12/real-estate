'use client';

import { useUserType } from '@/context/UserTypeContext';

export const useBuyer = () => {
  const { userType, isAuthenticated } = useUserType();
  return {
    isBuyer: userType === 'buyer',
    isAuthenticated: isAuthenticated && userType === 'buyer',
  };
};

export const useRenter = () => {
  const { userType, isAuthenticated } = useUserType();
  return {
    isRenter: userType === 'renter',
    isAuthenticated: isAuthenticated && userType === 'renter',
  };
};

export const useLandlord = () => {
  const { userType, isAuthenticated } = useUserType();
  return {
    isLandlord: userType === 'landlord',
    isAuthenticated: isAuthenticated && userType === 'landlord',
  };
};

export const useAgent = () => {
  const { userType, isAuthenticated } = useUserType();
  return {
    isAgent: userType === 'agent',
    isAuthenticated: isAuthenticated && userType === 'agent',
  };
};

export const useIsUserTypeSelected = () => {
  const { userType } = useUserType();
  return userType !== null;
};

export const useUserTypeLabel = () => {
  const { userType } = useUserType();

  const labels = {
    buyer: 'Home Buyer',
    renter: 'Renter',
    landlord: 'Landlord',
    agent: 'Real Estate Agent',
  };

  return userType ? labels[userType] : 'User';
};

export const useUserTypeColor = () => {
  const { userType } = useUserType();

  const colors = {
    buyer: {
      primary: 'blue',
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
    },
    renter: {
      primary: 'green',
      bg: 'bg-green-50',
      text: 'text-green-700',
      border: 'border-green-200',
    },
    landlord: {
      primary: 'orange',
      bg: 'bg-orange-50',
      text: 'text-orange-700',
      border: 'border-orange-200',
    },
    agent: {
      primary: 'purple',
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      border: 'border-purple-200',
    },
  };

  return userType ? colors[userType] : colors.buyer;
};
