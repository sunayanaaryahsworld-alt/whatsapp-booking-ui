'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, Lock, User, Save, 
  Sparkles, Eye, Camera, Mail, Phone, EyeOff, Loader2, CheckCircle2
} from 'lucide-react';

type TabType = 'profile' | 'communication' | 'security';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  // Form States
  const [profile, setProfile] = useState({ name: 'Sarah Mitchell', email: 'sarah@example.com', phone: '+91 98765 43210' });
  const [security, setSecurity] = useState({ current: '', new: '' });
  const [comms, setComms] = useState({ email: true, sms: true, marketing: false });
  
  const [showPass, setShowPass] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // LOGIC: Handle Save
  const handleSave = async () => {
    setIsSaving(true);
    // Simulated API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // LOGIC: Image Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F3ED] text-[#531C22] p-4 md:p-12 font-sans relative overflow-x-hidden">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ y: -50, opacity: 0 }} animate={{ y: 20, opacity: 1 }} exit={{ y: -50, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-white border border-[#D4AF37] px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3"
          >
            <CheckCircle2 className="text-green-600" size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Settings Updated</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto">
        <header className="mb-8 md:mb-12">
          <div className="flex items-center gap-2 mb-2 text-[#D4AF37]">
            <Sparkles size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">System Preferences</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-medium">
            Account <span className="italic font-light">Settings</span>
          </h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          
          {/* NAVIGATION */}
          <nav className="w-full lg:w-72 flex flex-col gap-3">
            <NavTab 
              label="Personal Profile" icon={<User size={20} />} 
              active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} 
            />
            <NavTab 
              label="Communication" icon={<Bell size={20} />} 
              active={activeTab === 'communication'} onClick={() => setActiveTab('communication')} 
            />
            <NavTab 
              label="Security & Privacy" icon={<Lock size={20} />} 
              active={activeTab === 'security'} onClick={() => setActiveTab('security')} 
            />
          </nav>

          {/* MAIN CARD */}
          <main className="flex-1 w-full max-w-[600px]">
            <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl shadow-[#531C22]/5 border border-[#E7D8CA] overflow-hidden flex flex-col min-h-[600px]">
              
              <div className="p-8 md:p-14 flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                    className="h-full flex flex-col"
                  >
                    {activeTab === 'profile' && (
                      <div className="space-y-6">
                        <div className="flex flex-col items-center">
                          <div className="relative cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                            <div className="w-24 h-24 rounded-[2rem] bg-[#F9F3ED] border-2 border-dashed border-[#E7D8CA] overflow-hidden flex items-center justify-center">
                              {profileImage ? <img src={profileImage} className="w-full h-full object-cover" alt="User" /> : <User size={30} className="text-[#531C22]/10" />}
                            </div>
                            <div className="absolute -bottom-1 -right-1 bg-[#531C22] text-white p-2 rounded-xl"><Camera size={14} /></div>
                            <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                          </div>
                        </div>
                        <InputField label="Full Name" value={profile.name} onChange={(v) => setProfile({...profile, name: v})} />
                        <InputField label="Email" icon={<Mail size={16}/>} value={profile.email} onChange={(v) => setProfile({...profile, email: v})} />
                        <InputField label="Phone" icon={<Phone size={16}/>} value={profile.phone} onChange={(v) => setProfile({...profile, phone: v})} />
                      </div>
                    )}

                    {activeTab === 'communication' && (
                      <div className="space-y-8">
                        <div className="text-center"><h2 className="text-xl font-serif font-bold">Preferences</h2></div>
                        <ToggleRow label="Email Notifications" active={comms.email} onClick={() => setComms({...comms, email: !comms.email})} />
                        <ToggleRow label="SMS Alerts" active={comms.sms} onClick={() => setComms({...comms, sms: !comms.sms})} />
                        <ToggleRow label="Marketing" active={comms.marketing} onClick={() => setComms({...comms, marketing: !comms.marketing})} />
                      </div>
                    )}

                    {activeTab === 'security' && (
                      <div className="space-y-6 flex-1 flex flex-col justify-center">
                        <InputField 
                          label="Current Password" type={showPass ? "text" : "password"} 
                          value={security.current} onChange={(v) => setSecurity({...security, current: v})}
                          icon={showPass ? <EyeOff size={18} className="cursor-pointer" onClick={() => setShowPass(false)} /> : <Eye size={18} className="cursor-pointer" onClick={() => setShowPass(true)} />} 
                        />
                        <InputField label="New Password" type="password" value={security.new} onChange={(v) => setSecurity({...security, new: v})} />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* ACTION FOOTER */}
              <div className="p-8 bg-[#FDFBF9] border-t border-[#F9F3ED]">
                <button 
                  onClick={handleSave} disabled={isSaving}
                  className="w-full bg-[#C1B7AD] hover:bg-[#531C22] disabled:opacity-50 text-white py-5 rounded-full flex items-center justify-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95"
                >
                  {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                  {isSaving ? "Saving..." : "Confirm Changes"}
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

// --- SUB COMPONENTS ---

function NavTab({ label, icon, active, onClick }: any) {
  return (
    <div className="relative flex items-center cursor-pointer group" onClick={onClick}>
      <div className={`flex items-center gap-4 px-8 py-5 rounded-full transition-all w-full z-10 border ${active ? 'bg-white shadow-md text-[#531C22] border-[#E7D8CA]' : 'text-[#531C22]/30 border-transparent hover:text-[#531C22]'}`}>
        <div className={active ? 'text-[#D4AF37]' : ''}>{icon}</div>
        <span className="text-sm font-bold tracking-tight">{label}</span>
      </div>

    </div>
  );
}

function InputField({ label, type = "text", icon, value, onChange }: any) {
  return (
    <div className="space-y-1">
      <label className="text-[9px] font-black uppercase tracking-[0.2em] text-[#531C22]/30 ml-4">{label}</label>
      <div className="relative">
        <input 
          type={type} value={value} onChange={(e) => onChange(e.target.value)}
          className="w-full bg-[#F9F3ED] border border-[#E7D8CA] rounded-2xl py-4 px-6 text-sm outline-none focus:border-[#D4AF37]/50 transition-all" 
        />
        {icon && <div className="absolute right-5 top-1/2 -translate-y-1/2 text-[#531C22]/20">{icon}</div>}
      </div>
    </div>
  );
}

function ToggleRow({ label, active, onClick }: any) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-bold">{label}</span>
      <button 
        onClick={onClick}
        className={`w-11 h-6 rounded-full transition-colors relative flex items-center px-1 ${active ? 'bg-[#531C22]' : 'bg-[#E7D8CA]'}`}
      >
        <motion.div animate={{ x: active ? 20 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-sm" />
      </button>
    </div>
  );
}