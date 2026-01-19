'use client';

import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, Mail, Phone, MapPin, History, Wallet, Clock, 
  Plus, Star, FileText, AlertTriangle, MoreHorizontal, Edit, ChevronRight, Calendar, ExternalLink
} from 'lucide-react';
import AppointmentFormDrawer from '@/app/receptionist/appointments/AppointmentFormDrawer';

interface PortfolioProps {
  client: any;
  onBack: () => void;
}

export default function ClientPortfolio({ client, onBack }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState('history');
  const [isAppointmentDrawerOpen, setIsAppointmentDrawerOpen] = useState(false);

  // Luxury Light Theme Palette
  const goldAccent = "#D4AF37"; 
  const ivoryBg = "#F9F3ED";
  const espressoText = "#531C22";
  const softRose = "#AC9185";
  const lightSand = "#E7D8CA";

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#531C22] selection:bg-[#D4AF37]/10 pb-24 lg:pb-12">
      <AppointmentFormDrawer 
        isOpen={isAppointmentDrawerOpen} 
        onClose={() => setIsAppointmentDrawerOpen(false)} 
      />

      <main className="max-w-6xl mx-auto p-5 md:p-10 lg:p-16">
        
        {/* HEADER SECTION: Minimalist & Clean */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <button 
            onClick={onBack} 
            className="flex items-center gap-4 group px-4 py-2 -ml-4 hover:bg-[#F9F3ED] rounded-full transition-all"
          >
            <div className="bg-white border border-[#E7D8CA] p-2.5 rounded-full shadow-sm group-hover:border-[#D4AF37] group-hover:shadow-md transition-all">
              <ArrowLeft size={20} style={{ color: goldAccent }} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#AC9185]">Guest Registry</span>
              <span className="text-xs font-bold text-[#531C22]">Back to Directory</span>
            </div>
          </button>

          <button 
            onClick={() => setIsAppointmentDrawerOpen(true)}
            style={{ borderColor: goldAccent, color: espressoText }}
            className="w-full sm:w-auto bg-white border-2 px-10 py-4 rounded-2xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-[0.2em] shadow-sm hover:shadow-gold-xl hover:bg-[#F9F3ED] transition-all active:scale-95"
          >
            <Calendar size={18} style={{ color: goldAccent }} />
            New Appointment
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: IDENTITY BLOCK */}
          <div className="lg:col-span-4 space-y-6 animate-in slide-in-from-left-6 duration-700">
            <div className="bg-white rounded-[3rem] border border-[#E7D8CA]/50 p-8 md:p-10 shadow-xl shadow-black/[0.01] relative overflow-hidden text-center">
              {/* Decorative Circle Background */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#F9F3ED] rounded-full opacity-50" />
              
              <div className="relative inline-block mb-8">
                <div 
                  style={{ border: `2px solid ${goldAccent}` }}
                  className="w-28 h-28 md:w-36 md:h-36 rounded-[2.5rem] bg-gradient-to-br from-white to-[#F9F3ED] flex items-center justify-center text-[#531C22] text-4xl md:text-5xl font-serif shadow-xl"
                >
                  {client.initials || 'VS'}
                </div>
                <div className="absolute -bottom-2 -right-2 bg-white p-2.5 rounded-2xl shadow-lg border border-[#E7D8CA]">
                  <Star size={20} style={{ color: goldAccent }} fill="currentColor" />
                </div>
              </div>
              
              <h2 className="text-3xl font-serif font-bold mb-2">{client.name}</h2>
              <span style={{ color: goldAccent }} className="text-[10px] font-black uppercase tracking-[0.3em] bg-[#F9F3ED] px-4 py-1.5 rounded-full">
                {client.tier || 'Gold'} Elite
              </span>

              <div className="mt-12 space-y-4 text-left border-t border-[#F9F3ED] pt-8">
                <div className="flex items-center gap-4 group/item">
                  <div className="w-10 h-10 rounded-xl bg-[#F9F3ED] flex items-center justify-center text-[#D4AF37]">
                    <Phone size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase text-[#AC9185] tracking-widest">Mobile</span>
                    <span className="text-sm font-bold">{client.phone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 group/item">
                  <div className="w-10 h-10 rounded-xl bg-[#F9F3ED] flex items-center justify-center text-[#D4AF37]">
                    <Mail size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase text-[#AC9185] tracking-widest">Email</span>
                    <span className="text-sm font-bold truncate">{client.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* QUICK STATS */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-[2rem] border border-[#E7D8CA]/40 text-center shadow-sm">
                <p style={{ color: goldAccent }} className="text-2xl font-serif font-bold">{client.visits}</p>
                <p className="text-[9px] font-black uppercase tracking-widest text-[#AC9185]">Visits</p>
              </div>
              <div className="bg-white p-6 rounded-[2rem] border border-[#E7D8CA]/40 text-center shadow-sm">
                <p style={{ color: goldAccent }} className="text-2xl font-serif font-bold">₹{client.spent?.toLocaleString('en-IN')}</p>
                <p className="text-[9px] font-black uppercase tracking-widest text-[#AC9185]">Spent</p>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTENT TABS */}
          <div className="lg:col-span-8 space-y-8 animate-in slide-in-from-bottom-6 duration-700">
            
            {/* ALERT BOX: Gold Minimalist */}
            <div style={{ borderColor: goldAccent }} className="bg-white border-l-4 rounded-[2rem] p-6 shadow-sm flex items-start gap-6 border-y border-r border-[#E7D8CA]/40">
              <div style={{ backgroundColor: '#F9F3ED' }} className="p-4 rounded-2xl text-[#D4AF37]">
                <AlertTriangle size={24} />
              </div>
              <div className="flex-1">
                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] mb-1 text-[#531C22]">Health & Sensitivities</h5>
                <p className="text-sm text-[#AC9185] italic leading-relaxed">
                  "{client.medicalNotes || "No specific guest sensitivities recorded for this profile."}"
                </p>
              </div>
            </div>

            {/* TAB SYSTEM */}
            <div className="bg-white/50 backdrop-blur-sm p-1.5 rounded-2xl border border-[#E7D8CA]/30 inline-flex w-full overflow-x-auto no-scrollbar">
              {['history', 'preferences', 'documents'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 min-w-[120px] py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${
                    activeTab === tab 
                      ? 'bg-white text-[#531C22] shadow-md' 
                      : 'text-[#AC9185] hover:text-[#531C22]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* TAB CONTENT: HISTORY */}
            {activeTab === 'history' && (
              <div className="grid gap-4 animate-in fade-in zoom-in-95 duration-500">
                {[
                  { id: '1', date: 'Jan 10, 2026', service: 'HydraFacial Luxury', expert: 'Dr. Ananya', price: 8500, status: 'Complete' },
                  { id: '2', date: 'Dec 15, 2025', service: 'Keratin Smoothing', expert: 'Mark S.', price: 12000, status: 'Complete' },
                ].map((t) => (
                  <div key={t.id} className="group bg-white border border-[#E7D8CA]/50 rounded-[2.5rem] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 hover:shadow-xl hover:shadow-[#D4AF37]/5 hover:border-[#D4AF37]/20 transition-all">
                    <div className="flex items-center gap-5 w-full sm:w-auto">
                      <div className="w-16 h-16 rounded-[1.5rem] bg-[#F9F3ED] flex items-center justify-center group-hover:bg-white group-hover:shadow-inner transition-all">
                        <Clock size={22} style={{ color: goldAccent }} />
                      </div>
                      <div>
                        <p className="text-base font-bold text-[#531C22]">{t.service}</p>
                        <p className="text-[10px] text-[#AC9185] font-black uppercase tracking-widest">{t.date} • {t.expert}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-10">
                      <div className="text-right">
                        <p className="text-xl font-serif font-bold text-[#531C22]">₹{t.price.toLocaleString('en-IN')}</p>
                        <span className="text-[9px] font-black text-[#D4AF37] uppercase tracking-widest flex items-center gap-1.5 justify-end">
                           Paid <ExternalLink size={10} />
                        </span>
                      </div>
                      <ChevronRight size={18} className="text-[#E7D8CA] group-hover:text-[#D4AF37] transition-all" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB CONTENT: PREFERENCES */}
            {activeTab === 'preferences' && (
              <div className="bg-white rounded-[3rem] border border-[#E7D8CA]/50 p-10 shadow-sm animate-in fade-in duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <h6 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#AC9185] mb-6">Service Notes</h6>
                    <div className="flex flex-wrap gap-3">
                      {['Firm Pressure', 'Warm Tea'].map(tag => (
                        <span key={tag} className="px-5 py-2.5 bg-[#F9F3ED] text-[#531C22] text-[10px] font-bold rounded-xl">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="border-l border-[#F9F3ED] pl-10">
                    <h6 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#AC9185] mb-6">Product Preferences</h6>
                    <div className="flex flex-wrap gap-3">
                      {['Organic Oils', 'No Scent'].map(tag => (
                        <span key={tag} className="px-5 py-2.5 bg-[#F9F3ED] text-[#531C22] text-[10px] font-bold rounded-xl">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .shadow-gold-xl { box-shadow: 0 20px 40px -15px rgba(212, 175, 55, 0.15); }
      `}</style>
    </div>
  );
}