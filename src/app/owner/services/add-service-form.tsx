'use client';

import React from 'react';
import { X, Sparkles, Clock, IndianRupee, Users, FileText } from 'lucide-react';

interface AddServiceFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddServiceForm({ isOpen, onClose }: AddServiceFormProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1050] flex justify-end">

      {/* BACKDROP */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-cocoa/40 backdrop-blur-sm transition-opacity"
      />

      {/* SLIDE-OUT PANEL */}
      <div className="relative h-full w-full max-w-md bg-pearl shadow-2xl animate-in slide-in-from-right duration-300 border-l border-borderSoft flex flex-col">

        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-borderSoft bg-linen/50 backdrop-blur-md z-10">
          <div>
            <h2 className="text-xl font-bold font-serif text-cocoa">Add New Service</h2>
            <p className="text-xs text-taupe mt-1">Add a treatment to your menu.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-full transition-colors text-taupe hover:text-cocoa"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <form className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar bg-pearl">

          {/* Section 1: Basic Info */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> Service Details
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-cocoa mb-1.5 block">Service Name</label>
                <input
                  type="text"
                  placeholder="e.g. Deep Tissue Massage"
                  className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-taupe/40"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-cocoa mb-1.5 block">Category</label>
                <select className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold appearance-none text-cocoa">
                  <option value="">Select Category...</option>
                  <option value="massage">Massage Therapy</option>
                  <option value="hair">Hair Styling</option>
                  <option value="facial">Facials & Skincare</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Pricing & Time */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
              <IndianRupee className="w-3 h-3" /> Pricing & Duration
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-cocoa mb-1.5 block">Price (₹)</label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-taupe" />
                  <input
                    type="number"
                    placeholder="2500"
                    className="w-full pl-9 p-3 bg-white border border-borderSoft rounded-xl text-sm focus:border-gold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-cocoa mb-1.5 block">Duration (min)</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-taupe" />
                  <input
                    type="number"
                    placeholder="60"
                    className="w-full pl-9 p-3 bg-white border border-borderSoft rounded-xl text-sm focus:border-gold outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Staff Assignment (Optional visual check) */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
              <Users className="w-3 h-3" /> Assign Staff
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {['Priya Sharma', 'Rahul Verma', 'Ananya Gupta', 'Vikram Singh'].map((staff, i) => (
                <label key={i} className="flex items-center gap-2 p-2.5 border border-borderSoft rounded-lg cursor-pointer hover:bg-linen/50 has-[:checked]:border-gold has-[:checked]:bg-gold/5 transition-all">
                  <input type="checkbox" className="accent-gold w-3.5 h-3.5" />
                  <span className="text-xs font-medium text-cocoa">{staff}</span>
                </label>
              ))}
            </div>
          </div>

        </form>

        {/* FOOTER */}
        <div className="p-6 border-t border-borderSoft bg-linen/30 flex gap-3 z-10">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3.5 border border-borderSoft rounded-xl text-xs font-bold uppercase tracking-wider text-taupe hover:bg-white hover:text-cocoa transition-all"
          >
            Cancel
          </button>
          <button
            className="flex-1 px-4 py-3.5 bg-gold text-pearl rounded-xl text-xs font-bold uppercase tracking-wider shadow-soft hover:bg-goldDark hover:shadow-lg transition-all transform active:scale-[0.98]"
          >
            Save Service
          </button>
        </div>

      </div>
    </div>
  );
}