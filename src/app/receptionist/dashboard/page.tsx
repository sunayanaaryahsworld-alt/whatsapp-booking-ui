'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, UserPlus, Calendar, Receipt, CalendarDays, 
  IndianRupee, Users, Clock, Search, Sparkles, Star, Scissors, ArrowLeft
} from 'lucide-react';

const springTransition = { type: 'spring', stiffness: 260, damping: 20 };

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: springTransition }
};

export default function DashboardPage() {
  // State must be inside the component
  const [activeTab, setActiveTab] = useState<'agenda' | 'schedule'>('agenda');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [appointments] = useState([
    { id: 1, name: "Ananya Patel", service: "Bridal Package & Spa", time: "05:30 PM", initial: "AP", status: "In Salon" },
    { id: 2, name: "Rohan Sharma", service: "Hair Cut & Grooming", time: "06:15 PM", initial: "RS", status: "Confirmed" },
    { id: 3, name: "Meera Gupta", service: "Deep Tissue Massage", time: "07:00 PM", initial: "MG", status: "Confirmed" },
  ]);

  const filteredAppointments = useMemo(() => {
    return appointments.filter(app => 
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.service.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, appointments]);

  if (!isMounted) return null;

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full min-h-screen bg-[#F9F3ED] px-4 sm:px-6 md:px-10 lg:px-8 xl:px-14 pb-16 pt-8 space-y-8 md:space-y-12 overflow-x-hidden" 
    >
      
      {/* 1. WELCOME HEADER */}
      <motion.header variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-3">
            <Sparkles className="text-[#D4AF37] w-6 h-6 animate-pulse shrink-0" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#531C22]">Namaste, Sarah</h2>
          </div>
          <p className="text-[#AC9185] font-medium italic mt-2 text-sm sm:text-base">
            Monday, 12th January 2026 • <span className="text-[#531C22] font-bold not-italic">04:30 PM</span>
          </p>
        </div>
      </motion.header>

      {/* 2. QUICK ACTIONS GRID */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6">
        <Link href="/receptionist/appointments">
          <motion.div 
            whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)" }}
            whileTap={{ scale: 0.97 }}
            className="bg-white p-6 xl:p-8 rounded-[2rem] xl:rounded-[2.5rem] flex flex-col justify-between h-52 lg:h-60 shadow-sm border border-[#E7D8CA]/50 cursor-pointer group transition-all"
          >
            <div className="bg-[#F9F3ED] w-12 h-12 xl:w-14 xl:h-14 rounded-2xl flex items-center justify-center border border-[#D4AF37]/30 shadow-sm">
              <Plus size={28} className="text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="text-xl xl:text-2xl font-bold text-[#531C22] tracking-tight">New Booking</h4>
              <p className="text-[10px] text-[#AC9185] font-bold uppercase tracking-widest mt-1">Instant Appointment</p>
            </div>
          </motion.div>
        </Link>
        
        <ActionCard href="/receptionist/clients" icon={<UserPlus size={24} />} title="Add Client" desc="New membership" />
        <ActionCard href="/receptionist/staff" icon={<Calendar size={24} />} title="Staff Roster" desc="Duty assignments" />
        <ActionCard href="/receptionist/billing" icon={<Receipt size={24} />} title="Quick Bill" desc="GST Invoice" />
      </motion.div>

      {/* 3. METRICS GRID */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 xl:gap-6">
        <StatCard label="Bookings" value="28" icon={CalendarDays} />
        <StatCard label="Revenue" value="₹34,250" icon={IndianRupee} />
        <StatCard label="Clients" value="1,482" icon={Users} />
        <StatCard label="Services" value="45" icon={Scissors} />
      </motion.div>

      {/* 4. MAIN WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-10">
        
        {/* LEFT PANEL: Dynamic Content based on activeTab */}
        <motion.div variants={itemVariants} className="lg:col-span-7 xl:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'agenda' ? (
              <motion.div
                key="agenda-view"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-serif font-bold text-[#531C22]">Agenda Today</h3>
                <div className="bg-white p-5 sm:p-8 rounded-[2rem] xl:rounded-[2.5rem] shadow-sm border border-[#E7D8CA]/50 min-h-[400px]">
                  <div className="relative group w-full mb-8">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37] w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="Search appointments..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-[#F9F3ED]/50 border border-[#E7D8CA]/30 rounded-xl xl:rounded-2xl py-3.5 pl-12 pr-6 text-sm focus:ring-2 ring-[#D4AF37]/20 outline-none transition-all" 
                    />
                  </div>
                  <div className="space-y-4">
                    {filteredAppointments.length > 0 ? (
                      filteredAppointments.map((app, idx) => (
                        <AppointmentRow key={app.id} index={idx} {...app} />
                      ))
                    ) : (
                      <div className="h-64 flex flex-col items-center justify-center text-[#AC9185] space-y-3">
                        <Search size={48} className="opacity-20 text-[#D4AF37]" />
                        <p className="font-serif italic text-lg text-[#531C22]/60">No appointments found</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="schedule-view"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-serif font-bold text-[#531C22]">Staff Attendance</h3>
                  <button 
                    onClick={() => setActiveTab('agenda')}
                    className="flex items-center space-x-2 text-[#D4AF37] hover:text-[#531C22] transition-colors font-bold text-sm"
                  >
                    <ArrowLeft size={16} />
                    <span>Back to Agenda</span>
                  </button>
                </div>
                <div className="bg-white p-8 rounded-[2rem] xl:rounded-[2.5rem] shadow-sm border border-[#E7D8CA]/50 min-h-[400px]">
                   <div className="space-y-6">
                      <p className="text-[#AC9185] italic">Live shift management and clock-in status.</p>
                      <StaffItem name="Vikram Singh" role="Senior Stylist" tasks={6} showStatus={true} />
                      <StaffItem name="Priya Das" role="Massage Therapist" tasks={4} showStatus={true} />
                      <StaffItem name="Arjun Rao" role="Esthetician" tasks={5} showStatus={true} />
                      <StaffItem name="Sonia Khan" role="Nail Artist" tasks={2} showStatus={true} />
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* RIGHT PANEL: STAFF MINI-LIST */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-5 xl:col-span-4 bg-white p-6 xl:p-8 rounded-[2rem] xl:rounded-[2.5rem] shadow-sm border border-[#E7D8CA]/50 flex flex-col h-fit"
        >
          <div className="flex justify-between items-center mb-8 xl:mb-10">
            <h3 className="font-serif font-bold text-xl text-[#531C22]">On Duty</h3>
            <span className="flex items-center space-x-2 text-[10px] bg-[#F9F3ED] border border-[#D4AF37]/20 text-[#531C22] px-3 py-1.5 xl:px-4 xl:py-2 rounded-full font-black shadow-sm shrink-0">
              <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" />
              <span>12 ACTIVE</span>
            </span>
          </div>
          
          <div className="space-y-6 xl:space-y-8">
            <StaffItem name="Vikram Singh" role="Senior Stylist" tasks={6} />
            <StaffItem name="Priya Das" role="Massage Therapist" tasks={4} />
            <StaffItem name="Arjun Rao" role="Esthetician" tasks={5} />
          </div>

          <motion.button 
            onClick={() => setActiveTab('schedule')}
            whileHover={{ scale: 1.02, backgroundColor: '#F9F3ED' }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-10 xl:mt-12 py-4 rounded-xl xl:rounded-2xl bg-[#F9F3ED]/50 text-[#531C22] text-[10px] xl:text-[11px] font-black uppercase tracking-widest border border-[#D4AF37]/10 transition-colors"
          >
            Manage Attendance
          </motion.button>
        </motion.div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </motion.div>
  );
}

// --- SUB-COMPONENTS ---

function ActionCard({ icon, title, desc, href }: any) {
  return (
    <Link href={href}>
      <motion.div 
        whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)" }}
        className="bg-white p-6 xl:p-8 rounded-[2rem] xl:rounded-[2.5rem] flex flex-col justify-between h-52 lg:h-60 shadow-sm border border-[#E7D8CA]/50 cursor-pointer group transition-all"
      >
        <div className="text-[#D4AF37] bg-[#F9F3ED] w-12 h-12 xl:w-14 xl:h-14 flex items-center justify-center rounded-2xl border border-[#D4AF37]/30 shadow-sm transition-transform group-hover:scale-110 shrink-0">
          {icon}
        </div>
        <div className="mt-4">
          <h4 className="text-xl xl:text-2xl font-bold text-[#531C22] tracking-tight leading-tight">{title}</h4>
          <p className="text-[10px] text-[#AC9185] uppercase font-black tracking-widest mt-1">{desc}</p>
        </div>
      </motion.div>
    </Link>
  );
}

function StatCard({ label, value, icon: Icon }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.03 }}
      className="bg-white p-4 sm:p-6 rounded-[1.5rem] xl:rounded-[2rem] border border-[#E7D8CA]/50 shadow-sm transition-all flex flex-col items-start"
    >
      <div className="text-[#D4AF37] p-2 bg-[#F9F3ED] rounded-xl border border-[#D4AF37]/20 shadow-sm mb-3">
        <Icon size={20} />
      </div>
      <p className="text-[9px] font-black uppercase tracking-widest text-[#AC9185] mb-1">{label}</p>
      <h3 className="text-xl sm:text-2xl font-black text-[#531C22] tracking-tighter">{value}</h3>
    </motion.div>
  );
}

function AppointmentRow({ name, service, time, initial, status }: any) {
  return (
    <motion.div 
      layout
      whileHover={{ x: 8 }}
      className="flex items-center justify-between p-4 sm:p-5 bg-[#F9F3ED]/40 rounded-[1.5rem] xl:rounded-[1.8rem] border border-[#E7D8CA]/20 shadow-sm transition-all"
    >
      <div className="flex items-center space-x-3 sm:space-x-5 min-w-0">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white flex items-center justify-center font-bold text-[#D4AF37] text-sm sm:text-base border border-[#D4AF37]/30 shrink-0">
          {initial}
        </div>
        <div className="min-w-0">
          <p className="font-bold text-[#531C22] text-sm sm:text-base leading-tight truncate">{name}</p>
          <p className="text-[10px] sm:text-xs text-[#AC9185] font-medium italic truncate">{service}</p>
        </div>
      </div>
      <div className="text-right shrink-0 ml-4">
        <p className="text-sm sm:text-base font-black text-[#531C22] tracking-tighter">{time}</p>
        <span className="text-[7px] sm:text-[8px] px-2 py-0.5 rounded-full bg-white text-[#AC9185] font-black uppercase border border-[#E7D8CA]/50">
          {status}
        </span>
      </div>
    </motion.div>
  );
}

function StaffItem({ name, role, tasks, showStatus = false }: any) {
  return (
    <div className="flex items-center justify-between group">
      <div className="flex items-center space-x-3 sm:space-x-4 min-w-0">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F9F3ED] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] text-xs font-black shadow-sm shrink-0 group-hover:bg-[#531C22] group-hover:text-white transition-colors">
          {name[0]}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#531C22] truncate">{name}</p>
          <p className="text-[9px] sm:text-[10px] text-[#AC9185] font-black uppercase truncate">{role}</p>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        {showStatus && (
          <div className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-full border border-green-100 uppercase">
            On Duty
          </div>
        )}
        <div className="text-right bg-[#F9F3ED]/60 px-2 sm:px-3 py-1 rounded-lg xl:rounded-xl shadow-sm border border-[#E7D8CA]/20 shrink-0">
          <p className="text-[10px] sm:text-xs font-black text-[#531C22]">{tasks} Tasks</p>
        </div>
      </div>
    </div>
  );
}