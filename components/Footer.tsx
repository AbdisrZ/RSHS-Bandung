import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Info RS */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">RSHS Bandung</h3>
          <p className="text-gray-300">
            Rumah Sakit Umum Pusat Dr. Hasan Sadikin Bandung. Memberikan pelayanan kesehatan prima bagi masyarakat.
          </p>
          <div className="flex space-x-4">
            <Facebook size={20} className="hover:text-gray-400 cursor-pointer" />
            <Instagram size={20} className="hover:text-gray-400 cursor-pointer" />
            <Twitter size={20} className="hover:text-gray-400 cursor-pointer" />
          </div>
        </div>

        {/* Tautan Cepat */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Tautan Cepat</h4>
          <ul className="space-y-4 text-gray-300">
            <li><a href="/" className="hover:text-white transition-colors">Beranda</a></li>
            <li><a href="/tentang-kami" className="hover:text-white transition-colors">Tentang Kami</a></li>
            <li><a href="/pelayanan" className="hover:text-white transition-colors">Pelayanan</a></li>
            <li><a href="/jadwal-dokter" className="hover:text-white transition-colors">Jadwal Dokter</a></li>
            <li><a href="/fasilitas" className="hover:text-white transition-colors">Fasilitas</a></li>
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Kontak Kami</h4>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start">
              <MapPin size={20} className="mr-3 shrink-0" />
              <span>Jl. Pasteur No. 38, Bandung, Jawa Barat 40161</span>
            </li>
            <li className="flex items-center">
              <Phone size={20} className="mr-3" />
              <span>(022) 2034953</span>
            </li>
            <li className="flex items-center">
              <Mail size={20} className="mr-3" />
              <span>humas@rshs.or.id</span>
            </li>
          </ul>
        </div>

        {/* Jam Operasional */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Informasi</h4>
          <div className="bg-white/10 p-4 rounded-lg">
            <p className="font-medium mb-2">Layanan IGD</p>
            <p className="text-2xl font-bold mb-4">24 JAM</p>
            <p className="text-sm text-gray-300 italic">Melayani dalam keadaan darurat kapan saja.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} RSUP Dr. Hasan Sadikin Bandung. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
