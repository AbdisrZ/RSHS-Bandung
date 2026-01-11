import React from 'react';
import { Search, Calendar, Clock } from 'lucide-react';

export default function DoctorSchedule() {
  const doctors = [
    {
      name: "dr. Budi Santoso, Sp.PD-KGEH",
      specialist: "Spesialis Penyakit Dalam",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
      schedule: ["Senin (08:00 - 12:00)", "Rabu (13:00 - 16:00)", "Jumat (08:00 - 11:00)"]
    },
    {
      name: "dr. Sarah Wijaya, Sp.A",
      specialist: "Spesialis Anak",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop",
      schedule: ["Selasa (09:00 - 14:00)", "Kamis (09:00 - 14:00)", "Sabtu (08:00 - 12:00)"]
    },
    {
      name: "dr. Andi Pratama, Sp.JP",
      specialist: "Spesialis Jantung & Pembuluh Darah",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop",
      schedule: ["Senin (13:00 - 17:00)", "Rabu (08:00 - 12:00)", "Jumat (13:00 - 16:00)"]
    },
    {
      name: "dr. Linda Kusuma, Sp.M",
      specialist: "Spesialis Mata",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop",
      schedule: ["Selasa (08:00 - 12:00)", "Kamis (13:00 - 16:00)"]
    },
    {
      name: "dr. Hendra Gunawan, Sp.B",
      specialist: "Spesialis Bedah Umum",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop",
      schedule: ["Senin (09:00 - 15:00)", "Rabu (09:00 - 15:00)", "Jumat (09:00 - 15:00)"]
    },
    {
      name: "dr. Rina Suryani, Sp.OG",
      specialist: "Spesialis Kandungan (Obgyn)",
      image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=2070&auto=format&fit=crop",
      schedule: ["Selasa (10:00 - 16:00)", "Kamis (10:00 - 16:00)", "Sabtu (09:00 - 13:00)"]
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Jadwal Dokter</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Temukan jadwal praktik dokter spesialis kami dan buat janji temu sesuai kebutuhan Anda.
          </p>
        </div>
      </section>

      {/* Search Bar (Visual Only for now) */}
      <section className="py-10 bg-gray-50 -mt-8">
        <div className="container mx-auto px-4">
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-4xl mx-auto flex flex-col md:flex-row gap-4 items-center">
             <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Cari nama dokter atau spesialis..." 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy"
                />
             </div>
             <button className="bg-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition-all w-full md:w-auto">
               Cari Jadwal
             </button>
          </div>
        </div>
      </section>

      {/* Doctor List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
                <div className="h-64 overflow-hidden relative bg-gray-100">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <span className="bg-navy text-white text-xs font-bold px-3 py-1 rounded-full">
                      {doctor.specialist.split(' ').slice(1).join(' ')} {/* Show short specialist name */}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy mb-1">{doctor.name}</h3>
                  <p className="text-gray-500 text-sm mb-6">{doctor.specialist}</p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm text-gray-900 flex items-center">
                      <Calendar size={16} className="mr-2 text-navy" /> Jadwal Praktik:
                    </h4>
                    <ul className="space-y-2">
                      {doctor.schedule.map((time, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center bg-gray-50 p-2 rounded-lg">
                           <Clock size={14} className="mr-2 text-gray-400" /> {time}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button className="w-full mt-6 border-2 border-navy text-navy font-bold py-3 rounded-xl hover:bg-navy hover:text-white transition-all">
                    Buat Janji
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
