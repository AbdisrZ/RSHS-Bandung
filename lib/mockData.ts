import { User, Appointment, DOCTORS } from './types';
import { addDays, subDays, format } from 'date-fns';

const FIRST_NAMES = ["Adi", "Budi", "Siti", "Dewi", "Rina", "Eko", "Fajar", "Gita", "Hendra", "Indah", "Joko", "Kartika", "Lestari", "Mega", "Nina", "Oscar", "Putri", "Qori", "Rudi", "Sinta"];
const LAST_NAMES = ["Santoso", "Wijaya", "Kusuma", "Pratama", "Suryani", "Gunawan", "Hidayat", "Nugroho", "Pertiwi", "Utami", "Saputra", "Wibowo", "Yulianti", "Zahra", "Mahendra", "Firmansyah"];
const DISEASES = ["Flu Berat", "Demam Berdarah", "Hipertensi", "Diabetes", "Pemeriksaan Rutin", "Sakit Kepala Migrain", "Gangguan Lambung", "Alergi Kulit", "Infeksi Saluran Pernapasan", "Cedera Ringan"];

function generateRandomId() {
  return Math.random().toString(36).substring(2, 9);
}

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const generateMockData = () => {
  const users: User[] = [];
  const appointments: Appointment[] = [];

  // Create Admin
  const adminUser: User = {
    id: 'admin-1',
    name: 'Administrator RSHS',
    email: 'admin@rshs.or.id',
    role: 'ADMIN',
    registeredAt: new Date().toISOString()
  };
  users.push(adminUser);

  // Create Demo Patient (For User Testing)
  const demoPatient: User = {
    id: 'patient-demo',
    name: 'Budi Santoso (Demo)',
    email: 'patient@demo.com',
    role: 'PATIENT',
    phone: '081234567890',
    address: 'Jl. Dago No. 100, Bandung',
    birthDate: '1990-01-01',
    registeredAt: subDays(new Date(), 100).toISOString()
  };
  users.push(demoPatient);

  // Add Appointments for Demo Patient
  // 1. Completed Appointment (Has Result)
  appointments.push({
    id: 'apt-demo-1',
    patientId: 'patient-demo',
    patientName: demoPatient.name,
    doctorName: DOCTORS[0].name,
    specialist: DOCTORS[0].specialist,
    date: subDays(new Date(), 10).toISOString(),
    time: '10:00',
    status: 'COMPLETED',
    diagnosis: 'Infeksi Saluran Pernapasan Akut (ISPA)',
    notes: 'Istirahat total selama 3 hari. Minum obat antibiotik Amoxicillin 3x1 dan Paracetamol jika demam. Perbanyak minum air putih.',
    createdAt: subDays(new Date(), 15).toISOString()
  });

  // 2. Confirmed Appointment (Upcoming)
  appointments.push({
    id: 'apt-demo-2',
    patientId: 'patient-demo',
    patientName: demoPatient.name,
    doctorName: DOCTORS[2].name,
    specialist: DOCTORS[2].specialist,
    date: addDays(new Date(), 5).toISOString(),
    time: '14:00',
    status: 'CONFIRMED',
    createdAt: subDays(new Date(), 2).toISOString()
  });

  // Create 100 Random Patients
  for (let i = 0; i < 100; i++) {
    const firstName = getRandomItem(FIRST_NAMES);
    const lastName = getRandomItem(LAST_NAMES);
    const id = `patient-${i + 100}`;
    
    const patient: User = {
      id,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
      role: 'PATIENT',
      phone: `0812${Math.floor(Math.random() * 90000000)}`,
      address: `Jl. Pasir Kaliki No. ${i + 1}, Bandung`,
      birthDate: subDays(new Date(), 365 * (20 + Math.floor(Math.random() * 40))).toISOString(), // Age 20-60
      registeredAt: subDays(new Date(), Math.floor(Math.random() * 365)).toISOString()
    };
    users.push(patient);

    // Generate 1-3 appointments per patient
    const numAppointments = Math.floor(Math.random() * 3) + 1;
    for (let j = 0; j < numAppointments; j++) {
      const doctor = getRandomItem(DOCTORS);
      const isPast = Math.random() > 0.3; // 70% past appointments
      const date = isPast 
        ? subDays(new Date(), Math.floor(Math.random() * 60)) 
        : addDays(new Date(), Math.floor(Math.random() * 30));
      
      const status = isPast ? (Math.random() > 0.1 ? 'COMPLETED' : 'CANCELLED') : 'PENDING';
      
      appointments.push({
        id: `apt-${i}-${j}`,
        patientId: id,
        patientName: patient.name,
        doctorName: doctor.name,
        specialist: doctor.specialist,
        date: date.toISOString(),
        time: `${Math.floor(Math.random() * 8) + 8}:00`, // 08:00 - 16:00
        status: status as any,
        diagnosis: status === 'COMPLETED' ? getRandomItem(DISEASES) : undefined,
        notes: status === 'COMPLETED' ? "Pasien dianjurkan istirahat cukup dan minum obat teratur." : undefined,
        createdAt: subDays(date, 5).toISOString()
      });
    }
  }

  return { users, appointments };
};
