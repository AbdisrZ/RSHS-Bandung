import React from 'react';

export default function Facilities() {
  const facilities = [
    {
      name: "Ruang Rawat Inap VIP",
      image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=2074&auto=format&fit=crop",
      desc: "Kamar nyaman dengan fasilitas setara hotel bintang untuk kenyamanan pemulihan pasien."
    },
    {
      name: "Laboratorium Modern",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
      desc: "Peralatan mutakhir untuk hasil tes yang akurat dan cepat."
    },
    {
      name: "Pusat Radiologi",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop",
      desc: "Layanan MRI, CT Scan, dan X-Ray digital dengan radiolog berpengalaman."
    },
    {
      name: "Apotek 24 Jam",
      image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=2070&auto=format&fit=crop",
      desc: "Ketersediaan obat-obatan yang lengkap dan layanan farmasi setiap saat."
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Fasilitas Rumah Sakit</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Kami terus berinvestasi pada infrastruktur dan peralatan medis untuk memberikan standar perawatan tertinggi.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {facilities.map((f, i) => (
              <div key={i} className="overflow-hidden rounded-3xl group border border-gray-100">
                <div className="h-72 overflow-hidden">
                  <img 
                    src={f.image} 
                    alt={f.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-navy mb-4">{f.name}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Facilities */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy mb-12 text-center">Fasilitas Penunjang Lainnya</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl text-center shadow-sm">
              <h4 className="font-bold text-navy">Kantin & Cafe</h4>
            </div>
            <div className="bg-white p-6 rounded-xl text-center shadow-sm">
              <h4 className="font-bold text-navy">Masjid</h4>
            </div>
            <div className="bg-white p-6 rounded-xl text-center shadow-sm">
              <h4 className="font-bold text-navy">Area Parkir Luas</h4>
            </div>
            <div className="bg-white p-6 rounded-xl text-center shadow-sm">
              <h4 className="font-bold text-navy">ATM Center</h4>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
