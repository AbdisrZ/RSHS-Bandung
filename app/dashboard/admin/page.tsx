'use client';

import React from 'react';
import { useHospitalData } from '@/context/HospitalContext';
import { Users, Calendar, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const { users, appointments } = useHospitalData();

  const stats = [
    { label: 'Total Pasien', value: users.filter(u => u.role === 'PATIENT').length, icon: Users, color: 'bg-blue-500' },
    { label: 'Total Janji Temu', value: appointments.length, icon: Calendar, color: 'bg-green-500' },
    { label: 'Menunggu Konfirmasi', value: appointments.filter(a => a.status === 'PENDING').length, icon: Activity, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-navy">Dashboard Admin</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
              <div className={`p-4 rounded-xl text-white mr-4 ${stat.color}`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-navy">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-navy mb-4">Aktivitas Terkini</h2>
        <div className="space-y-4">
          {appointments.slice(0, 5).map((apt) => (
            <div key={apt.id} className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 last:pb-0">
              <div>
                <p className="font-medium text-gray-900">{apt.patientName}</p>
                <p className="text-sm text-gray-500">Mendaftar ke {apt.doctorName}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                apt.status === 'PENDING' ? 'bg-orange-100 text-orange-600' :
                apt.status === 'CONFIRMED' ? 'bg-blue-100 text-blue-600' :
                apt.status === 'COMPLETED' ? 'bg-green-100 text-green-600' :
                'bg-red-100 text-red-600'
              }`}>
                {apt.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
