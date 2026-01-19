'use client';

import React, { useState } from 'react';
import { X, Box, Layers, IndianRupee, Clock, Plus, Trash2 } from 'lucide-react';

interface AddPackageFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddPackageForm({ isOpen, onClose }: AddPackageFormProps) {
  // Mock state for selected services to demonstrate bundling visual
  const [selectedServices, setSelectedServices] = useState<string[]>(['Swedish Massage']);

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

        {/* HEADER (Z-Pattern Start) */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-borderSoft bg-linen/50 backdrop-blur-md z-10">
          <div>
            <h2 className="text-xl font-bold font-serif text-cocoa">Create Package</h2>
            <p className="text-xs text-taupe mt-1">Bundle services for better value.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-full transition-colors text-taupe hover:text-cocoa"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY (F-Pattern Scanning) */}
        <form className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar bg-pearl">

          {/* Section 1: Package Info */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
              <Box className="w-3 h-3" /> Package Identity
            </h3>

            <div className="space-y-3">
              <div className="group">
                <label className="text-xs font-bold text-cocoa mb-1.5 block">Package Name</label>
                <input
                  type="text"
                  placeholder="e.g. Bridal Glow Package"
                  className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-taupe/40"
                />
              </div>
              <div className="group">
                <label className="text-xs font-bold text-cocoa mb-1.5 block">Description</label>
                <textarea
                  rows={2}
                  placeholder="What's included in this bundle?"
                  className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all resize-none placeholder:text-taupe/40"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Bundle Services */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
              <Layers className="w-3 h-3" /> Bundle Services
            </h3>

            <div className="bg-linen/30 rounded-xl border border-borderSoft p-4 space-y-3">
              {/* Mock selected list */}
              <div className="space-y-2">
                <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-borderSoft text-xs">
                  <span className="font-bold text-cocoa">Swedish Massage (60m)</span>
                  <div className="flex items-center gap-3">
                    <span className="text-taupe">₹2,500</span>
                    <button type="button" className="text-rose-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-borderSoft text-xs">
                  <span className="font-bold text-cocoa">Classic Facial (45m)</span>
                  <div className="flex items-center gap-3">
                    <span className="text-taupe">₹1,800</span>
                    <button type="button" className="text-rose-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              </div>

              {/* Add Button */}
              <button type="button" className="w-full py-2 border border-dashed border-gold text-gold hover:bg-gold/5 rounded-lg text-xs font-bold uppercase tracking-wide flex items-center justify-center gap-2 transition-all">
                <Plus className="w-3.5 h-3.5" /> Add Service to Bundle
              </button>
            </div>
          </div>

          {/* Section 3: Pricing & Value */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
              <IndianRupee className="w-3 h-3" /> Pricing & Duration
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-taupe mb-1.5 block uppercase tracking-wide">Total Value</label>
                <div className="w-full p-3 bg-linen border border-borderSoft rounded-xl text-sm text-taupe font-bold flex items-center gap-1 cursor-not-allowed">
                  <IndianRupee className="w-3 h-3" /> 4,300
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-cocoa mb-1.5 block uppercase tracking-wide">Package Price</label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cocoa" />
                  <input
                    type="number"
                    placeholder="3800"
                    className="w-full pl-9 p-3 bg-white border border-borderSoft rounded-xl text-sm font-bold text-cocoa focus:border-gold outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Savings Badge */}
            <div className="flex items-center justify-between p-3 bg-[#E9F5EB] border border-[#D1E6D5] rounded-xl">
              <span className="text-xs font-bold text-[#4A7A55]">Customer Savings</span>
              <span className="text-sm font-black text-[#4A7A55]">₹500 (12% OFF)</span>
            </div>

            <div className="group">
              <label className="text-xs font-bold text-cocoa mb-1.5 block">Total Duration (min)</label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-taupe" />
                <input
                  type="number"
                  placeholder="105"
                  defaultValue="105"
                  className="w-full pl-9 p-3 bg-white border border-borderSoft rounded-xl text-sm focus:border-gold outline-none"
                />
              </div>
            </div>
          </div>

        </form>

        {/* FOOTER (Z-Pattern End) */}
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
            Create Package
          </button>
        </div>

      </div>
    </div>
  );
}