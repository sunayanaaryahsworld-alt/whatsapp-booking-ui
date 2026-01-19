'use client';

import React from 'react';
import { X, Save, User, Mail, Phone, Calendar, Briefcase, MapPin, Lock, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type FormProps = {
    isOpen: boolean;
    onClose: () => void;
};

export default function ReceptionistForm({ isOpen, onClose }: FormProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[1050] flex justify-end font-sans">

                {/* BACKDROP */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 bg-cocoa/40 backdrop-blur-sm z-[1050]"
                />

                {/* SLIDE-OUT PANEL */}
                <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="relative h-full w-full md:w-[550px] bg-pearl shadow-2xl z-[1050] border-l border-borderSoft flex flex-col"
                >
                    {/* HEADER */}
                    <div className="px-8 py-6 border-b border-borderSoft flex justify-between items-center bg-linen/50 backdrop-blur-md">
                        <div>
                            <h2 className="text-xl font-serif font-bold text-cocoa">New Receptionist</h2>
                            <p className="text-xs text-taupe mt-1">Create a profile for front desk access</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-taupe hover:text-cocoa hover:bg-white rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* SCROLLABLE FORM CONTENT */}
                    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                        <form className="space-y-8">

                            {/* 1. PERSONAL DETAILS */}
                            <div className="space-y-4">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
                                    <User className="w-3 h-3" /> Personal Information
                                </h3>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-cocoa">First Name</label>
                                        <input type="text" placeholder="e.g. Aditi" className="input-base" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-cocoa">Last Name</label>
                                        <input type="text" placeholder="e.g. Rao" className="input-base" />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-cocoa">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                                        <input type="email" placeholder="name@company.com" className="input-base pl-9" />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-cocoa">Phone Number</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                                        <input type="tel" placeholder="+91 98765 43210" className="input-base pl-9" />
                                    </div>
                                </div>
                            </div>

                            {/* 2. ROLE & ACCESS */}
                            <div className="space-y-4">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
                                    <Briefcase className="w-3 h-3" /> Role Assignment
                                </h3>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-cocoa">Assigned Branch</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                                            <select className="input-base pl-9 appearance-none">
                                                <option>Downtown Spa</option>
                                                <option>Westside Wellness</option>
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50 pointer-events-none" />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-cocoa">Shift Schedule</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50" />
                                            <select className="input-base pl-9 appearance-none">
                                                <option>Morning (9-5)</option>
                                                <option>Evening (2-10)</option>
                                                <option>Full Day</option>
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe/50 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 3. SECURITY */}
                            <div className="space-y-4">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
                                    <Lock className="w-3 h-3" /> Security
                                </h3>

                                <div className="p-4 bg-linen rounded-xl border border-borderSoft mb-4">
                                    <p className="text-xs font-bold text-cocoa mb-1">Access Level: Front Desk</p>
                                    <p className="text-[10px] text-taupe leading-relaxed">
                                        This user will have access to the Appointment Calendar, Client Database, and POS system.
                                        They <strong className="text-rose-500">cannot</strong> access Financial Reports or Owner Settings.
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-cocoa">Set Temporary Password</label>
                                    <input type="password" placeholder="••••••••" className="input-base" />
                                </div>
                            </div>

                        </form>
                    </div>

                    {/* FOOTER ACTIONS */}
                    <div className="p-6 border-t border-borderSoft bg-linen/30 flex gap-4">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 border border-borderSoft text-taupe font-bold rounded-xl hover:bg-white hover:text-cocoa transition-all text-sm uppercase tracking-wider"
                        >
                            Cancel
                        </button>
                        <button className="flex-1 py-3 bg-gold text-pearl font-bold rounded-xl shadow-soft hover:bg-goldDark transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2">
                            <Save className="w-4 h-4" /> Create Profile
                        </button>
                    </div>

                </motion.div>

                <style jsx>{`
            .input-base {
                width: 100%;
                padding: 10px 12px;
                border: 1px solid #EADFD8; /* borderSoft */
                border-radius: 12px;
                background-color: white;
                color: #3E2B24; /* cocoa */
                font-size: 0.875rem;
                outline: none;
                transition: all 0.2s;
            }
            .input-base:focus {
                border-color: #C9A24D; /* gold */
                box-shadow: 0 0 0 3px rgba(201, 162, 77, 0.1);
            }
          `}</style>
            </div>
        </AnimatePresence>
    );
}
