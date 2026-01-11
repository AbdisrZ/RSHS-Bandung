'use client';

import React, { createContext, useContext, useState } from 'react';
import { User, Role } from '../lib/types';
import { useHospitalData } from './HospitalContext';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: Role) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const { users } = useHospitalData();
  const router = useRouter();

  const login = (email: string, role: Role) => {
    // Simple Mock Login Logic
    // In real app: Verify password hash
    
    // 1. Admin Login (Hardcoded)
    if (role === 'ADMIN' && email === 'admin@rshs.or.id') {
      const admin = users.find(u => u.role === 'ADMIN');
      if (admin) {
        setUser(admin);
        router.push('/dashboard/admin');
        return true;
      }
    }

    // 2. Patient Login
    if (role === 'PATIENT') {
      // Check for specific demo email first or any matching email
      const patient = users.find(u => u.email === email && u.role === 'PATIENT');
      if (patient) {
        setUser(patient);
        router.push('/dashboard/patient');
        return true;
      }
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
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
