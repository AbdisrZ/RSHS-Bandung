export type Role = 'ADMIN' | 'PATIENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  address?: string;
  birthDate?: string;
  registeredAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string; // Denormalized for easier display
  doctorName: string;
  specialist: string;
  date: string; // ISO String
  time: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  diagnosis?: string;
  prescription?: string;
  notes?: string;
  createdAt: string;
}

export const DOCTORS = [
  { name: "dr. Budi Santoso, Sp.PD-KGEH", specialist: "Penyakit Dalam" },
  { name: "dr. Sarah Wijaya, Sp.A", specialist: "Anak" },
  { name: "dr. Andi Pratama, Sp.JP", specialist: "Jantung" },
  { name: "dr. Linda Kusuma, Sp.M", specialist: "Mata" },
  { name: "dr. Hendra Gunawan, Sp.B", specialist: "Bedah Umum" },
];
