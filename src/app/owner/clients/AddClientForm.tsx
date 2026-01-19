'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X, User, Mail, Phone, Tag, MessageSquare,
  ShieldCheck, CheckCircle, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AddClientFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddClientForm({ isOpen, onClose }: AddClientFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Reset state when the form opens/closes
  useEffect(() => {
    if (!isOpen) {
      setShowSuccess(false);
      setIsSubmitting(false);
      document.body.style.overflow = '';
    } else {
      document.body.style.overflow = 'hidden';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);

      // Auto-close after showing success message
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[1050] flex justify-end font-sans">

      {/* BACKDROP */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-cocoa/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
      />

      {/* SLIDE-OUT PANEL */}
      <div className="relative h-full w-full max-w-md bg-pearl shadow-2xl animate-in slide-in-from-right duration-300 border-l border-borderSoft flex flex-col">

        {/* SUCCESS OVERLAY (Pop-up) */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-pearl/95 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white p-8 rounded-2xl shadow-card border border-borderSoft text-center mx-6 max-w-sm"
              >
                <div className="w-16 h-16 bg-[#E9F5EB] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#D1E6D5]">
                  <CheckCircle className="w-8 h-8 text-[#4A7A55]" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-cocoa mb-2">Success!</h3>
                <p className="text-sm text-taupe">
                  Client profile for <span className="font-bold text-cocoa">Aditi Sharma</span> has been successfully created.
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HEADER */}
        <div className="flex items-center justify-between p-6 border-b border-borderSoft bg-linen/50 backdrop-blur-md z-10">
          <div>
            <h2 className="text-xl font-bold font-serif text-cocoa">Add New Client</h2>
            <p className="text-xs text-taupe mt-1">Create a new profile for your guest.</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-full transition-colors text-taupe hover:text-cocoa"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* FORM CONTENT */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar bg-pearl">

          {/* Section 1: Basic Info */}
          <section className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-gold flex items-center gap-2 border-b border-gold/20 pb-2">
              <User className="w-3 h-3" /> Basic Information
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div className="group">
                <label className="text-xs font-bold text-cocoa mb-1.5 block">First Name</label>
                <input
                  type="text"
                  placeholder="e.g. Aditi"
                  required
                  className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-taupe/40"
                />
              </div>
              <div className="group">
                <label className="text-xs font-bold text-cocoa mb-1.5 block">Last Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sharma"
                  required
                  className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-taupe/40"
                />
              </div>
            </div>
          </section>

          {/* Section 2: Contact */}
          <section className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-gold flex items-center gap-2 border-b border-gold/20 pb-2">
              <Mail className="w-3 h-3" /> Contact Details
            </label>

            <div className="group">
              <label className="text-xs font-bold text-cocoa mb-1.5 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-taupe" />
                <input
                  type="email"
                  placeholder="aditi.sharma@example.com"
                  className="w-full pl-10 p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-taupe/40"
                />
              </div>
            </div>

            <div className="group">
              <label className="text-xs font-bold text-cocoa mb-1.5 block">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 w-4 h-4 text-taupe" />
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  required
                  className="w-full pl-10 p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all placeholder:text-taupe/40"
                />
              </div>
            </div>
          </section>

          {/* Section 3: Status */}
          <section className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-gold flex items-center gap-2 border-b border-gold/20 pb-2">
              <Tag className="w-3 h-3" /> Status & Notes
            </label>

            <div>
              <label className="text-xs font-bold text-cocoa mb-1.5 block">Membership Level</label>
              <select className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm text-cocoa focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 appearance-none">
                <option value="">Select Membership...</option>
                <option value="none">Standard (No Membership)</option>
                <option value="silver">Silver Member</option>
                <option value="gold">Gold Member</option>
                <option value="platinum">Platinum Member</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-cocoa mb-1.5 block">Internal Notes</label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-taupe" />
                <textarea
                  placeholder="Allergies, chai preference, or specific requests..."
                  rows={3}
                  className="w-full pl-10 p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 resize-none placeholder:text-taupe/40"
                />
              </div>
            </div>
          </section>

          {/* Marketing Consent */}
          <section className="p-4 bg-linen/30 rounded-xl border border-borderSoft hover:border-gold/30 transition-colors">
            <label className="flex items-start gap-3 cursor-pointer">
              <div className="relative flex items-center">
                <input type="checkbox" className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-borderSoft checked:bg-gold checked:border-gold transition-all" />
                <CheckCircle className="pointer-events-none absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100 top-0.5 left-0.5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-cocoa flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3 text-gold" /> Marketing Consent
                </p>
                <p className="text-[10px] text-taupe leading-relaxed">
                  Client agrees to receive WhatsApp updates and promotional offers.
                </p>
              </div>
            </label>
          </section>
        </form>

        {/* FOOTER */}
        <div className="p-6 border-t border-borderSoft bg-linen/30 flex gap-3 z-10">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-3.5 border border-borderSoft rounded-xl text-xs font-bold uppercase tracking-wider text-taupe hover:bg-white hover:text-cocoa transition-all"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1 px-4 py-3.5 bg-gold text-pearl rounded-xl text-xs font-bold uppercase tracking-wider shadow-soft hover:bg-goldDark hover:shadow-lg transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Saving...
              </>
            ) : (
              'Create Profile'
            )}
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
}