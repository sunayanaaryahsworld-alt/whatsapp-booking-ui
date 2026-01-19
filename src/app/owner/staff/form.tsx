'use client';

import React, { useState } from 'react';
import { Search, X, ChevronDown, Calendar, Clock, Camera, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// 1. Add Props Interface
type FormProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function StaffForm({ isOpen, onClose }: FormProps) {
  const [serviceQuery, setServiceQuery] = useState<string>('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const serviceSuggestions: string[] = [
    "Haircut", "Hair Coloring", "Beard Trim", "Shave",
    "Facial", "Manicure", "Pedicure", "Massage", "Balayage"
  ];

  const filteredSuggestions = serviceSuggestions.filter(
    s => s.toLowerCase().includes(serviceQuery.toLowerCase()) && !selectedServices.includes(s)
  );

  const preventInvalidNumberInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (["e", "E", "-", "+"].includes(e.key)) e.preventDefault();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-cocoa/20 backdrop-blur-sm z-[1050]"
          />

          {/* SLIDE-OUT PANEL */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-pearl shadow-2xl z-[1050] border-l border-borderSoft flex flex-col"
          >
            {/* HEADER */}
            <div className="px-8 py-6 border-b border-borderSoft flex justify-between items-center bg-sand/30">
              <div>
                <h2 className="text-xl font-serif font-bold text-cocoa">Add Staff Member</h2>
                <p className="text-xs text-taupe mt-1">Onboard a new professional</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-taupe hover:text-cocoa hover:bg-sand rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* SCROLLABLE FORM CONTENT */}
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <form className="space-y-8">

                {/* SECTION 1: IDENTITY */}
                <div>
                  <h3 className="text-gold font-bold text-[10px] uppercase tracking-[0.2em] mb-6 border-l-4 border-gold pl-3">Step 1: Personal Identity</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="flex flex-col md:col-span-2">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Full Name</label>
                      <input type="text" placeholder="e.g. Rahul Sharma" className="input-field" required />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Email Address</label>
                      <input type="email" placeholder="rahul@example.com" className="input-field" required />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Phone Number</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe font-semibold text-sm border-r border-borderSoft pr-3 z-20">+91</span>
                        <input type="tel" maxLength={10} placeholder="9876543210" className="input-field !pl-20" required />
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Staff Photo URL <span className="text-[10px] lowercase font-normal opacity-70">(Optional)</span></label>
                      <div className="relative">
                        <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe z-20" size={18} />
                        <input type="url" placeholder="https://..." className="input-field !pl-12" />
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Gender</label>
                      <div className="flex items-center h-[54px] gap-6">
                        {['Male', 'Female', 'Other'].map((g) => (
                          <label key={g} className="flex items-center gap-2 text-cocoa cursor-pointer text-sm font-medium">
                            <input type="radio" name="gender" className="accent-gold w-4 h-4" required />
                            {g}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="border-borderSoft" />

                {/* SECTION 2: PROFESSIONAL */}
                <div>
                  <h3 className="text-gold font-bold text-[10px] uppercase tracking-[0.2em] mb-6 border-l-4 border-gold pl-3">Step 2: Professional Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="flex flex-col relative">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Primary Role</label>
                      <div className="relative">
                        <select className="input-field appearance-none pr-12" required>
                          <option value="">Select Role</option>
                          <option value="hairstylist">Hairstylist</option>
                          <option value="barber">Barber</option>
                          <option value="beautician">Beautician</option>
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-taupe pointer-events-none" size={18} />
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Experience (Years)</label>
                      <input type="number" min="0" max="50" onKeyDown={preventInvalidNumberInput} placeholder="0-50" className="input-field" required />
                    </div>

                    <div className="flex flex-col md:col-span-2">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Services Provided</label>
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe z-20" size={18} />
                        <input
                          type="text"
                          value={serviceQuery}
                          onChange={(e) => setServiceQuery(e.target.value)}
                          placeholder="Search and add services..."
                          className="input-field !pl-12"
                        />
                      </div>

                      {/* Suggestions Dropdown */}
                      {serviceQuery && filteredSuggestions.length > 0 && (
                        <ul className="absolute z-30 mt-20 w-full max-w-md bg-white border border-borderSoft rounded-xl shadow-xl max-h-48 overflow-y-auto">
                          {filteredSuggestions.map(service => (
                            <li key={service} onClick={() => { setSelectedServices([...selectedServices, service]); setServiceQuery(''); }} className="px-5 py-3 hover:bg-sand cursor-pointer text-cocoa text-sm border-b border-sand last:border-0">
                              {service}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Selected Tags */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {selectedServices.map(service => (
                          <span key={service} className="bg-rose text-cocoa px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-2 border border-borderSoft">
                            {service} <X size={14} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedServices(selectedServices.filter(s => s !== service))} />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="border-borderSoft" />

                {/* SECTION 3: EMPLOYMENT */}
                <div>
                  <h3 className="text-gold font-bold text-[10px] uppercase tracking-[0.2em] mb-6 border-l-4 border-gold pl-3">Step 3: Employment Terms</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Joining Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe z-20" size={18} />
                        <input type="date" className="input-field !pl-12" required />
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Shift Timing</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe z-20" size={18} />
                        <select className="input-field !pl-12 appearance-none pr-12">
                          <option value="">Select Shift</option>
                          <option value="morning">Morning (9 AM - 6 PM)</option>
                          <option value="evening">Evening (12 PM - 9 PM)</option>
                          <option value="full">Full Day (9 AM - 9 PM)</option>
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-taupe pointer-events-none" size={18} />
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Monthly Salary (₹)</label>
                      <input type="number" min="0" onKeyDown={preventInvalidNumberInput} placeholder="e.g. 25000" className="input-field" required />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-cocoa uppercase tracking-wide mb-2">Staff Password</label>
                      <input type="password" placeholder="••••••••" className="input-field" required />
                    </div>
                  </div>
                </div>

              </form>
            </div>

            {/* FOOTER ACTIONS */}
            <div className="p-6 border-t border-borderSoft bg-sand/30 flex gap-4">
              <button
                onClick={onClose}
                className="flex-1 py-3 border border-borderSoft text-taupe font-bold rounded-xl hover:bg-white hover:text-cocoa transition-all text-sm"
              >
                Cancel
              </button>
              <button className="flex-1 py-3 bg-gold text-pearl font-bold rounded-xl shadow-soft hover:bg-goldDark transition-all text-sm flex items-center justify-center gap-2">
                <Save className="w-4 h-4" /> Save Staff Member
              </button>
            </div>

          </motion.div>
        </>
      )}

      {/* GLOBAL STYLES FOR INPUTS */}
      <style jsx>{`
        .input-field {
          width: 100%;
          height: 54px;
          padding: 0 1.25rem;
          border-radius: 0.75rem;
          border: 1px solid #EADFD8;
          background-color: white;
          color: #3E2B24;
          font-size: 0.95rem;
          outline: none;
          transition: all 0.2s ease;
        }
        .input-field:focus {
          border-color: #C9A24D;
          box-shadow: 0 0 0 4px rgba(201, 162, 77, 0.08);
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          cursor: pointer;
          opacity: 0.6;
        }
      `}</style>
    </AnimatePresence>
  );
}