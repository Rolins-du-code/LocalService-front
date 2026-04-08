/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserType = 'client' | 'provider';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  userType: UserType;
  phone?: string;
  companyName?: string;
  services?: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, userType: UserType) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  userType: UserType;
  phone?: string;
  companyName?: string;
  services?: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string, userType: UserType) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock user data
    const mockUser: User = {
      id: '1',
      name: userType === 'provider' ? 'Jean Dupont' : 'Marie Martin',
      email,
      avatar: userType === 'provider' 
        ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
        : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      userType,
      phone: '+33 6 12 34 56 78',
      companyName: userType === 'provider' ? 'Services Pro' : undefined,
      services: userType === 'provider' ? ['Jardinage', 'Décoration'] : undefined,
    };

    setUser(mockUser);
    localStorage.setItem('currentUser', JSON.stringify(mockUser));
  };

  const signup = async (data: SignupData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      avatar: data.userType === 'provider'
        ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
        : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      userType: data.userType,
      phone: data.phone,
      companyName: data.companyName,
      services: data.services,
    };

    setUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}