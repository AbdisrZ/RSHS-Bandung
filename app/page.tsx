import React from 'react';
import { ArrowRight, Activity, Users, ShieldCheck, HeartPulse } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" 
            alt="Hospital Interior" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Kesehatan Anda Adalah Prioritas Kami
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Memberikan pelayanan kesehatan terbaik dengan teknologi medis terkini dan tenaga medis profesional di Bandung.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/kontak" 
                className="bg-white text-navy px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all flex items-center"
              >
                Janji Temu <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link 
                href="/pelayanan" 
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
              >
                Lihat Layanan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="relative bg-black text-white py-12 overflow-hidden">
         <div 
           className="absolute inset-0 z-0 opacity-30"
           style={{
             backgroundImage: 'url("https://images.unsplash.com/photo-1584036561566-b9373806e1e9?q=80&w=2070&auto=format&fit=crop")',
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             filter: 'grayscale(100%)'
           }}
         />
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="mb-6 md:mb-0">
            <h2 className="text-3xl font-bold flex items-center">
              <Activity className="text-red-500 mr-4 animate-pulse" size={40} />
              Layanan Gawat Darurat 24/7
            </h2>
            <p className="text-gray-400 mt-2 text-lg">Siap melayani Anda kapan saja dalam keadaan darurat.</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm uppercase tracking-widest text-gray-400 mb-1">Hubungi Call Center</p>
            <p className="text-4xl font-bold text-white">(022) 2034953</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-navy mb-2">500+</div>
              <div className="text-gray-600">Dokter Spesialis</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-navy mb-2">1000+</div>
              <div className="text-gray-600">Kamar Rawat Inap</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-navy mb-2">50+</div>
              <div className="text-gray-600">Poliklinik</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-navy mb-2">24/7</div>
              <div className="text-gray-600">Layanan IGD</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services */}
      <section className="py-20 bg-gray-50 relative">
        <div className="container mx-auto px-4 text-center mb-16 relative z-10">
          <h2 className="text-4xl font-bold text-navy mb-4">Layanan Unggulan Kami</h2>
          <div className="w-24 h-1 bg-navy mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">Kami menyediakan berbagai layanan medis spesialis untuk memastikan Anda mendapatkan perawatan yang tepat.</p>
        </div>

        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {[
            { 
              title: "Jantung & Pembuluh Darah", 
              desc: "Pusat pelayanan jantung terpadu dengan teknologi diagnostik dan bedah terkini.",
              icon: <HeartPulse className="text-navy" size={40} />,
              image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?q=80&w=2070&auto=format&fit=crop"
            },
            { 
              title: "Onkologi Terpadu", 
              desc: "Pelayanan kanker komprehensif mulai dari deteksi dini hingga terapi radiasi.",
              icon: <ShieldCheck className="text-navy" size={40} />,
              image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop"
            },
            { 
              title: "Pelayanan Bedah", 
              desc: "Tim bedah ahli dengan fasilitas ruang operasi modern dan steril.",
              icon: <Users className="text-navy" size={40} />,
              image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1932&auto=format&fit=crop"
            }
          ].map((service, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="mb-4 -mt-12 bg-white rounded-xl w-16 h-16 flex items-center justify-center shadow-lg relative z-20">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-navy">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link href="/pelayanan" className="text-navy font-semibold flex items-center hover:gap-2 transition-all">
                  Selengkapnya <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-navy text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img 
            src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?q=80&w=1974&auto=format&fit=crop" 
            alt="Medical Team" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-bold mb-8">Butuh Bantuan Medis Segera?</h2>
          <p className="text-xl mb-10 text-gray-300 max-w-2xl mx-auto">
            Jangan tunda kesehatan Anda. Tim kami siap memberikan konsultasi dan perawatan terbaik.
          </p>
          <Link 
            href="/kontak" 
            className="inline-block bg-white text-navy px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all"
          >
            Hubungi Kami Sekarang
          </Link>
        </div>
      </section>
    </div>
  );
}