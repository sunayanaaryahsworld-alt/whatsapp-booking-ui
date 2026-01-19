'use client';

import { useState } from 'react';
import { 
  ChevronLeft, ChevronRight, ChevronDown, Filter, 
  Plus, Search, Bell, Clock
} from 'lucide-react';
import AppointmentForm from '@/app/owner/appointments/AppointmentForm';

/* ================= TYPES & DATA ================= */
type Staff = {
  id: string;
  name: string;
  role: string;
  initials: string;
  avatarClass: string; 
};

// Data based on your JSON structure
const STAFF: Staff[] = [
  { id: "-Oim3T9d-L5wsVz8R4qC", name: 'Kavita Menon', role: 'Senior Therapist', initials: 'KM', avatarClass: 'bg-[#F9F3ED] text-[#531C22]' },
  { id: 'amit', name: 'Amit Singh', role: 'Massage Therapist', initials: 'AS', avatarClass: 'bg-[#E7D8CA] text-[#531C22]' },
  { id: 'deepa', name: 'Deepa Rao', role: 'Aesthetician', initials: 'DR', avatarClass: 'bg-[#D4AF37] text-white' },
];

const START_HOUR = 9;
const PIXELS_PER_HOUR = 140;

export default function AppointmentsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'Day' | 'Week' | 'Month'>('Day');

  // Time labels for the Y-Axis
  const timeLabels = Array.from({ length: 25 }, (_, i) => {
    const hour = Math.floor(i / 2) + START_HOUR;
    const minute = i % 2 === 0 ? '00' : '30';
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
    return { label: `${displayHour}:${minute} ${ampm}`, value: hour + (i % 2 === 0 ? 0 : 0.5) };
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFCFB] text-[#531C22]">
      {/* HEADER */}
      <header className="px-6 py-4 border-b border-[#E7D8CA] flex justify-between items-center bg-white sticky top-0 z-40 shadow-sm">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold font-serif text-[#D4AF37] tracking-wider leading-none">CUT POINT</h1>
          <span className="text-[9px] font-black uppercase tracking-[0.2em] mt-1 opacity-70">Salon & Wellness</span>
        </div>

        <div className="flex items-center gap-5">
          <Search className="w-5 h-5 text-[#A39171] cursor-pointer" />
          <div className="relative">
            <Bell className="w-5 h-5 text-[#A39171]" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] text-white text-[9px] font-bold flex items-center justify-center rounded-full">3</span>
          </div>
          <div className="h-8 w-px bg-[#E7D8CA]" />
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#D4AF37] text-white flex items-center justify-center font-bold text-xs">AS</div>
            <div className="hidden lg:block text-xs">
              <p className="font-bold">Amanda Stone</p>
              <p className="text-[#A39171]">Owner</p>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="p-6 max-w-[1600px] mx-auto w-full space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
          <div>
            <h2 className="text-2xl font-serif font-bold">Appointments</h2>
            <p className="text-sm text-[#A39171]">Manage your schedule for January 14, 2026</p>
          </div>
          <div className="flex gap-3">
             <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E7D8CA] rounded-xl text-sm font-bold hover:bg-[#F9F3ED] transition-all"><Filter size={14} /> Filter</button>
             <button 
               onClick={() => setIsFormOpen(true)}
               className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-white rounded-xl text-sm font-bold shadow-lg hover:translate-y-[-1px] transition-all"
             >
               <Plus size={16} /> New Appointment
             </button>
          </div>
        </div>

        {/* CALENDAR GRID */}
        <div className="bg-white border border-[#E7D8CA] rounded-[2rem] shadow-sm overflow-hidden flex flex-col h-[650px]">
          <div className="flex border-b border-[#E7D8CA] bg-[#FDFCFB]">
            <div className="w-20 flex-shrink-0 border-r border-[#E7D8CA]" /> 
            {STAFF.map(staff => (
              <div key={staff.id} className="flex-1 p-4 border-r border-[#E7D8CA] min-w-[200px] last:border-r-0">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm ${staff.avatarClass}`}>{staff.initials}</div>
                  <div>
                    <p className="text-xs font-bold">{staff.name}</p>
                    <p className="text-[10px] text-[#A39171]">{staff.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto relative custom-scrollbar">
            <div className="flex relative" style={{ height: timeLabels.length * (PIXELS_PER_HOUR / 2) }}>
              <div className="w-20 flex-shrink-0 bg-white border-r border-[#E7D8CA] relative z-10">
                {timeLabels.map((time, i) => (
                  <div key={i} className="absolute w-full text-right pr-4 text-[10px] text-[#A39171] font-bold" style={{ top: i * (PIXELS_PER_HOUR / 2) - 8 }}>{time.label}</div>
                ))}
              </div>

              {STAFF.map((staff) => (
                <div key={staff.id} className="flex-1 border-r border-[#E7D8CA] relative min-w-[200px] bg-[#FDFCFB]/20 last:border-r-0">
                  {/* Grid Lines */}
                  {timeLabels.map((_, i) => (
                    <div key={i} className="absolute w-full border-b border-[#F9F3ED]" style={{ top: i * (PIXELS_PER_HOUR / 2), height: PIXELS_PER_HOUR / 2 }} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* MODAL FORM */}
      <AppointmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        staffMembers={STAFF} 
      />
    </div>
  );
}