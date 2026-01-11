'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useHospitalData } from '@/context/HospitalContext';
import { format } from 'date-fns';
import { FileText, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import { Appointment } from '@/lib/types';

export default function HistoryPage() {
  const { user } = useAuth();
  const { getPatientAppointments } = useHospitalData();

  if (!user) return null;

  const appointments = getPatientAppointments(user.id);
  const completedApts = appointments.filter(a => a.status === 'COMPLETED');
  const otherApts = appointments.filter(a => a.status !== 'COMPLETED');

  const generatePDF = (apt: Appointment) => {
    const doc = new jsPDF();

    // -- Header --
    doc.setFillColor(0, 33, 71); // Navy Color
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('RSUP Dr. Hasan Sadikin', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Jl. Pasteur No. 38, Bandung, Jawa Barat 40161', 105, 30, { align: 'center' });

    // -- Title --
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('HASIL PEMERIKSAAN MEDIS', 105, 60, { align: 'center' });
    doc.setLineWidth(0.5);
    doc.line(20, 65, 190, 65);

    // -- Patient Info --
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    
    const leftX = 20;
    const valueX = 70;
    let currentY = 80;
    const lineHeight = 10;

    doc.text('Nama Pasien', leftX, currentY);
    doc.text(`: ${user.name}`, valueX, currentY);
    
    currentY += lineHeight;
    doc.text('Tanggal Periksa', leftX, currentY);
    doc.text(`: ${format(new Date(apt.date), 'dd MMMM yyyy')}`, valueX, currentY);

    currentY += lineHeight;
    doc.text('Dokter Pemeriksa', leftX, currentY);
    doc.text(`: ${apt.doctorName}`, valueX, currentY);

    currentY += lineHeight;
    doc.text('Spesialisasi', leftX, currentY);
    doc.text(`: ${apt.specialist}`, valueX, currentY);

    // -- Medical Result --
    currentY += 20;
    doc.setFillColor(245, 245, 245);
    doc.rect(20, currentY - 5, 170, 80, 'F'); // Background box

    doc.setFont('helvetica', 'bold');
    doc.text('DIAGNOSA MEDIS:', 25, currentY + 5);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.text(apt.diagnosis || '-', 25, currentY + 15);

    currentY += 35;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('CATATAN / RESEP DOKTER:', 25, currentY);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    
    // Word wrap for notes
    const splitNotes = doc.splitTextToSize(apt.notes || '-', 160);
    doc.text(splitNotes, 25, currentY + 10);

    // -- Footer --
    const footerY = 250;
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Dokumen ini diterbitkan secara elektronik oleh Sistem Informasi RSHS Bandung.', 105, footerY, { align: 'center' });
    doc.text('Tidak memerlukan tanda tangan basah.', 105, footerY + 5, { align: 'center' });

    // Save File
    doc.save(`Hasil_Medis_${user.name.split(' ')[0]}_${format(new Date(apt.date), 'yyyyMMdd')}.pdf`);
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-navy">Riwayat Medis & Hasil Pemeriksaan</h1>

      {/* Hasil Medis (Completed) */}
      <section>
        <h2 className="text-lg font-bold text-gray-700 mb-4">Hasil Pemeriksaan Terbaru</h2>
        {completedApts.length > 0 ? (
          <div className="grid gap-6">
            {completedApts.map((apt) => (
              <div key={apt.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6">
                 <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                      <FileText size={32} />
                    </div>
                 </div>
                 <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                         <h3 className="font-bold text-lg text-navy">{apt.diagnosis}</h3>
                         <p className="text-sm text-gray-500">Dr. {apt.doctorName} • {format(new Date(apt.date), 'dd MMMM yyyy')}</p>
                       </div>
                       <button 
                         onClick={() => generatePDF(apt)}
                         className="text-navy hover:text-black flex items-center text-sm font-medium border border-navy/20 px-4 py-2 rounded-lg hover:bg-navy/5 transition-colors"
                       >
                         <Download size={16} className="mr-2" /> Unduh PDF
                       </button>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl mt-2">
                      <p className="text-sm font-semibold text-gray-700 mb-1">Catatan / Resep:</p>
                      <p className="text-gray-600">{apt.notes || "-"}</p>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-8 rounded-2xl text-center text-gray-500 border border-dashed border-gray-300">
            Belum ada hasil pemeriksaan yang selesai.
          </div>
        )}
      </section>

      {/* Riwayat Kunjungan Lainnya */}
      <section>
        <h2 className="text-lg font-bold text-gray-700 mb-4">Riwayat Kunjungan Lainnya</h2>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Dokter</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {otherApts.map((apt) => (
                <tr key={apt.id}>
                  <td className="px-6 py-4">{format(new Date(apt.date), 'dd/MM/yyyy')}</td>
                  <td className="px-6 py-4">{apt.doctorName}</td>
                  <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        apt.status === 'PENDING' ? 'bg-orange-100 text-orange-600' :
                        apt.status === 'CONFIRMED' ? 'bg-blue-100 text-blue-600' :
                        'bg-red-100 text-red-600'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                </tr>
              ))}
              {otherApts.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-gray-500">Tidak ada riwayat kunjungan lain.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
