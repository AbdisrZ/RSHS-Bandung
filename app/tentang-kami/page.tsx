import React from 'react';

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative bg-navy py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=2073&auto=format&fit=crop" 
            alt="Hospital Building" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang Kami</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Mengenal lebih dekat RSUP Dr. Hasan Sadikin Bandung, pusat rujukan utama di Jawa Barat.
          </p>
        </div>
      </section>

      {/* Sejarah & Visi Misi */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="mb-8 rounded-3xl overflow-hidden shadow-xl h-64 md:h-80 relative">
               <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" 
                alt="Gedung Rumah Sakit" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-navy/10"></div>
            </div>
            <h2 className="text-3xl font-bold text-navy mb-6">Sejarah Singkat</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                RSUP Dr. Hasan Sadikin (RSHS) Bandung adalah rumah sakit yang dikelola oleh Kementerian Kesehatan Republik Indonesia. RSHS berfungsi sebagai Pusat Rujukan Nasional untuk wilayah Jawa Barat.
              </p>
              <p>
                Berdiri sejak zaman penjajahan, rumah sakit ini terus bertransformasi menjadi institusi kesehatan modern yang mengintegrasikan pelayanan, pendidikan, dan penelitian secara selaras.
              </p>
            </div>
          </div>
          <div className="bg-gray-100 rounded-3xl p-8 md:p-12 border-l-8 border-navy">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center md:text-left">Visi & Misi</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-black mb-2 italic">"Terwujudnya Indonesia Sehat yang Mandiri dan Berkeadilan"</h3>
                <p className="text-gray-600">Visi kami selaras dengan pembangunan kesehatan nasional untuk masyarakat Indonesia.</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-navy text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1 mr-4 text-sm">1</div>
                  <p className="text-gray-700">Meningkatkan kualitas pelayanan kesehatan yang paripurna dan terjangkau.</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-navy text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1 mr-4 text-sm">2</div>
                  <p className="text-gray-700">Menyelenggarakan pendidikan dan pelatihan tenaga kesehatan yang berkualitas.</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-navy text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-1 mr-4 text-sm">3</div>
                  <p className="text-gray-700">Melaksanakan penelitian dan pengembangan ilmu pengetahuan medis.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai Utama */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-navy mb-12">Nilai-Nilai Kami (PAMOR)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { title: 'Profesional', desc: 'Bekerja sesuai standar kompetensi.' },
              { title: 'Akuntabel', desc: 'Dapat dipertanggungjawabkan.' },
              { title: 'Melayani', desc: 'Mengutamakan kepuasan pelanggan.' },
              { title: 'Objektif', desc: 'Berdasarkan fakta dan data.' },
              { title: 'Respek', desc: 'Menghargai martabat manusia.' }
            ].map((value, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-navy">
                <h4 className="text-lg font-bold text-navy mb-2">{value.title}</h4>
                <p className="text-sm text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
