
import React, { useState, useEffect, useRef } from 'react';
import { HOSPITAL_DETAILS, DOCTORS, DEPARTMENTS, LAB_TESTS, EMERGENCY_SCENARIO } from './constants';
import { AppSection, AppointmentData } from './types';
import { getHealthAdvice } from './services/geminiService';

// --- Components ---

const Header: React.FC<{ activeSection: AppSection; setSection: (s: AppSection) => void }> = ({ activeSection, setSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavItem = ({ section, label }: { section: AppSection; label: string }) => (
    <button
      onClick={() => { setSection(section); setMobileMenuOpen(false); }}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        activeSection === section ? 'bg-sky-900 text-white' : 'text-gray-700 hover:bg-sky-50'
      }`}
    >
      {label}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="bg-red-600 text-white py-2 px-4 text-center text-sm font-bold flex justify-center items-center gap-4">
        <i className="fa-solid fa-truck-medical animate-pulse"></i>
        <span>EMERGENCY: {HOSPITAL_DETAILS.emergency}</span>
        <span className="hidden md:inline">|</span>
        <span className="hidden md:inline">24/7 Quality Care</span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSection(AppSection.HOME)}>
          <div className="w-10 h-10 bg-sky-900 rounded-lg flex items-center justify-center text-white font-bold text-xl">EH</div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-sky-900 leading-none">{HOSPITAL_DETAILS.name}</h1>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">{HOSPITAL_DETAILS.tagline}</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-2">
          <NavItem section={AppSection.HOME} label="Home" />
          <NavItem section={AppSection.DOCTORS} label="Doctors" />
          <NavItem section={AppSection.DEPARTMENTS} label="Departments" />
          <NavItem section={AppSection.LAB} label="Lab Tests" />
          <NavItem section={AppSection.CONTACT} label="Contact" />
          <button
            onClick={() => setSection(AppSection.APPOINTMENT)}
            className="ml-4 bg-sky-900 text-white px-5 py-2 rounded-full font-semibold hover:bg-sky-950 transition-all shadow-md active:scale-95"
          >
            Book Appointment
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600 p-2">
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 flex flex-col p-4 space-y-2">
          <NavItem section={AppSection.HOME} label="Home" />
          <NavItem section={AppSection.DOCTORS} label="Doctors" />
          <NavItem section={AppSection.DEPARTMENTS} label="Departments" />
          <NavItem section={AppSection.LAB} label="Lab Tests" />
          <NavItem section={AppSection.CONTACT} label="Contact" />
          <button
            onClick={() => { setSection(AppSection.APPOINTMENT); setMobileMenuOpen(false); }}
            className="bg-sky-900 text-white px-5 py-3 rounded-md font-semibold text-center mt-2"
          >
            Book Appointment
          </button>
        </div>
      )}
    </header>
  );
};

const Hero: React.FC<{ setSection: (s: AppSection) => void }> = ({ setSection }) => (
  <section className="relative bg-white pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
      <div className="flex-1 text-center lg:text-left z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 text-sky-700 text-sm font-bold mb-6">
          <span className="w-2 h-2 bg-sky-500 rounded-full animate-ping"></span>
          Trusted by 50,000+ Patients
        </div>
        <h2 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
          Advanced Healthcare <br /><span className="text-sky-600">Reimagined.</span>
        </h2>
        <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
          Express Healthcare is Mumbai's premier 24/7 multi-specialty medical hub. Quality diagnostics, world-class doctors, and patient-first care.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <button
            onClick={() => setSection(AppSection.APPOINTMENT)}
            className="bg-sky-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-sky-950 shadow-xl transition-all active:scale-95"
          >
            Book Appointment
          </button>
          <button 
            onClick={() => setSection(AppSection.DEPARTMENTS)}
            className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all"
          >
            View Departments
          </button>
        </div>
      </div>
      <div className="flex-1 relative">
        <div className="relative rounded-[40px] overflow-hidden shadow-2xl">
          <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800&h=600" alt="Hospital" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-sky-900/20 to-transparent"></div>
        </div>
        {/* Stats Card Overlay */}
        <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 hidden sm:block">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
              <i className="fa-solid fa-user-doctor text-xl"></i>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">50+</p>
              <p className="text-sm text-gray-500 font-medium">Specialist Doctors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const EmergencyAlertWidget: React.FC = () => (
  <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-xl">
    <div className="flex items-start gap-4">
      <div className="text-red-600 mt-1">
        <i className="fa-solid fa-circle-exclamation text-xl animate-pulse"></i>
      </div>
      <div>
        <h4 className="font-bold text-red-800">Live Critical Case Status</h4>
        <div className="mt-1 text-sm text-red-700 grid grid-cols-1 sm:grid-cols-3 gap-x-4">
          <p><strong>Patient:</strong> {EMERGENCY_SCENARIO.patientName}</p>
          <p><strong>Condition:</strong> {EMERGENCY_SCENARIO.condition}</p>
          <p><strong>Assigned:</strong> {EMERGENCY_SCENARIO.assignedDoctor}</p>
        </div>
      </div>
    </div>
  </div>
);

const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentData>({
    patientName: 'Rohan Mehta',
    age: '32',
    gender: 'Male',
    mobile: '9123456789',
    email: 'rohan.mehta@testmail.com',
    department: 'Orthopedics',
    doctor: 'Dr. Rajesh Verma',
    date: '2026-01-15',
    timeSlot: '11:30 AM – 12:00 PM',
    symptoms: 'Knee pain for last 2 weeks'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="fa-solid fa-check text-4xl"></i>
        </div>
        <h3 className="text-3xl font-bold text-gray-900">Appointment Confirmed!</h3>
        <p className="text-gray-600 mt-4">We've scheduled your visit for {formData.date} at {formData.timeSlot}.</p>
        <button onClick={() => setSuccess(false)} className="mt-8 text-sky-600 font-bold hover:underline">Book another appointment</button>
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-900">Schedule Your Visit</h3>
        <p className="text-gray-600 mt-2">Fill in the details below to confirm your slot.</p>
      </div>
      <form onSubmit={handleSubmit} className="bg-white rounded-[32px] shadow-2xl border border-gray-100 p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Patient Full Name</label>
            <input required type="text" value={formData.patientName} onChange={e => setFormData({...formData, patientName: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 transition-all outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Age</label>
              <input required type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 transition-all outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Gender</label>
              <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 transition-all outline-none">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Mobile Number</label>
            <input required type="tel" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 transition-all outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
            <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 transition-all outline-none" />
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Department</label>
            <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 transition-all outline-none">
              {DEPARTMENTS.map(d => <option key={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Preferred Doctor</label>
            <select value={formData.doctor} onChange={e => setFormData({...formData, doctor: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 transition-all outline-none">
              {DOCTORS.map(d => <option key={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Date</label>
              <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 transition-all outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Time Slot</label>
              <input type="text" value={formData.timeSlot} onChange={e => setFormData({...formData, timeSlot: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 transition-all outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Symptoms</label>
            <textarea rows={2} value={formData.symptoms} onChange={e => setFormData({...formData, symptoms: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 transition-all outline-none" placeholder="Briefly describe..."></textarea>
          </div>
        </div>
        <div className="md:col-span-2 pt-4">
          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full bg-sky-900 text-white py-5 rounded-2xl font-bold text-xl hover:bg-sky-950 transition-all shadow-xl active:scale-95 disabled:opacity-50"
          >
            {isSubmitting ? 'Processing...' : 'Book My Appointment'}
          </button>
        </div>
      </form>
    </section>
  );
};

const ContactForm: React.FC = () => {
  const [data, setData] = useState({ name: 'Anjali Deshmukh', email: 'anjali.d@testmail.com', phone: '9988776655', message: 'I want to know OPD timings for Neurology department.' });
  return (
    <div className="bg-white p-8 rounded-[32px] shadow-xl border border-gray-100 h-full">
      <h4 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h4>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Name</label>
          <input type="text" value={data.name} onChange={e => setData({...data, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-sky-500" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
            <input type="email" value={data.email} onChange={e => setData({...data, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-sky-500" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Phone</label>
            <input type="tel" value={data.phone} onChange={e => setData({...data, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-sky-500" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Message</label>
          <textarea rows={4} value={data.message} onChange={e => setData({...data, message: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-sky-500"></textarea>
        </div>
        <button className="w-full bg-sky-900 text-white py-4 rounded-xl font-bold hover:bg-sky-950 transition-all shadow-lg active:scale-95">
          Submit Message
        </button>
      </div>
    </div>
  );
};

const HealthAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    {role: 'bot', text: 'Namaste! I am the Express Healthcare Assistant. How can I help you with your health needs today?'}
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setIsLoading(true);
    const reply = await getHealthAdvice(userMsg);
    setMessages(prev => [...prev, {role: 'bot', text: reply}]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      {isOpen && (
        <div className="bg-white w-[350px] sm:w-[400px] h-[550px] rounded-[32px] shadow-2xl border border-gray-100 flex flex-col overflow-hidden mb-4 animate-scale-in">
          <div className="bg-sky-900 p-5 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div>
                <h4 className="font-bold text-sm">Smart Assistant</h4>
                <p className="text-[10px] opacity-70 uppercase tracking-wider">AI Powered Care</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-3 rounded-2xl ${m.role === 'user' ? 'bg-sky-900 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && <div className="flex justify-start"><div className="bg-white px-4 py-3 rounded-2xl border border-gray-200 animate-pulse">...</div></div>}
          </div>
          <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder="Type health query..." className="flex-1 bg-gray-100 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-sky-500" />
            <button onClick={handleSend} className="w-12 h-12 bg-sky-900 text-white rounded-xl flex items-center justify-center hover:bg-sky-950 transition-colors">
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
      <button onClick={() => setIsOpen(!isOpen)} className="w-16 h-16 bg-sky-900 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-110 active:scale-95 transition-all">
        <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-comment-medical'}`}></i>
      </button>
    </div>
  );
};

