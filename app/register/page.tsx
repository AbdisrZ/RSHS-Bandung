'use client';

import React, { useState } from 'react';
import { useHospitalData } from '@/context/HospitalContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    birthDate: ''
  });
  const { registerPatient } = useHospitalData();
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Register the user
    registerPatient(formData);
    
    // Auto login
    login(formData.email, 'PATIENT');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-navy">
            Pendaftaran Pasien Baru
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Lengkapi data diri Anda untuk membuat akun
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Nama Lengkap</label>
              <input
                name="name"
                type="text"
                required
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-navy focus:border-navy"
                placeholder="Sesuai KTP"
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                name="email"
                type="email"
                required
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-navy focus:border-navy"
                placeholder="email@contoh.com"
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Nomor Telepon</label>
              <input
                name="phone"
                type="tel"
                required
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-navy focus:border-navy"
                placeholder="0812..."
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Tanggal Lahir</label>
              <input
                name="birthDate"
                type="date"
                required
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-navy focus:border-navy"
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Alamat</label>
              <textarea
                name="address"
                rows={3}
                required
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-navy focus:border-navy"
                placeholder="Alamat lengkap..."
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-white bg-navy hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy transition-colors"
          >
            Daftar Akun
          </button>

          <div className="text-sm text-center">
            <span className="text-gray-600">Sudah punya akun? </span>
            <Link href="/login" className="font-medium text-navy hover:text-black">
              Login di sini
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
