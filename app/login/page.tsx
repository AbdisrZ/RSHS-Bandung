'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'PATIENT'>('PATIENT');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (login(email, role)) {
      // Redirect handled in context
    } else {
      setError('Email tidak ditemukan atau role salah. Coba: admin@rshs.or.id (Admin) atau patient@demo.com (Pasien)');
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-navy">
            Login Sistem RS
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Masuk untuk mengakses layanan digital
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="flex gap-4 mb-6">
            <button
              type="button"
              onClick={() => setRole('PATIENT')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                role === 'PATIENT' ? 'bg-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Pasien
            </button>
            <button
              type="button"
              onClick={() => setRole('ADMIN')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                role === 'ADMIN' ? 'bg-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Admin
            </button>
          </div>

          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-navy focus:border-navy focus:z-10 sm:text-sm"
                placeholder="Alamat Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-white bg-navy hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy transition-colors"
            >
              Masuk
            </button>
          </div>

          {role === 'PATIENT' && (
            <div className="text-sm text-center">
              <span className="text-gray-600">Belum punya akun? </span>
              <Link href="/register" className="font-medium text-navy hover:text-black">
                Daftar sekarang
              </Link>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400 text-center">
            <p>Demo Credentials:</p>
            <p>Admin: admin@rshs.or.id</p>
            <p>Pasien: patient@demo.com</p>
          </div>
        </form>
      </div>
    </div>
  );
}
