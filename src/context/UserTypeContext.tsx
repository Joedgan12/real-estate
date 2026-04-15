'use client';

import React, { createContext, useContext, useState } from 'react';

type UserType = 'buyer' | 'renter' | 'landlord' | 'agent' | null;

interface UserTypeContextType {
  userType: UserType;
  setUserType: (type: UserType) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
}

const UserTypeContext = createContext<UserTypeContextType | undefined>(undefined);

export const UserTypeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userType, setUserType] = useState<UserType>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <UserTypeContext.Provider value={{ userType, setUserType, isAuthenticated, setIsAuthenticated }}>
      {children}
    </UserTypeContext.Provider>
  );
};

export const useUserType = () => {
  const context = useContext(UserTypeContext);
  if (context === undefined) {
    throw new Error('useUserType must be used within UserTypeProvider');
  }
  return context;
};
