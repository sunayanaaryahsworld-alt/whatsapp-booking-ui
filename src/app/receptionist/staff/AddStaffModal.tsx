'use client';

import React from 'react';
import { X, Check, User, Mail, Phone, Briefcase, Clock, Hash, Star } from 'lucide-react';

interface AddStaffModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (e: React.FormEvent<HTMLFormElement>) => void;
  selectedStaff: any;
}

export default function AddStaffModal({ isOpen, onClose, onSave, selectedStaff }: AddStaffModalProps) {
  if (!isOpen && !selectedStaff) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#2D1B1C]/60 backdrop-blur-md animate-in fade-in duration-300" 
        onClick={onClose} 
      />
      
      {/* Modal Container */}
      <div className="relative bg-[#F5EBE0] w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 cubic-bezier(0.16, 1, 0.3, 1)">
        
        {/* Header */}
        <div className="bg-[#4A1D1F] p-8 text-white flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-2xl">
               <User size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold">
                {selectedStaff ? 'Update Staff Profile' : 'New Team Member'}
              </h3>
              <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Employee Management System</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all hover:rotate-90">
            <X size={24}/>
          </button>
        </div>
        
        {/* Form Body */}
        <form onSubmit={onSave} className="p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase text-[#2D1B1C]/40 ml-1 tracking-widest">
                <User size={12} /> Full Name
              </label>
              <input 
                required
                name="name"
                type="text" 
                defaultValue={selectedStaff?.name || ''} 
                placeholder="John Doe" 
                className="w-full bg-white border-none rounded-2xl py-4 px-5 text-sm focus:ring-4 ring-[#4A1D1F]/10 transition-all outline-none shadow-sm" 
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase text-[#2D1B1C]/40 ml-1 tracking-widest">
                <Mail size={12} /> Email Address
              </label>
              <input 
                required
                name="email"
                type="email" 
                defaultValue={selectedStaff?.email || ''} 
                placeholder="john@example.com" 
                className="w-full bg-white border-none rounded-2xl py-4 px-5 text-sm focus:ring-4 ring-[#4A1D1F]/10 transition-all outline-none shadow-sm" 
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase text-[#2D1B1C]/40 ml-1 tracking-widest">
                <Phone size={12} /> Phone Number
              </label>
              <input 
                required
                name="phone"
                type="tel" 
                defaultValue={selectedStaff?.phone || ''} 
                placeholder="+91 00000 00000" 
                className="w-full bg-white border-none rounded-2xl py-4 px-5 text-sm focus:ring-4 ring-[#4A1D1F]/10 transition-all outline-none shadow-sm" 
              />
            </div>

            {/* Employee ID */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase text-[#2D1B1C]/40 ml-1 tracking-widest">
                <Hash size={12} /> Staff ID
              </label>
              <input 
                required
                name="staffId"
                type="text" 
                defaultValue={selectedStaff?.staffId || `EMP-${Math.floor(1000 + Math.random() * 9000)}`} 
                className="w-full bg-white/50 border-none rounded-2xl py-4 px-5 text-sm focus:ring-4 ring-[#4A1D1F]/10 outline-none cursor-not-allowed" 
                readOnly
              />
            </div>

            {/* Professional Role */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase text-[#2D1B1C]/40 ml-1 tracking-widest">
                <Briefcase size={12} /> Role
              </label>
              <select 
                name="role"
                defaultValue={selectedStaff?.role || 'Senior Stylist'}
                className="w-full bg-white border-none rounded-2xl py-4 px-5 text-sm focus:ring-4 ring-[#4A1D1F]/10 appearance-none cursor-pointer outline-none shadow-sm"
              >
                <option>Senior Stylist</option>
                <option>Nail Artist</option>
                <option>Massage Therapist</option>
                <option>Receptionist</option>
                <option>Junior Associate</option>
              </select>
            </div>

            {/* Shift Timing */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase text-[#2D1B1C]/40 ml-1 tracking-widest">
                <Clock size={12} /> Shift Timing
              </label>
              <input 
                required
                name="shift"
                type="text" 
                defaultValue={selectedStaff?.shift || '10:00 AM - 07:00 PM'} 
                className="w-full bg-white border-none rounded-2xl py-4 px-5 text-sm focus:ring-4 ring-[#4A1D1F]/10 transition-all outline-none shadow-sm" 
              />
            </div>
          </div>

          {/* Bio / Skills */}
          <div className="mt-6 space-y-2">
            <label className="flex items-center gap-2 text-[10px] font-black uppercase text-[#2D1B1C]/40 ml-1 tracking-widest">
              <Star size={12} /> Specialized Skills (Comma separated)
            </label>
            <textarea 
              name="skills"
              rows={2}
              defaultValue={selectedStaff?.skills?.join(', ') || ''}
              placeholder="e.g. Balayage, Deep Tissue, Gel Extensions"
              className="w-full bg-white border-none rounded-2xl py-4 px-5 text-sm focus:ring-4 ring-[#4A1D1F]/10 transition-all outline-none shadow-sm resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="mt-10">
            <button 
              type="submit"
              className="w-full bg-[#4A1D1F] text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl hover:bg-[#3D181A] hover:-translate-y-1 transition-all active:scale-95"
            >
              <Check size={20} />
              <span className="text-xs">Save Member Details</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}