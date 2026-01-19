'use client';

import React from 'react';
import { 
  X, User, Mail, Scissors, 
  ChevronDown, CheckCircle2, Calendar as CalendarIcon, Clock 
} from 'lucide-react';

interface AppointmentFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppointmentFormDrawer({ isOpen, onClose }: AppointmentFormDrawerProps) {
  const [newAppt, setNewAppt] = React.useState({
    client: '',
    phone: '',
    email: '',
    service: 'Hair Cut',
    staff: 'Vikram Singh',
    date: new Date().toISOString().split('T')[0],
    time: ''
  });

  const timeSlots = ["10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"];

  const getNextDays = () => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return {
        full: d.toISOString().split('T')[0],
        day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        date: d.getDate()
      };
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6">
      {/* LIGHT OVERLAY */}
      <div 
        className="absolute inset-0 bg-[#E7D8CA]/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* CENTERED FORM CARD */}
      <div className={`
        relative w-full max-w-lg max-h-[90vh] 
        bg-[#F9F3ED] rounded-[2.5rem] shadow-[0_20px_70px_rgba(0,0,0,0.1)] 
        flex flex-col overflow-hidden border border-white
        animate-in fade-in zoom-in-95 duration-300
      `}>
        
        {/* HEADER */}
        <div className="p-6 md:p-8 bg-white border-b border-[#E7D8CA]/50 flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-serif font-bold text-[#531C22]">New Booking</h3>
            <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.2em] mt-1">Reserve your experience</p>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="bg-[#F9F3ED] p-2.5 rounded-2xl text-[#AC9185] hover:text-[#531C22] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* SCROLLABLE FORM BODY */}
        <form className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar">
          
          {/* CLIENT SECTION */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-[#D4AF37] mb-2">
              <User size={14} />
              <label className="text-[10px] font-black uppercase tracking-widest text-[#AC9185]">Guest Details</label>
            </div>
            <input 
              required type="text" placeholder="Full Name" 
              className="w-full bg-white border border-[#E7D8CA] rounded-2xl py-4 px-6 text-sm focus:ring-2 ring-[#D4AF37]/20 outline-none placeholder:text-[#AC9185]/40"
              value={newAppt.client}
              onChange={(e) => setNewAppt({...newAppt, client: e.target.value})}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input 
                required type="tel" placeholder="Mobile" 
                className="w-full bg-white border border-[#E7D8CA] rounded-2xl py-4 px-6 text-sm focus:ring-2 ring-[#D4AF37]/20 outline-none"
                value={newAppt.phone}
                onChange={(e) => setNewAppt({...newAppt, phone: e.target.value})}
              />
              <input 
                required type="email" placeholder="Email" 
                className="w-full bg-white border border-[#E7D8CA] rounded-2xl py-4 px-6 text-sm focus:ring-2 ring-[#D4AF37]/20 outline-none"
                value={newAppt.email}
                onChange={(e) => setNewAppt({...newAppt, email: e.target.value})}
              />
            </div>
          </div>

          {/* DATE PICKER */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-[#D4AF37] mb-2">
              <CalendarIcon size={14} />
              <label className="text-[10px] font-black uppercase tracking-widest text-[#AC9185]">Select Date</label>
            </div>
            <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
              {getNextDays().map((d) => (
                <button
                  key={d.full}
                  type="button"
                  onClick={() => setNewAppt({...newAppt, date: d.full})}
                  className={`flex-shrink-0 w-14 py-4 rounded-2xl flex flex-col items-center transition-all border ${
                    newAppt.date === d.full 
                    ? 'bg-white border-[#D4AF37] shadow-md text-[#531C22]' 
                    : 'bg-[#E7D8CA]/20 text-[#AC9185] border-transparent hover:bg-white'
                  }`}
                >
                  <span className="text-[8px] uppercase font-black">{d.day}</span>
                  <span className="text-base font-serif font-bold">{d.date}</span>
                </button>
              ))}
            </div>
          </div>

          {/* TIME SLOTS */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-[#D4AF37] mb-2">
              <Clock size={14} />
              <label className="text-[10px] font-black uppercase tracking-widest text-[#AC9185]">Available Slots</label>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setNewAppt({...newAppt, time: t})}
                  className={`py-3 rounded-xl text-[10px] font-black transition-all border ${
                    newAppt.time === t 
                    ? 'bg-[#D4AF37] text-white border-[#D4AF37]' 
                    : 'bg-white text-[#AC9185] border-[#E7D8CA]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* SERVICE SELECTION */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4">
            <div className="relative">
              <select 
                className="w-full bg-white border border-[#E7D8CA] rounded-2xl py-4 px-6 text-sm appearance-none cursor-pointer outline-none"
                value={newAppt.service}
                onChange={(e) => setNewAppt({...newAppt, service: e.target.value})}
              >
                <option>Hair Cut</option>
                <option>Luxury Facial</option>
                <option>Hair Spa</option>
              </select>
              <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={16} />
            </div>
            <div className="relative">
              <select 
                className="w-full bg-white border border-[#E7D8CA] rounded-2xl py-4 px-6 text-sm appearance-none cursor-pointer outline-none"
                value={newAppt.staff}
                onChange={(e) => setNewAppt({...newAppt, staff: e.target.value})}
              >
                <option>Vikram Singh</option>
                <option>Meera Reddy</option>
              </select>
              <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={16} />
            </div>
          </div>
        </form>

        {/* FOOTER ACTION */}
        <div className="p-6 md:p-8 border-t border-[#E7D8CA]/50 bg-white">
          <button 
            onClick={onClose}
            className="w-full bg-white border-2 border-[#D4AF37] text-[#531C22] py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] shadow-sm hover:shadow-xl hover:bg-[#F9F3ED] active:scale-95 transition-all flex items-center justify-center space-x-3"
          >
            <CheckCircle2 size={18} className="text-[#D4AF37]" />
            <span>Confirm Appointment</span>
          </button>
        </div>
      </div>
    </div>
  );
}