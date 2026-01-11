'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Appointment } from '../lib/types';
import { generateMockData } from '../lib/mockData';

interface HospitalContextType {
  users: User[];
  appointments: Appointment[];
  loading: boolean;
  addAppointment: (apt: Omit<Appointment, 'id' | 'createdAt' | 'patientName'>) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  registerPatient: (user: Omit<User, 'id' | 'role' | 'registeredAt'>) => void;
  getPatientAppointments: (patientId: string) => Appointment[];
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
}

const HospitalContext = createContext<HospitalContextType | undefined>(undefined);

export function HospitalProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!initialized) {
      // Simulate fetching data
      const { users: mockUsers, appointments: mockAppointments } = generateMockData();
      setUsers(mockUsers);
      setAppointments(mockAppointments);
      setLoading(false);
      setInitialized(true);
    }
  }, [initialized]);

  const addAppointment = (aptData: Omit<Appointment, 'id' | 'createdAt' | 'patientName'>) => {
    const patient = users.find(u => u.id === aptData.patientId);
    const newApt: Appointment = {
      ...aptData,
      id: `apt-${Date.now()}`,
      createdAt: new Date().toISOString(),
      patientName: patient?.name || 'Unknown',
      status: 'PENDING'
    };
    setAppointments(prev => [newApt, ...prev]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === id ? { ...apt, ...updates } : apt
    ));
  };

  const registerPatient = (userData: Omit<User, 'id' | 'role' | 'registeredAt'>) => {
    const newUser: User = {
      ...userData,
      id: `patient-${Date.now()}`,
      role: 'PATIENT',
      registeredAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
    // Auto login would happen in AuthContext
  };

  const getPatientAppointments = (patientId: string) => {
    return appointments.filter(apt => apt.patientId === patientId).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(user => 
      user.id === id ? { ...user, ...updates } : user
    ));
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(user => user.id !== id));
    // Optionally delete appointments associated with user
    setAppointments(prev => prev.filter(apt => apt.patientId !== id));
  };

  return (
    <HospitalContext.Provider value={{ 
      users, 
      appointments, 
      loading, 
      addAppointment, 
      updateAppointment, 
      registerPatient,
      getPatientAppointments,
      updateUser,
      deleteUser
    }}>
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospitalData() {
  const context = useContext(HospitalContext);
  if (context === undefined) {
    throw new Error('useHospitalData must be used within a HospitalProvider');
  }
  return context;
}
