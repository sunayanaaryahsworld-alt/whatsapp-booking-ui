'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Mail, Scissors, Calendar, Clock, CreditCard } from 'lucide-react';

interface AppointmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  staffMembers: any[];
}

export default function AppointmentForm({ isOpen, onClose, staffMembers }: AppointmentFormProps) {
  // Initial state based on your JSON schema
  const [formData, setFormData] = useState({
    customer_name: "Sahil Mehta",
    customer_phone: "9876543230",
    customer_email: "rahul@gmail.com",
    customer_gender: "Male",
    employeeId: "-Oim3T9d-L5wsVz8R4qC",
    date: "2026-01-14",
    startTime: "21:30",
    services: [
      { serviceId: "-Oim5C03vnPCFgzPKYIF", name: "Facial Glow", price: 700, duration: 45 },
      { serviceId: "-Oim5HBDK05Li5pHUhpJ", name: "Hair Cut & Styling", price: 400, duration: 30 }
    ]
  });

  const totalAmount = formData.services.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#531C22]/20 backdrop-blur-sm z-[100]"
          />

          {/* Slide-out Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl z-[101] overflow-y-auto"
          >
            <div className="p-8 space-y-8">
              {/* Header */}
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-[#531C22]">New Appointment</h2>
                  <p className="text-sm text-[#A39171]">Walk-in Guest Check-in</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-[#F9F3ED] rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              {/* Form Content */}
              <div className="space-y-6">
                {/* Guest Details */}
                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-xs uppercase tracking-widest">
                    <User size={14} /> Guest Information
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-[#A39171]">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.customer_name}
                        className="w-full border-b border-[#E7D8CA] py-2 focus:border-[#D4AF37] outline-none text-sm font-medium"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-[#A39171]">Phone</label>
                        <input type="tel" value={formData.customer_phone} className="w-full border-b border-[#E7D8CA] py-2 outline-none text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-[#A39171]">Gender</label>
                        <select className="w-full border-b border-[#E7D8CA] py-2 outline-none text-sm bg-transparent">
                          <option>Male</option>
                          <option>Female</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Services Selection */}
                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-xs uppercase tracking-widest">
                    <Scissors size={14} /> Selected Services
                  </div>
                  <div className="space-y-2">
                    {formData.services.map((s) => (
                      <div key={s.serviceId} className="flex justify-between items-center p-3 bg-[#FDFCFB] border border-[#E7D8CA] rounded-xl">
                        <div>
                          <p className="text-sm font-bold text-[#531C22]">{s.name}</p>
                          <p className="text-[10px] text-[#A39171] uppercase font-bold">{s.duration} MINS</p>
                        </div>
                        <p className="font-serif font-bold text-[#531C22]">₹{s.price}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Schedule */}
                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-xs uppercase tracking-widest">
                    <Calendar size={14} /> Schedule & Staff
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-[#A39171]">Date</label>
                      <input type="date" value={formData.date} className="w-full border-b border-[#E7D8CA] py-2 outline-none text-sm" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-[#A39171]">Start Time</label>
                      <input type="time" value={formData.startTime} className="w-full border-b border-[#E7D8CA] py-2 outline-none text-sm" />
                    </div>
                  </div>
                </section>

                {/* Summary */}
                <div className="mt-8 pt-6 border-t border-[#E7D8CA] space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black text-[#A39171] uppercase">Total Payable</p>
                      <p className="text-3xl font-serif font-bold text-[#531C22]">₹{totalAmount}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-xs">
                      <CreditCard size={14} /> WALKIN PAYMENT
                    </div>
                  </div>
                  <button 
                    className="w-full bg-[#531C22] text-white py-4 rounded-2xl font-bold shadow-xl hover:bg-[#3d1419] transition-all"
                  >
                    Confirm Appointment
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}