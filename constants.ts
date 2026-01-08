
import { Doctor, LabTest, Department } from './types';

export const HOSPITAL_DETAILS = {
  name: 'Express Healthcare',
  tagline: 'Fast • Reliable • Quality Care',
  address: 'Plot No. 21, MG Road, Andheri East, Mumbai – 400069',
  phone: '+91 98765 43210',
  emergency: '+91 99999 11111',
  email: 'contact@expresshealthcare.com',
  workingHours: '24/7 Emergency | OPD: 9 AM – 8 PM'
};

export const DOCTORS: Doctor[] = [
  { name: 'Dr. Amit Sharma', specialization: 'Cardiologist', experience: '12 Years', availability: 'Mon–Fri (10AM–4PM)', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400' },
  { name: 'Dr. Neha Patil', specialization: 'Gynecologist', experience: '8 Years', availability: 'Mon–Sat (11AM–5PM)', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400' },
  { name: 'Dr. Rajesh Verma', specialization: 'Orthopedic', experience: '15 Years', availability: 'Tue–Sun (9AM–2PM)', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400' },
  { name: 'Dr. Pooja Kulkarni', specialization: 'Pediatrician', experience: '6 Years', availability: 'Mon–Fri (10AM–3PM)', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400' }
];

export const DEPARTMENTS: Department[] = [
  { name: 'Cardiology', icon: 'fa-heart-pulse' },
  { name: 'Neurology', icon: 'fa-brain' },
  { name: 'Orthopedics', icon: 'fa-bone' },
  { name: 'Pediatrics', icon: 'fa-baby' },
  { name: 'General Medicine', icon: 'fa-stethoscope' },
  { name: 'Emergency & Trauma', icon: 'fa-truck-medical' },
  { name: 'Diagnostics & Lab', icon: 'fa-microscope' }
];

export const LAB_TESTS: LabTest[] = [
  { name: 'CBC', price: '₹400' },
  { name: 'Blood Sugar (Fasting)', price: '₹150' },
  { name: 'Lipid Profile', price: '₹800' },
  { name: 'ECG', price: '₹500' },
  { name: 'X-Ray', price: '₹700' }
];

export const EMERGENCY_SCENARIO = {
  patientName: 'Sunita Rao',
  condition: 'Chest Pain',
  arrivalTime: '02:15 AM',
  level: 'Critical',
  assignedDoctor: 'Dr. Amit Sharma'
};
