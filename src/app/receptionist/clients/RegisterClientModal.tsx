'use client';

import React, { useState } from 'react';
import { X, User, Mail, Phone, History, Wallet, Siren, Sparkles, ShieldCheck } from 'lucide-react';

interface RegisterClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (client: any) => void;
}

export default function RegisterClientModal({ isOpen, onClose, onSave }: RegisterClientModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    address: '',
    tier: 'Standard',
    emergencyContact: '',
    medicalNotes: '',
    visits: '0',
    spent: '0'
  });

  // Theme Constants
  const goldBrand = "#D4AF37";
  const burgundyBrand = "#4A1D1F"; 
  const pearlBg = "#FDFCFB";
  const creamCard = "#F9F6F2";
  const espressoText = "#531C22";
  const mutedTaupe = "#AC9185";

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      visits: parseInt(formData.visits) || 0,
      spent: parseFloat(formData.spent) || 0
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-2 sm:p-4 bg-[#531C22]/40 backdrop-blur-md overflow-y-auto">
      <div 
        style={{ backgroundColor: pearlBg }}
        className="w-full max-w-5xl rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-hidden my-auto border border-white"
      >
        
        {/* Header */}
        <div className="p-6 md:p-8 pb-2 md:pb-4 flex justify-between items-start sticky top-0 bg-[#FDFCFB]/90 backdrop-blur-md z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles size={16} style={{ color: goldBrand }} />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: mutedTaupe }}>Guest Registry</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-serif font-bold tracking-tight" style={{ color: espressoText }}>New Client Profile</h3>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 md:p-3 bg-[#F9F6F2] hover:bg-[#E7D8CA]/30 rounded-full transition-all border border-[#E7D8CA]/30"
          >
            <X size={20} style={{ color: espressoText }} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 pt-2 md:pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6 md:gap-y-8">
            
            {/* Identity & Membership Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-[#E7D8CA]/50 pb-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: goldBrand }} />
                <h4 className="font-black uppercase tracking-widest text-[9px] md:text-[10px]" style={{ color: mutedTaupe }}>Identity & Tier</h4>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Full Legal Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: goldBrand }} size={18} />
                    <input 
                      required 
                      placeholder="Rahul Sharma" 
                      style={{ backgroundColor: creamCard }}
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-transparent focus:border-[#D4AF37] outline-none text-sm font-medium" 
                      value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Join Date</label>
                    <input 
                      type="date" 
                      required 
                      style={{ backgroundColor: creamCard }}
                      className="w-full px-4 py-3.5 rounded-2xl border border-transparent outline-none text-sm font-medium" 
                      value={formData.dob} onChange={(e) => setFormData({...formData, dob: e.target.value})} 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Gender</label>
                    <select 
                      required 
                      style={{ backgroundColor: creamCard }}
                      className="w-full px-4 py-3.5 rounded-2xl border border-transparent outline-none text-sm font-medium appearance-none"
                      value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value})}>
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {/* Tier/Visits/Rev Row */}
                  <div className="space-y-1.5">
                    <label className="text-[8px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Tier</label>
                    <select 
                      style={{ backgroundColor: creamCard }}
                      className="w-full px-2 py-3.5 rounded-xl border border-transparent font-black text-[9px] md:text-[10px] uppercase"
                      value={formData.tier} onChange={(e) => setFormData({...formData, tier: e.target.value})}>
                      <option value="Standard">Std</option>
                      <option value="Silver">Silver</option>
                      <option value="Gold">Gold</option>
                      <option value="Platinum">Plat</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[8px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Visits</label>
                    <div className="relative">
                      <History className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: goldBrand }} size={14} />
                      <input 
                        type="number" 
                        style={{ backgroundColor: creamCard }}
                        className="w-full pl-8 md:pl-9 pr-2 py-3.5 rounded-xl border border-transparent text-xs font-bold" 
                        value={formData.visits} onChange={(e) => setFormData({...formData, visits: e.target.value})} 
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[8px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Rev (₹)</label>
                    <div className="relative">
                      <Wallet className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: goldBrand }} size={14} />
                      <input 
                        type="number" 
                        style={{ backgroundColor: creamCard }}
                        className="w-full pl-8 md:pl-9 pr-2 py-3.5 rounded-xl border border-transparent text-xs font-bold" 
                        value={formData.spent} onChange={(e) => setFormData({...formData, spent: e.target.value})} 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & Safety Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-[#E7D8CA]/50 pb-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: goldBrand }} />
                <h4 className="font-black uppercase tracking-widest text-[9px] md:text-[10px]" style={{ color: mutedTaupe }}>Contact & Safety</h4>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: goldBrand }} size={16} />
                      <input 
                        type="email" 
                        required 
                        placeholder="rahul@email.com" 
                        style={{ backgroundColor: creamCard }}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-transparent text-sm font-medium"
                        value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} 
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: goldBrand }} size={16} />
                      <input 
                        required 
                        placeholder="+91..." 
                        style={{ backgroundColor: creamCard }}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-transparent text-sm font-medium"
                        value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Emergency Contact</label>
                  <div className="relative">
                    <Siren className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: goldBrand }} size={16} />
                    <input 
                      placeholder="Name / Number" 
                      style={{ backgroundColor: creamCard }}
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-transparent text-sm font-medium"
                      value={formData.emergencyContact} onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: mutedTaupe }}>Notes & Allergies</label>
                  <textarea 
                    rows={4} 
                    placeholder="Skin sensitivities, allergies..." 
                    style={{ backgroundColor: creamCard }}
                    className="w-full px-5 py-4 rounded-2xl border border-transparent focus:border-[#D4AF37] outline-none text-sm font-medium resize-none"
                    value={formData.medicalNotes} onChange={(e) => setFormData({...formData, medicalNotes: e.target.value})} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Button - Updated Design */}
          <div className="mt-8 md:mt-14 flex justify-center pb-4">
            <button 
              type="submit" 
              style={{ 
                backgroundColor: 'white', 
                borderColor: burgundyBrand, 
                color: burgundyBrand 
              }}
              className="w-full md:w-auto md:px-20 py-4 md:py-5 rounded-full border-2 font-black text-[10px] md:text-xs uppercase tracking-[0.3em] shadow-lg hover:bg-[#4A1D1F] hover:text-white transition-all active:scale-[0.98] flex items-center justify-center gap-4 group"
            >
              <div 
                style={{ borderColor: burgundyBrand }}
                className="border p-1.5 rounded-lg flex items-center justify-center group-hover:border-white transition-colors"
              >
                 <ShieldCheck size={18} />
              </div>
              Register Premium Guest
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}