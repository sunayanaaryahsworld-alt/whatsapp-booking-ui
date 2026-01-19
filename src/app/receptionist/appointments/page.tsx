'use client';

import React, { useState, useMemo } from 'react';
import { 
  Search, Plus, ChevronLeft, ChevronRight, 
  Trash2, Clock, X, CheckCircle2
} from 'lucide-react';
import AppointmentFormDrawer from '@/app/receptionist/appointments/AppointmentFormDrawer'; 

export default function AppointmentsPage() {
  const [view, setView] = useState<'day' | 'week'>('day');
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 0, 10));
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  const [appointments, setAppointments] = useState([
    { id: 1, date: '2026-01-10', time: '09:00', client: 'Ananya Patel', service: 'Luxury Facial', staff: 'Meera Reddy', status: 'Confirmed' },
    { id: 2, date: '2026-01-10', time: '12:00', client: 'Rohan Sharma', service: 'Hair Spa', staff: 'Vikram Singh', status: 'In Salon' },
    { id: 3, date: '2026-01-12', time: '14:00', client: 'Priya Das', service: 'Bridal Mehendi', staff: 'Sanya K.', status: 'Confirmed' },
  ]);

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

  // --- LOGIC: DELETE APPOINTMENT ---
  const handleDelete = (id: number) => {
    setAppointments(prev => prev.filter(appt => appt.id !== id));
    setDeleteId(null);
  };

  // --- LOGIC: TOGGLE STATUS ---
  const toggleStatus = (id: number) => {
    const statusCycle = ['Confirmed', 'In Salon', 'Completed'];
    setAppointments(prev => prev.map(appt => {
      if (appt.id === id) {
        const nextIndex = (statusCycle.indexOf(appt.status) + 1) % statusCycle.length;
        return { ...appt, status: statusCycle[nextIndex] };
      }
      return appt;
    }));
  };

  const weekDays = useMemo(() => {
    const start = new Date(selectedDate);
    const day = start.getDay();
    const diff = start.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(start.setDate(diff));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return d;
    });
  }, [selectedDate]);

  const filteredData = useMemo(() => {
    return appointments.filter(appt => 
      appt.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appt.service.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, appointments]);

  const changeDate = (amount: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + (view === 'day' ? amount : amount * 7));
    setSelectedDate(newDate);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="relative min-h-screen p-4 md:p-8 bg-[#F9F3ED]">
      <div className={`max-w-7xl mx-auto space-y-6 md:space-y-8 transition-all duration-500 ${isFormOpen ? 'blur-md opacity-40 scale-[0.98]' : ''}`}>
        
        {/* HEADER */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#531C22]">Appointments</h2>
            <p className="text-[#AC9185] font-medium italic mt-1 text-sm">
              {view === 'day' ? formatDate(selectedDate) : `Week of ${formatDate(weekDays[0])}`}
            </p>
          </div>
          
          <button 
            onClick={() => setIsFormOpen(true)} 
            className="w-full sm:w-auto bg-white border border-[#D4AF37]/40 text-[#531C22] px-6 py-4 rounded-2xl flex items-center justify-center space-x-3 font-bold shadow-sm hover:shadow-md active:scale-95 transition-all group"
          >
            <div className="bg-[#531C22] p-1.5 rounded-lg">
              <Plus size={18} className="text-[#D4AF37]" />
            </div>
            <span className="uppercase text-[11px] tracking-widest">New Appointment</span>
          </button>
        </header>

        {/* CONTROLS */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center bg-[#E7D8CA]/30 p-4 rounded-[2rem] border border-white shadow-sm">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="flex items-center justify-between bg-white rounded-2xl p-1.5 shadow-sm border border-[#531C22]/5">
              <button onClick={() => changeDate(-1)} className="p-2.5 hover:bg-[#F9F3ED] rounded-xl text-[#531C22]"><ChevronLeft size={20} /></button>
              <div className="px-4 font-black text-[10px] uppercase tracking-widest min-w-[140px] text-center text-[#531C22]">
                {formatDate(selectedDate)}
              </div>
              <button onClick={() => changeDate(1)} className="p-2.5 hover:bg-[#F9F3ED] rounded-xl text-[#531C22]"><ChevronRight size={20} /></button>
            </div>

            <div className="flex bg-white rounded-2xl p-1.5 shadow-sm border border-[#531C22]/5">
              <button onClick={() => setView('day')} className={`flex-1 sm:flex-none px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'day' ? 'bg-[#531C22] text-white' : 'text-[#AC9185]'}`}>Day</button>
              <button onClick={() => setView('week')} className={`flex-1 sm:flex-none px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'week' ? 'bg-[#531C22] text-white' : 'text-[#AC9185]'}`}>Week</button>
            </div>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#D4AF37] w-4 h-4" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} 
              placeholder="Search client or service..." 
              className="w-full bg-white border border-[#E7D8CA]/50 rounded-2xl py-4 pl-14 pr-6 text-sm focus:ring-2 ring-[#D4AF37]/20 shadow-sm placeholder:text-[#AC9185]/50 outline-none" 
            />
          </div>
        </div>

        {/* MAIN VIEW */}
        <div className="min-h-[500px]">
          {view === 'day' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {timeSlots.map((time) => {
                const dateStr = selectedDate.toISOString().split('T')[0];
                const appt = filteredData.find(a => a.date === dateStr && a.time === time);
                
                return (
                  <div key={time} className={`group relative rounded-[2.5rem] p-6 transition-all border ${appt ? 'bg-white border-[#E7D8CA] shadow-sm' : 'bg-white/40 border-dashed border-[#531C22]/10 hover:bg-white'}`}>
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-xl border ${appt ? 'bg-[#531C22] text-[#D4AF37]' : 'bg-[#F9F3ED] text-[#AC9185]'}`}>
                          <Clock size={14} />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${appt ? 'text-[#531C22]' : 'text-[#AC9185]'}`}>{time}</span>
                      </div>
                      {!appt && <button onClick={() => setIsFormOpen(true)} className="sm:opacity-0 group-hover:opacity-100 p-2 text-[#D4AF37] hover:scale-110 transition-transform"><Plus size={20} /></button>}
                    </div>

                    {appt ? (
                      <div className="space-y-6">
                        <div>
                          <h4 className="font-serif font-bold text-[#531C22] text-xl truncate">{appt.client}</h4>
                          <p className="text-[#AC9185] text-[9px] font-black uppercase tracking-widest mt-1">{appt.service}</p>
                        </div>
                        
                        <div className="flex justify-between items-center pt-4 border-t border-[#F9F3ED]">
                          {/* DELETE LOGIC */}
                          {deleteId === appt.id ? (
                            <div className="flex items-center space-x-2 animate-in fade-in zoom-in-95 duration-200">
                                <button onClick={() => handleDelete(appt.id)} className="bg-red-500 text-white text-[8px] px-3 py-2 rounded-lg font-black uppercase">Confirm</button>
                                <button onClick={() => setDeleteId(null)} className="p-2 text-[#AC9185]"><X size={14} /></button>
                            </div>
                          ) : (
                            <button onClick={() => setDeleteId(appt.id)} className="p-2 text-[#AC9185]/40 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                          )}

                          {/* STATUS TOGGLE */}
                          <button 
                            onClick={() => toggleStatus(appt.id)}
                            className={`text-[8px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest border transition-colors ${
                                appt.status === 'Completed' ? 'bg-green-50 border-green-200 text-green-600' : 'bg-[#F9F3ED] border-[#D4AF37]/20 text-[#531C22]'
                            }`}
                          >
                            {appt.status}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="py-10 flex flex-col items-center justify-center space-y-2 cursor-pointer" onClick={() => setIsFormOpen(true)}>
                        <Plus size={18} className="text-[#AC9185]/30 group-hover:text-[#D4AF37]" />
                        <p className="text-[9px] font-black uppercase text-[#AC9185]/30">Available</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* WEEK VIEW */
            <div className="overflow-x-auto rounded-[2rem] border border-[#E7D8CA] bg-white shadow-sm">
                <div className="grid grid-cols-7 gap-px bg-[#E7D8CA] min-w-[1000px]">
                    {weekDays.map((day) => {
                        const dStr = day.toISOString().split('T')[0];
                        const dayAppts = filteredData.filter(a => a.date === dStr);
                        return (
                            <div key={dStr} className="bg-white p-6 min-h-[400px] space-y-4">
                                <div className="text-center pb-4 border-b border-[#F9F3ED]">
                                    <p className="text-[9px] font-black uppercase text-[#AC9185]">{day.toLocaleDateString('en-IN', { weekday: 'short' })}</p>
                                    <p className="text-2xl font-serif font-bold text-[#531C22]">{day.getDate()}</p>
                                </div>
                                {dayAppts.map(a => (
                                    <div key={a.id} className="p-3 bg-[#F9F3ED] rounded-xl border-l-4 border-[#D4AF37]">
                                        <p className="text-[8px] font-bold text-[#531C22] mb-1">{a.time}</p>
                                        <p className="text-[10px] font-bold text-[#531C22] truncate">{a.client}</p>
                                    </div>
                                ))}
                                <button onClick={() => setIsFormOpen(true)} className="w-full py-3 border-2 border-dashed border-[#E7D8CA] rounded-xl text-[#AC9185] hover:bg-[#F9F3ED] transition-all"><Plus size={16} className="mx-auto" /></button>
                            </div>
                        );
                    })}
                </div>
            </div>
          )}
        </div>
      </div>

      <AppointmentFormDrawer isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
}