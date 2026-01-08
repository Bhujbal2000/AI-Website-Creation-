
export interface Doctor {
  name: string;
  specialization: string;
  experience: string;
  availability: string;
  image?: string;
}

export interface LabTest {
  name: string;
  price: string;
}

export interface Department {
  name: string;
  icon: string;
}

export interface AppointmentData {
  patientName: string;
  age: string;
  gender: string;
  mobile: string;
  email: string;
  department: string;
  doctor: string;
  date: string;
  timeSlot: string;
  symptoms: string;
}

export enum AppSection {
  HOME = 'home',
  DOCTORS = 'doctors',
  DEPARTMENTS = 'departments',
  LAB = 'lab',
  APPOINTMENT = 'appointment',
  CONTACT = 'contact'
}
