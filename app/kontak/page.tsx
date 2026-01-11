import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="flex flex-col">
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Hubungi Kami</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Kami siap mendengarkan dan membantu Anda. Silakan hubungi kami melalui saluran di bawah ini.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info Kontak */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-navy mb-8">Informasi Kontak</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center shrink-0 mr-4">
                      <MapPin className="text-navy" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-black text-lg">Alamat</h4>
                      <p className="text-gray-600">Jl. Pasteur No. 38, Bandung, Jawa Barat 40161</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center shrink-0 mr-4">
                      <Phone className="text-navy" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-black text-lg">Telepon</h4>
                      <p className="text-gray-600">(022) 2034953 (Hunting)</p>
                      <p className="text-gray-600">Call Center: 1500-xxx (Layanan Pelanggan)</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center shrink-0 mr-4">
                      <Mail className="text-navy" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-black text-lg">Email</h4>
                      <p className="text-gray-600">humas@rshs.or.id</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center shrink-0 mr-4">
                      <Clock className="text-navy" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-black text-lg">Jam Operasional</h4>
                      <p className="text-gray-600">Layanan IGD: 24 Jam</p>
                      <p className="text-gray-600">Poliklinik: Senin - Jumat (08:00 - 15:00)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="h-80 bg-gray-200 rounded-3xl overflow-hidden border border-gray-200 shadow-sm">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.982260533083!2d107.59477467587645!3d-6.8927299674483755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e65e38141703%3A0x2774945d4c827725!2sRumah%20Sakit%20Umum%20Pusat%20Dr.%20Hasan%20Sadikin%20Bandung!5e0!3m2!1sid!2sid!4v1708848000000!5m2!1sid!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Lokasi RSHS Bandung"
                ></iframe>
              </div>
            </div>

            {/* Form Pesan */}
            <div className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-100">
              <h3 className="text-2xl font-bold text-navy mb-8">Kirim Pesan</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Nama Lengkap</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all"
                      placeholder="email@contoh.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Subjek</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all bg-white">
                    <option>Keluhan Pelayanan</option>
                    <option>Pertanyaan Umum</option>
                    <option>Janji Temu</option>
                    <option>Kemitraan</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Pesan</label>
                  <textarea 
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all"
                    placeholder="Tuliskan pesan Anda di sini..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-navy text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg shadow-navy/20"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
