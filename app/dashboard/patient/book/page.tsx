'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useHospitalData } from '@/context/HospitalContext';
import { DOCTORS } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';

export default function BookAppointmentPage() {
  const { user } = useAuth();
  const { addAppointment } = useHospitalData();
  const router = useRouter();
  
  const [selectedDoctor, setSelectedDoctor] = useState(DOCTORS[0].name);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);

    const doctor = DOCTORS.find(d => d.name === selectedDoctor);

    setTimeout(() => {
      addAppointment({
        patientId: user.id,
        doctorName: selectedDoctor,
        specialist: doctor?.specialist || 'Umum',
        date: new Date(date).toISOString(),
        time,
        status: 'PENDING'
      });
      setIsSubmitting(false);
      router.push('/dashboard/patient');
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-navy mb-6">Buat Janji Temu Baru</h1>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Dokter Spesialis</label>
            <div className="grid grid-cols-1 gap-3">
              {DOCTORS.map((doc) => (
                <div 
                  key={doc.name}
                  onClick={() => setSelectedDoctor(doc.name)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedDoctor === doc.name 
                      ? 'border-navy bg-navy/5 ring-1 ring-navy' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div>
                    <p className="font-bold text-gray-900">{doc.name}</p>
                    <p className="text-sm text-gray-500">{doc.specialist}</p>
                  </div>
                  {selectedDoctor === doc.name && (
                    <div className="h-4 w-4 bg-navy rounded-full"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center"><CalendarIcon size={16} className="mr-2"/> Tanggal Rencana</span>
              </label>
              <input 
                type="date"
                required
                className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20"
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center"><Clock size={16} className="mr-2"/> Jam Kunjungan</span>
              </label>
              <select 
                required
                className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20"
                onChange={(e) => setTime(e.target.value)}
              >
                <option value="">Pilih Jam</option>
                <option value="08:00">08:00 - 09:00</option>
                <option value="09:00">09:00 - 10:00</option>
                <option value="10:00">10:00 - 11:00</option>
                <option value="11:00">11:00 - 12:00</option>
                <option value="13:00">13:00 - 14:00</option>
                <option value="14:00">14:00 - 15:00</option>
                <option value="15:00">15:00 - 16:00</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-navy text-white py-4 rounded-xl font-bold hover:bg-black transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Memproses...' : 'Konfirmasi Janji Temu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
