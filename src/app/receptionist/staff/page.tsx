'use client';

import React, { useState, useMemo, useEffect } from 'react';
import AddStaffModal from './AddStaffModal'; 
import { 
  Search, Edit3, Power, ArrowRight, TrendingUp, 
  Award, Star, ShieldCheck, Printer, Calendar, 
  ChevronRight, Target, Zap, Clock, User, CheckCircle2
} from 'lucide-react';

// STAGE 1: Data Definitions & Interfaces
interface Staff {
  id: number;
  name: string;
  role: string;
  status: 'On Duty' | 'Off Duty';
  appointments: number;
  revenue: number;
  image: string;
  shift: string;
  progress: number; // For the schedule visualizer
}

export default function StaffManagementSystem() {
  const [activeTab, setActiveTab] = useState<'team' | 'schedule' | 'profile'>('team');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => { 
    setIsMounted(true); 
  }, []);

  // STAGE 2: Logical Data State
  const [staffMembers, setStaffMembers] = useState<Staff[]>([
    { id: 1, name: "Ananya Sharma", role: "SENIOR HAIR STYLIST", status: "On Duty", appointments: 12, revenue: 8500, image: "https://i.pravatar.cc/150?u=ananya", shift: "10:00 AM - 07:00 PM", progress: 65 },
    { id: 2, name: "Rohan Malhotra", role: "MASSAGE THERAPIST", status: "On Duty", appointments: 8, revenue: 6200, image: "https://i.pravatar.cc/150?u=rohan", shift: "11:00 AM - 08:00 PM", progress: 40 },
    { id: 3, name: "Priya Patel", role: "NAIL ARTIST", status: "Off Duty", appointments: 15, revenue: 4200, image: "https://i.pravatar.cc/150?u=priya", shift: "09:00 AM - 06:00 PM", progress: 100 }
  ]);

  const filteredStaff = useMemo(() => {
    return staffMembers.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, staffMembers]);

  const toggleStatus = (id: number) => {
    setStaffMembers(prev => prev.map(s => s.id === id ? 
      { ...s, status: s.status === "On Duty" ? "Off Duty" : "On Duty" } : s
    ));
  };

  const handleViewAnalytics = (staff: Staff) => {
    setSelectedStaff(staff);
    setActiveTab('profile');
  };

  return (
    <div className="min-h-screen bg-[#F9F3ED] pb-20 px-4 md:px-12 font-sans overflow-x-hidden selection:bg-[#531C22]/10">
      
      {/* HEADER */}
      <header className={`pt-12 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 transition-all duration-1000 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <div className="space-y-1">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#531C22] tracking-tight">Management</h1>
          <p className="text-[#531C22]/50 font-medium text-sm">Real-time dashboard for your professional team</p>
        </div>

        <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
          <div className="relative flex-1 sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#531C22]/20" size={16} />
            <input 
              type="text"
              placeholder="Search team..."
              className="w-full bg-white border-none rounded-2xl py-3.5 pl-11 pr-4 text-xs shadow-sm outline-none focus:ring-1 ring-[#531C22]/10 transition-all"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button 
            onClick={() => { setSelectedStaff(null); setIsModalOpen(true); }}
            className="bg-[#531C22] text-white px-6 py-3.5 rounded-2xl font-bold text-[9px] uppercase tracking-[0.2em] shadow-lg shadow-[#531C22]/20 hover:-translate-y-0.5 transition-all"
          >
            ADD STAFF MEMBER
          </button>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="flex gap-2 mb-10 overflow-x-auto pb-2 no-scrollbar">
        {(['team', 'schedule', 'profile'] as const).map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all border-2 ${
              activeTab === tab 
                ? 'bg-[#531C22] text-white border-[#531C22] shadow-md scale-105' 
                : 'bg-white text-[#531C22]/40 border-transparent hover:border-[#531C22]/10'
            }`}
          >
            {tab === 'team' ? 'DIRECTORY' : tab}
          </button>
        ))}
      </nav>

      <main>
        {/* DIRECTORY VIEW */}
        {activeTab === 'team' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStaff.map((staff, idx) => (
              <div 
                key={staff.id} 
                style={{ animation: `hardPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`, animationDelay: `${idx * 100}ms` }}
                className="opacity-0 bg-white p-7 rounded-[2.2rem] shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-xl transition-all duration-500 group"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="relative">
                    <img src={staff.image} className="w-14 h-14 rounded-full object-cover border-2 border-[#F9F3ED]" alt="" />
                    <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${staff.status === 'On Duty' ? 'bg-green-500' : 'bg-gray-300'}`} />
                  </div>
                  <button onClick={() => { setSelectedStaff(staff); setIsModalOpen(true); }} className="p-2.5 rounded-xl bg-[#F9F3ED] text-[#531C22] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit3 size={14} />
                  </button>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#531C22]">{staff.name}</h3>
                <p className="text-[9px] text-[#D4AF37] font-black uppercase tracking-[0.2em] mb-6">{staff.role}</p>
                
                <div className="grid grid-cols-2 gap-4 border-t border-gray-50 pt-5 mb-7">
                  <div><span className="block text-lg font-bold text-[#531C22]">{staff.appointments}</span><span className="text-[8px] text-gray-300 uppercase font-bold">Tasks</span></div>
                  <div className="text-right"><span className="block text-lg font-bold text-[#531C22]">₹{staff.revenue}</span><span className="text-[8px] text-gray-300 uppercase font-bold">Revenue</span></div>
                </div>

                <button 
                  onClick={() => handleViewAnalytics(staff)}
                  className="w-full py-4 rounded-2xl bg-[#F9F3ED] text-[#531C22] text-[9px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-[#531C22] hover:text-white transition-all shadow-sm"
                >
                  DETAILED ANALYTICS <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* SCHEDULE VIEW */}
        {activeTab === 'schedule' && (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700 space-y-6">
            <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-[#F9F3ED] p-4 rounded-2xl text-[#531C22]"><Calendar size={24}/></div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#531C22]">Daily Shift Roster</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Today: {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
              <button className="px-6 py-3 bg-[#531C22] text-white rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                <Printer size={16}/> Export Roster
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {staffMembers.map((staff, idx) => (
                <div 
                  key={staff.id} 
                  style={{ animation: `hardPop 0.5s ease-out forwards`, animationDelay: `${idx * 100}ms` }}
                  className="opacity-0 bg-white p-6 rounded-[2.5rem] border border-gray-50 flex flex-col md:flex-row items-center gap-6 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-4 w-full md:w-1/4">
                    <img src={staff.image} className="w-12 h-12 rounded-full border-2 border-[#F9F3ED]" alt="" />
                    <div>
                      <h4 className="font-bold text-[#531C22]">{staff.name}</h4>
                      <p className="text-[8px] text-[#D4AF37] font-black uppercase tracking-tighter">{staff.role}</p>
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    <div className="flex justify-between text-[9px] font-black text-gray-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Clock size={10}/> {staff.shift}</span>
                      <span>{staff.progress}% Complete</span>
                    </div>
                    <div className="h-2 w-full bg-[#F9F3ED] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#531C22] transition-all duration-1000" 
                        style={{ width: `${staff.progress}%` }} 
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                    <div className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest ${staff.status === 'On Duty' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
                      {staff.status}
                    </div>
                    <button 
                      onClick={() => toggleStatus(staff.id)}
                      className="p-3 bg-[#F9F3ED] text-[#531C22] rounded-xl hover:bg-[#531C22] hover:text-white transition-all"
                    >
                      <Power size={16}/>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROFILE VIEW */}
        {activeTab === 'profile' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#F9F3ED] shadow-lg">
                  {selectedStaff ? <img src={selectedStaff.image} className="w-full h-full object-cover" /> : <User className="w-full h-full p-6 text-gray-200" />}
                </div>
                <div className="absolute -bottom-2 -right-2 bg-[#D4AF37] p-2 rounded-full text-white shadow-md"><Award size={20}/></div>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#531C22]">{selectedStaff?.name || "Global Statistics"}</h2>
                <p className="text-[#D4AF37] text-xs font-black tracking-[0.3em] uppercase mt-2">{selectedStaff?.role || "View team metrics"}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Rating', val: '4.9', icon: Star, color: 'text-yellow-500' },
                { label: 'Growth', val: '+12%', icon: TrendingUp, color: 'text-green-500' },
                { label: 'Status', val: 'Elite', icon: ShieldCheck, color: 'text-[#531C22]' },
                { label: 'Satisfaction', val: '99%', icon: CheckCircle2, color: 'text-[#D4AF37]' }
              ].map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-50 text-center shadow-sm">
                  <stat.icon size={24} className={`mx-auto mb-4 ${stat.color}`} />
                  <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-xl md:text-2xl font-serif font-bold text-[#531C22]">{stat.val}</p>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm">
               <h4 className="text-xl font-serif font-bold text-[#531C22] mb-8 flex items-center gap-2"><Target size={20}/> Performance Matrix</h4>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {['Productivity', 'Punctuality', 'Client Retention'].map((skill, i) => (
                    <div key={i} className="space-y-3">
                       <div className="flex justify-between text-[10px] font-black text-[#531C22] uppercase tracking-widest">
                          <span>{skill}</span>
                          <span>{85 + (i*5)}%</span>
                       </div>
                       <div className="h-1.5 w-full bg-[#F9F3ED] rounded-full overflow-hidden">
                          <div className="h-full bg-[#D4AF37]" style={{ width: `${85 + (i*5)}%` }} />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}
      </main>

      <AddStaffModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} initialData={selectedStaff} />

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes hardPop {
          0% { opacity: 0; transform: scale(0.9) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}