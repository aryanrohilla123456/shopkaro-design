import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
  location?: string;
  businessInfo?: string;
  rating: number;
  reviewCount: number;
  isAdmin?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

interface RegisterData {
  name: string;
  email?: string;
  phone?: string;
  password: string;
  location?: string;
  businessInfo?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Mock login - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({
      id: '1',
      name: 'محمد احمدی',
      email: email,
      phone: '+93 700 123 456',
      location: 'کابل، افغانستان',
      rating: 4.8,
      reviewCount: 127,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
      isAdmin: true // Enable admin access for demo
    });
  };

  const register = async (data: RegisterData) => {
    // Mock registration - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({
      id: Math.random().toString(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      location: data.location,
      businessInfo: data.businessInfo,
      rating: 0,
      reviewCount: 0
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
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