const App: React.FC = () => {
  const [section, setSection] = useState<AppSection>(AppSection.HOME);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [section]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header activeSection={section} setSection={setSection} />
      
      <main className="flex-1">
        {section === AppSection.HOME && (
          <>
            <Hero setSection={setSection} />
            <div className="max-w-7xl mx-auto px-4 -mt-10 mb-16 z-20 relative">
              <EmergencyAlertWidget />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:border-sky-500 transition-colors group">
                  <i className="fa-solid fa-calendar-check text-4xl text-sky-500 mb-6"></i>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Book Online</h4>
                  <p className="text-gray-500 mb-6">Instant confirmation with your choice of specialist doctor.</p>
                  <button onClick={() => setSection(AppSection.APPOINTMENT)} className="text-sky-600 font-bold group-hover:underline">Schedule Now <i className="fa-solid fa-arrow-right ml-2"></i></button>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:border-sky-500 transition-colors group">
                  <i className="fa-solid fa-microscope text-4xl text-sky-500 mb-6"></i>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Diagnostics</h4>
                  <p className="text-gray-500 mb-6">World-class lab tests with NABL accredited accurate results.</p>
                  <button onClick={() => setSection(AppSection.LAB)} className="text-sky-600 font-bold group-hover:underline">View Tests <i className="fa-solid fa-arrow-right ml-2"></i></button>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:border-sky-500 transition-colors group">
                  <i className="fa-solid fa-truck-medical text-4xl text-sky-500 mb-6"></i>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Emergency</h4>
                  <p className="text-gray-500 mb-6">Trauma care available 24/7 for critical medical situations.</p>
                  <a href={`tel:${HOSPITAL_DETAILS.emergency}`} className="text-red-600 font-bold group-hover:underline">Call {HOSPITAL_DETAILS.emergency} <i className="fa-solid fa-arrow-right ml-2"></i></a>
                </div>
              </div>
            </div>
            
            <section className="bg-white py-24">
              <div className="max-w-7xl mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <h3 className="text-4xl font-extrabold text-gray-900 mb-4">Our Medical Specialties</h3>
                  <p className="text-gray-600 text-lg">Comprehensive patient-centric care across all major healthcare domains.</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
                  {DEPARTMENTS.map(dept => (
                    <div key={dept.name} className="flex flex-col items-center p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-2xl hover:scale-105 transition-all cursor-pointer">
                      <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center text-sky-600 mb-6">
                        <i className={`fa-solid ${dept.icon} text-3xl`}></i>
                      </div>
                      <h5 className="text-lg font-bold text-gray-900">{dept.name}</h5>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {section === AppSection.DOCTORS && (
          <section className="max-w-7xl mx-auto px-4 py-16">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-12">Meet Our Specialists</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {DOCTORS.map(doc => (
                <div key={doc.name} className="bg-white rounded-[40px] shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full group">
                  <div className="h-72 overflow-hidden">
                    <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <h4 className="text-xl font-bold text-gray-900">{doc.name}</h4>
                    <p className="text-sky-600 font-bold mb-4">{doc.specialization}</p>
                    <div className="space-y-3 mt-auto text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <i className="fa-solid fa-briefcase text-sky-500"></i>
                        <span>{doc.experience} Experience</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <i className="fa-solid fa-clock text-sky-500"></i>
                        <span>{doc.availability}</span>
                      </div>
                    </div>
                    <button onClick={() => setSection(AppSection.APPOINTMENT)} className="mt-8 w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-sky-900 transition-colors shadow-lg active:scale-95">Book Consult</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {section === AppSection.LAB && (
          <section className="max-w-4xl mx-auto px-4 py-16">
            <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
              <div className="p-8 bg-sky-900 text-white">
                <h3 className="text-3xl font-bold">Diagnostic Test Catalog</h3>
                <p className="opacity-80 mt-2">NABL Accredited Labs • Fastest Report Turnaround</p>
              </div>
              <div className="p-8">
                <table className="w-full">
                  <thead>
                    <tr className="text-left border-b-2 border-slate-100">
                      <th className="py-4 font-bold text-gray-700 uppercase text-xs tracking-wider">Test Name</th>
                      <th className="py-4 font-bold text-gray-700 uppercase text-xs tracking-wider">Price</th>
                      <th className="py-4 font-bold text-gray-700 uppercase text-xs tracking-wider text-right">Booking</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {LAB_TESTS.map(test => (
                      <tr key={test.name} className="group hover:bg-slate-50 transition-colors">
                        <td className="py-6 font-bold text-gray-800">{test.name}</td>
                        <td className="py-6 text-sky-600 font-extrabold text-lg">{test.price}</td>
                        <td className="py-6 text-right">
                          <button className="bg-sky-50 text-sky-600 px-6 py-2 rounded-xl font-bold hover:bg-sky-900 hover:text-white transition-all">Book</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {section === AppSection.DEPARTMENTS && (
          <section className="max-w-7xl mx-auto px-4 py-16">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-12">Hospital Departments</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {DEPARTMENTS.map(dept => (
                <div key={dept.name} className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100 flex flex-col items-center text-center">
                  <div className="w-24 h-24 bg-sky-50 rounded-3xl flex items-center justify-center text-sky-600 mb-6">
                    <i className={`fa-solid ${dept.icon} text-4xl`}></i>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{dept.name}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">State-of-the-art diagnostic and treatment facilities available 24/7.</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {section === AppSection.APPOINTMENT && <AppointmentForm />}

        {section === AppSection.CONTACT && (
          <section className="max-w-7xl mx-auto px-4 py-16">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               <div>
                  <h3 className="text-4xl font-extrabold text-gray-900 mb-6">Connect with Us</h3>
                  <p className="text-lg text-gray-600 mb-12">We are here to assist you 24/7. Reach out via phone, email or visit us directly.</p>
                  <div className="space-y-8">
                    <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-location-dot text-2xl"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">Hospital Address</h4>
                        <p className="text-gray-600 mt-1">{HOSPITAL_DETAILS.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-phone text-2xl"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">Contact Numbers</h4>
                        <p className="text-gray-600 mt-1">Main: {HOSPITAL_DETAILS.phone}</p>
                        <p className="text-red-600 font-bold mt-1">Emergency: {HOSPITAL_DETAILS.emergency}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-envelope text-2xl"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">Official Email</h4>
                        <p className="text-gray-600 mt-1">{HOSPITAL_DETAILS.email}</p>
                      </div>
                    </div>
                  </div>
               </div>
               <ContactForm />
             </div>
          </section>
        )}
      </main>

      <footer className="bg-gray-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-sky-900 font-bold text-xl">EH</div>
              <h2 className="text-2xl font-bold">{HOSPITAL_DETAILS.name}</h2>
            </div>
            <p className="text-gray-400 leading-relaxed">Your trusted partner in healthcare. Providing excellence and reliability in medical services in the heart of Mumbai.</p>
          </div>
          <div>
             <h4 className="font-bold text-lg mb-8">Navigation</h4>
             <ul className="space-y-4 text-gray-400">
               <li className="hover:text-white cursor-pointer" onClick={() => setSection(AppSection.HOME)}>Home</li>
               <li className="hover:text-white cursor-pointer" onClick={() => setSection(AppSection.DOCTORS)}>Our Doctors</li>
               <li className="hover:text-white cursor-pointer" onClick={() => setSection(AppSection.LAB)}>Diagnostics</li>
               <li className="hover:text-white cursor-pointer" onClick={() => setSection(AppSection.CONTACT)}>Support</li>
             </ul>
          </div>
          <div>
             <h4 className="font-bold text-lg mb-8">Departments</h4>
             <ul className="space-y-4 text-gray-400">
               {DEPARTMENTS.slice(0, 4).map(d => <li key={d.name} className="hover:text-white cursor-pointer">{d.name}</li>)}
             </ul>
          </div>
          <div>
             <h4 className="font-bold text-lg mb-8">Subscribe</h4>
             <p className="text-gray-400 mb-6 text-sm">Join our newsletter for weekly health tips.</p>
             <div className="flex bg-gray-800 rounded-xl p-1">
                <input type="email" placeholder="Email" className="bg-transparent px-4 py-2 flex-1 outline-none text-sm" />
                <button className="bg-sky-600 px-4 py-2 rounded-lg font-bold hover:bg-sky-500 transition-colors">Join</button>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 flex flex-col sm:flex-row justify-between items-center text-gray-500 text-sm gap-4">
          <p>&copy; {new Date().getFullYear()} {HOSPITAL_DETAILS.name}. Fast • Reliable • Quality Care.</p>
          <div className="flex gap-8">
            <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
            <span className="cursor-pointer hover:text-white transition-colors">Terms of Use</span>
          </div>
        </div>
      </footer>

      <HealthAssistant />

      <style>{`
        @keyframes scaleIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-scale-in { animation: scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
      `}</style>
    </div>
  );
};

export default App;
