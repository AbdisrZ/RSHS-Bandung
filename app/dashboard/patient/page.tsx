'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useHospitalData } from '@/context/HospitalContext';
import { Activity, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

export default function PatientDashboard() {
  const { user } = useAuth();
  const { getPatientAppointments } = useHospitalData();

  if (!user) return null;

  const myAppointments = getPatientAppointments(user.id);
  const nextAppointment = myAppointments.find(a => 
    (a.status === 'PENDING' || a.status === 'CONFIRMED') && 
    new Date(a.date) >= new Date()
  );

  return (
    <div className="space-y-8">
      <div className="bg-navy rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Halo, {user.name}</h1>
          <p className="text-blue-200">Selamat datang di portal pasien RSHS.</p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 skew-x-12 transform translate-x-12"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Next Appointment Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-navy flex items-center">
              <Calendar className="mr-2" size={20} /> Jadwal Berikutnya
            </h2>
            {nextAppointment && (
              <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-bold">
                {nextAppointment.status}
              </span>
            )}
          </div>
          
          {nextAppointment ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Dokter</p>
                <p className="font-medium text-lg">{nextAppointment.doctorName}</p>
                <p className="text-sm text-gray-600">{nextAppointment.specialist}</p>
              </div>
              <div className="flex gap-4">
                <div className="flex-1 bg-gray-50 p-3 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">Tanggal</p>
                  <p className="font-semibold">{format(new Date(nextAppointment.date), 'dd MMM yyyy')}</p>
                </div>
                <div className="flex-1 bg-gray-50 p-3 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">Jam</p>
                  <p className="font-semibold">{nextAppointment.time}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">Tidak ada jadwal kunjungan mendatang.</p>
              <Link href="/dashboard/patient/book" className="inline-block text-navy font-semibold hover:underline">
                Buat Janji Baru &rarr;
              </Link>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <h2 className="text-lg font-bold text-navy mb-6 flex items-center">
              <Activity className="mr-2" size={20} /> Aksi Cepat
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <Link 
                href="/dashboard/patient/book"
                className="flex flex-col items-center justify-center p-6 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors text-center"
              >
                <Calendar size={32} className="text-navy mb-2" />
                <span className="font-bold text-navy text-sm">Buat Janji Temu</span>
              </Link>
              <Link 
                href="/dashboard/patient/history"
                className="flex flex-col items-center justify-center p-6 bg-green-50 hover:bg-green-100 rounded-xl transition-colors text-center"
              >
                <Clock size={32} className="text-green-700 mb-2" />
                <span className="font-bold text-green-700 text-sm">Lihat Riwayat</span>
              </Link>
            </div>
        </div>
      </div>
    </div>
  );
}
