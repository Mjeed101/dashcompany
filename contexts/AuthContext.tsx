'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  uuid: string;
  odooId: number;
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  countryCode: string | null;
  active: boolean;
  lastLoginAt: string;
  lastLoginIp: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  user: User | null;
  login: (userData: any) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = (userData: any) => {
    const authUser: User = {
      id: userData.id,
      uuid: userData.uuid,
      odooId: userData.odooId,
      firstName: userData.firstName,
      lastName: userData.lastName,
      mobile: userData.mobile,
      email: userData.email,
      countryCode: userData.countryCode,
      active: userData.active,
      lastLoginAt: userData.lastLoginAt,
      lastLoginIp: userData.lastLoginIp,
      createdAt: userData.createdAt,
      updatedAt: userData.updatedAt,
    };

    setUser(authUser);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(authUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    localStorage.removeItem('auth_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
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
