'use client';

import React, { useState } from 'react';
import { useHospitalData } from '@/context/HospitalContext';
import { Appointment } from '@/lib/types';
import { Search, ChevronLeft, ChevronRight, Edit, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function AppointmentsPage() {
  const { appointments, updateAppointment } = useHospitalData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [editingApt, setEditingApt] = useState<Appointment | null>(null);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredApts = appointments.filter(apt => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || apt.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredApts.length / itemsPerPage);
  const currentApts = filteredApts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApt) return;
    
    updateAppointment(editingApt.id, {
      date: editingApt.date,
      time: editingApt.time,
      status: editingApt.status,
      diagnosis: editingApt.diagnosis,
      notes: editingApt.notes
    });
    setEditingApt(null);
  };

  return (
    <div className="space-y-6 relative">
      <h1 className="text-2xl font-bold text-navy">Jadwal & Hasil Pemeriksaan</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari pasien atau dokter..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="ALL">Semua Status</option>
            <option value="PENDING">Menunggu</option>
            <option value="CONFIRMED">Dikonfirmasi</option>
            <option value="COMPLETED">Selesai</option>
            <option value="CANCELLED">Dibatalkan</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-medium">
              <tr>
                <th className="px-6 py-4">Pasien</th>
                <th className="px-6 py-4">Dokter</th>
                <th className="px-6 py-4">Jadwal</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {currentApts.map((apt) => (
                <tr key={apt.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-navy">{apt.patientName}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{apt.doctorName}</td>
                  <td className="px-6 py-4 text-gray-600">
                    {format(new Date(apt.date), 'dd MMM yyyy')} <br/>
                    <span className="text-xs text-gray-400">{apt.time} WIB</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        apt.status === 'PENDING' ? 'bg-orange-100 text-orange-600' :
                        apt.status === 'CONFIRMED' ? 'bg-blue-100 text-blue-600' :
                        apt.status === 'COMPLETED' ? 'bg-green-100 text-green-600' :
                        'bg-red-100 text-red-600'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => setEditingApt(apt)}
                      className="text-navy hover:text-blue-600 transition-colors"
                      title="Edit / Reschedule"
                    >
                      <Edit size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Halaman {currentPage} dari {totalPages}
          </p>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingApt && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-navy mb-4">Edit Appointment</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Tanggal</label>
                  <input 
                    type="date"
                    className="w-full mt-1 p-2 border rounded-lg"
                    value={format(new Date(editingApt.date), 'yyyy-MM-dd')}
                    onChange={(e) => setEditingApt({...editingApt, date: new Date(e.target.value).toISOString()})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Jam</label>
                  <input 
                    type="time"
                    className="w-full mt-1 p-2 border rounded-lg"
                    value={editingApt.time}
                    onChange={(e) => setEditingApt({...editingApt, time: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Status</label>
                <select 
                  className="w-full mt-1 p-2 border rounded-lg"
                  value={editingApt.status}
                  onChange={(e) => setEditingApt({...editingApt, status: e.target.value as any})}
                >
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="COMPLETED">COMPLETED (Terbitkan Hasil)</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>

              {editingApt.status === 'COMPLETED' && (
                <div className="space-y-4 border-t pt-4">
                   <p className="text-sm font-bold text-navy">Hasil Medis (Akan terlihat oleh pasien)</p>
                   <div>
                    <label className="text-sm font-medium text-gray-700">Diagnosa</label>
                    <input 
                      type="text"
                      className="w-full mt-1 p-2 border rounded-lg"
                      value={editingApt.diagnosis || ''}
                      onChange={(e) => setEditingApt({...editingApt, diagnosis: e.target.value})}
                      placeholder="Contoh: Infeksi Saluran Pernapasan"
                    />
                   </div>
                   <div>
                    <label className="text-sm font-medium text-gray-700">Catatan Dokter</label>
                    <textarea 
                      className="w-full mt-1 p-2 border rounded-lg"
                      rows={3}
                      value={editingApt.notes || ''}
                      onChange={(e) => setEditingApt({...editingApt, notes: e.target.value})}
                      placeholder="Saran pengobatan dll..."
                    />
                   </div>
                </div>
              )}

              <div className="flex justify-end gap-3 mt-6">
                <button 
                  type="button"
                  onClick={() => setEditingApt(null)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-navy text-white rounded-lg hover:bg-black"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
