import React from 'react';
import { Stethoscope, ClipboardList, Zap, Bed, TestTube, Truck } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "Rawat Jalan",
      desc: "Layanan poliklinik spesialis dan subspesialis dengan dokter ahli di bidangnya.",
      icon: <Stethoscope size={32} className="text-white" />,
      image: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=2070&auto=format&fit=crop",
      items: ["Penyakit Dalam", "Bedah Umum", "Kesehatan Anak", "Obgyn"]
    },
    {
      title: "Rawat Inap",
      desc: "Fasilitas perawatan intensif dan kamar inap yang nyaman mulai dari Kelas III hingga VIP.",
      icon: <Bed size={32} className="text-white" />,
      image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=2074&auto=format&fit=crop",
      items: ["ICU/NICU/PICU", "Paviliun Parahyangan", "Rawat Inap Standar"]
    },
    {
      title: "Gawat Darurat",
      desc: "Layanan darurat medis 24 jam dengan respon cepat dan peralatan lengkap.",
      icon: <Zap size={32} className="text-white" />,
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
      items: ["Triase Resusitasi", "Bedah Darurat", "Layanan Ambulans 24 Jam"]
    },
    {
      title: "Penunjang Medis",
      desc: "Layanan laboratorium dan radiologi untuk mendukung diagnosa yang akurat.",
      icon: <TestTube size={32} className="text-white" />,
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop",
      items: ["MRI & CT Scan", "Laboratorium Klinik", "Farmasi 24 Jam"]
    },
    {
      title: "Pemeriksaan Kesehatan",
      desc: "Paket Medical Check Up (MCU) komprehensif untuk deteksi dini kesehatan.",
      icon: <ClipboardList size={32} className="text-white" />,
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070&auto=format&fit=crop",
      items: ["MCU Karyawan", "MCU Calon Pengantin", "MCU Eksekutif"]
    },
    {
      title: "Layanan Homecare",
      desc: "Pelayanan kesehatan yang dapat dilakukan langsung di rumah pasien.",
      icon: <Truck size={32} className="text-white" />,
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1968&auto=format&fit=crop",
      items: ["Kunjungan Dokter", "Perawatan Luka", "Fisioterapi Rumah"]
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="bg-navy py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            <img 
            src="https://images.unsplash.com/photo-1504813184591-01572f98c85f?q=80&w=2071&auto=format&fit=crop" 
            alt="Medical Services Background" 
            className="w-full h-full object-cover"
            />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Layanan Medis</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Komitmen kami untuk memberikan pelayanan kesehatan yang komprehensif, bermutu, dan berorientasi pada keselamatan pasien.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <div key={index} className="group rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="h-48 overflow-hidden relative">
                    <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-[-24px] right-8 w-16 h-16 bg-navy rounded-2xl flex items-center justify-center shadow-lg z-10 group-hover:scale-110 transition-transform">
                        {service.icon}
                    </div>
                </div>
                <div className="p-8 pt-10">
                  <h3 className="text-2xl font-bold text-navy mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-2 border-t border-gray-50 pt-6">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 bg-navy rounded-full mr-2"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
