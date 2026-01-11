'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, Users, Calendar, Settings, LogOut, FileText, UserCircle } from 'lucide-react';
import clsx from 'clsx';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!user) return null;

  const adminLinks = [
    { name: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'Data Pasien', href: '/dashboard/admin/patients', icon: Users },
    { name: 'Jadwal & Hasil', href: '/dashboard/admin/appointments', icon: Calendar },
  ];

  const patientLinks = [
    { name: 'Dashboard', href: '/dashboard/patient', icon: LayoutDashboard },
    { name: 'Buat Janji', href: '/dashboard/patient/book', icon: Calendar },
    { name: 'Riwayat & Hasil', href: '/dashboard/patient/history', icon: FileText },
    { name: 'Profil Saya', href: '/dashboard/patient/profile', icon: UserCircle },
  ];

  const links = user.role === 'ADMIN' ? adminLinks : patientLinks;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-xl fixed h-full z-40 hidden md:flex flex-col pt-[100px]">
        <div className="px-6 py-4">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Menu Utama</div>
          <nav className="space-y-2">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={clsx(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors",
                    isActive 
                      ? "bg-navy text-white shadow-md shadow-navy/20" 
                      : "text-gray-600 hover:bg-gray-50 hover:text-navy"
                  )}
                >
                  <Icon size={18} className="mr-3" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto px-6 py-6 border-t border-gray-100">
           <button
            onClick={logout}
            className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-600 rounded-xl hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} className="mr-3" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8 min-h-screen">
        {children}
      </main>
    </div>
  );
}
