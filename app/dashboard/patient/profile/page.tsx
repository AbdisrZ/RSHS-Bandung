'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { UserCircle, MapPin, Phone, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-navy">Profil Saya</h1>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-navy h-32 w-full"></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6">
            <div className="w-32 h-32 bg-white rounded-full p-2 shadow-lg inline-block">
               <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                 <UserCircle size={80} />
               </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-navy">{user.name}</h2>
              <p className="text-gray-500">{user.email}</p>
              <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold mt-2">
                Pasien Terdaftar
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
               <div className="flex items-start">
                  <Phone className="text-gray-400 mr-3 mt-1" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Nomor Telepon</p>
                    <p className="font-medium">{user.phone || '-'}</p>
                  </div>
               </div>
               <div className="flex items-start">
                  <Calendar className="text-gray-400 mr-3 mt-1" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Tanggal Lahir</p>
                    <p className="font-medium">{user.birthDate ? format(new Date(user.birthDate), 'dd MMMM yyyy') : '-'}</p>
                  </div>
               </div>
               <div className="flex items-start md:col-span-2">
                  <MapPin className="text-gray-400 mr-3 mt-1" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Alamat Rumah</p>
                    <p className="font-medium">{user.address || '-'}</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
