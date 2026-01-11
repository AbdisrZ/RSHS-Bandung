'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Clock, User, LogOut, Microscope } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  const menuItems = [
    { name: 'Beranda', href: '/' },
    { name: 'Tentang Kami', href: '/tentang-kami' },
    { name: 'Pelayanan', href: '/pelayanan' },
    { name: 'Jadwal Dokter', href: '/jadwal-dokter' },
    { name: 'Fasilitas', href: '/fasilitas' },
    { name: 'Kontak', href: '/kontak' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-navy text-white py-2 px-4 text-sm hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center"><Phone size={14} className="mr-2" /> (022) 2034953</span>
            <span className="flex items-center"><Clock size={14} className="mr-2" /> IGD 24 Jam</span>
            <span className="border-l border-white/30 pl-4 ml-2">Made by Abdisr - 411231090</span>
          </div>
          <div>RSUP Dr. Hasan Sadikin Bandung</div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Microscope className="mr-3 text-navy" size={32} />
          <div className="text-2xl font-bold text-navy">RSHS <span className="text-black">Bandung</span></div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 font-medium items-center">
          {menuItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="text-gray-700 hover:text-navy transition-colors"
            >
              {item.name}
            </Link>
          ))}
          
          {/* Auth Buttons */}
          <div className="ml-4 border-l pl-6 border-gray-200 flex items-center gap-3">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-4">
                <Link 
                  href={user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/patient'}
                  className="flex items-center gap-2 text-navy font-bold hover:text-black"
                >
                  <User size={18} />
                  Hi, {user.name.split(' ')[0]}
                </Link>
                <button 
                  onClick={logout}
                  className="text-gray-500 hover:text-red-600"
                  title="Keluar"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link 
                href="/login" 
                className="bg-navy text-white px-5 py-2 rounded-full font-bold hover:bg-black transition-all text-sm"
              >
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-navy">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-4">
          {menuItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="block text-gray-700 hover:text-navy font-medium"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-100">
             {isAuthenticated && user ? (
              <>
                <Link 
                  href={user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/patient'}
                  className="block text-navy font-bold mb-2"
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <button 
                  onClick={() => { logout(); setIsOpen(false); }}
                  className="block text-red-600 font-medium"
                >
                  Keluar
                </button>
              </>
            ) : (
              <Link 
                href="/login" 
                className="block text-center bg-navy text-white px-5 py-3 rounded-xl font-bold hover:bg-black transition-all"
                onClick={() => setIsOpen(false)}
              >
                Login / Daftar
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
