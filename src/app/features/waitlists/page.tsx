'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Clock, 
  Zap, 
  CheckCircle2, 
  Timer, 
  Smartphone, 
  Sparkles,
  ArrowRight,
  UserPlus,
  RefreshCcw,
  BellRing
} from 'lucide-react';

const WaitlistIntelligence = () => {
  const [isFilling, setIsFilling] = useState(false);

  // Mock data for the "Live Feed" image component
  const queue = [
    { name: "Sanya M.", service: "Balayage", time: "10:30 AM", status: "Priority" },
    { name: "Rohan K.", service: "Classic Cut", time: "11:15 AM", status: "Waitlist" },
    { name: "Isha P.", service: "Botox Hair", time: "12:00 PM", status: "Standby" },
  ];

  return (
    <div className="bg-white min-h-screen text-[#1A1A1A] font-sans selection:bg-[#C9A24D] selection:text-white">
      
      {/* 1. HERO: THE PULSE OF THE STUDIO */}
      <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 border-b border-[#EEEEEE]">
        
        {/* LEFT: STRATEGY & LOGIC */}
        <div className="flex flex-col justify-center px-12 lg:px-24 py-20 border-r border-[#EEEEEE] bg-white relative overflow-hidden">
          {/* Subtle Background Text */}
          <h2 className="absolute -left-10 top-1/2 -translate-y-1/2 text-[20vw] font-black text-[#F5F5F5] uppercase -z-10 select-none">
            Queue
          </h2>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F5] border border-[#EEEEEE]">
              <Timer size={12} className="text-[#C9A24D]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#7B6A63]">Autonomous Queue Management</span>
            </div>
            
            <h1 className="text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.8]">
              Zero <br /> <span className="text-[#C9A24D]">Gaps.</span>
            </h1>
            
            <p className="text-gray-500 font-medium max-w-sm leading-relaxed">
              When a client cancels, our AI doesn't wait. It instantly matches the slot with your waitlist priority and fills it in seconds.
            </p>

            <div className="flex items-center gap-6 pt-10 border-t border-[#EEEEEE]">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-[#F5F5F5] flex items-center justify-center text-[10px] font-black">
                     U{i}
                   </div>
                 ))}
               </div>
               <p className="text-[10px] font-black uppercase tracking-widest text-[#C9A24D]">12 Guests currently on standby</p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: THE "LIVE FEED" INTERACTIVE IMAGE */}
        <div className="bg-[#FAFAFA] flex items-center justify-center p-12 relative overflow-hidden">
          
          {/* The "Image" component: A Live Standby Monitor */}
          <motion.div 
            onMouseEnter={() => setIsFilling(true)}
            onMouseLeave={() => setIsFilling(false)}
            className="w-full max-w-md bg-white rounded-[48px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-[#EEEEEE] overflow-hidden"
          >
            <div className="p-8 bg-[#1A1A1A] text-white flex justify-between items-center">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-[#C9A24D] animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Live Waitlist Feed</span>
               </div>
               <RefreshCcw size={14} className="animate-spin-slow opacity-50" />
            </div>

            <div className="p-8 space-y-4">
              <AnimatePresence>
                {queue.map((guest, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="flex items-center justify-between p-5 rounded-3xl bg-[#F9F9F9] border border-[#EEEEEE] group hover:border-[#C9A24D] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#C9A24D]">
                        <UserPlus size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-black uppercase tracking-tight">{guest.name}</p>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{guest.service}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black">{guest.time}</p>
                      <p className="text-[8px] font-black text-[#C9A24D] uppercase">{guest.status}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {/* The "Crazy Animation" Slot Filling Event */}
              <div className="mt-8 pt-8 border-t border-dashed border-[#EEEEEE]">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest mb-4">
                  <span>AI Matching Engine</span>
                  <span className="text-[#C9A24D]">Optimal Match Found</span>
                </div>
                <motion.div 
                  animate={isFilling ? { x: [0, 5, -5, 0] } : {}}
                  className="bg-[#C9A24D]/10 border border-[#C9A24D] p-5 rounded-3xl flex items-center justify-between"
                >
                   <div className="flex items-center gap-3 text-[#C9A24D]">
                     <Zap size={16} fill="currentColor" />
                     <span className="text-xs font-black uppercase">Filing Gap in 10:30 AM Slot...</span>
                   </div>
                   <CheckCircle2 size={16} className="text-[#C9A24D]" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Floating UI Notification Element */}
          <motion.div 
            animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
            className="absolute top-20 right-20 bg-white p-6 rounded-[32px] shadow-2xl border border-[#EEEEEE] flex items-center gap-4"
          >
            <BellRing className="text-[#C9A24D]" size={24} />
            <div>
              <p className="text-[8px] font-black uppercase text-[#7B6A63]">Notification Sent</p>
              <p className="text-xs font-black italic">"A slot just opened up!"</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. THREE-STEP LOGIC: THE FLOW */}
      <section className="py-40 px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            {[
              { 
                step: "01", 
                title: "Auto-Detection", 
                desc: "The second a cancellation occurs, the system flags the vacancy and pauses public bookings.",
                icon: <Clock size={32} />
              },
              { 
                step: "02", 
                title: "Tier Matching", 
                desc: "AI scans the waitlist, prioritizing Zenith and Elysian members before public standby.",
                icon: <Sparkles size={32} />
              },
              { 
                step: "03", 
                title: "Instant Secure", 
                desc: "A secure 10-minute booking link is sent. If not claimed, it moves to the next guest automatically.",
                icon: <Smartphone size={32} />
              }
            ].map((item, i) => (
              <div key={i} className="space-y-6 group">
                <div className="text-[#C9A24D] opacity-20 text-6xl font-black italic group-hover:opacity-100 transition-opacity duration-700">{item.step}</div>
                <div className="text-[#1A1A1A]">{item.icon}</div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                <div className="h-1 w-12 bg-[#C9A24D] group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PERFORMANCE STATS STRIP */}
      <section className="bg-[#1A1A1A] text-white py-24 px-12 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          {[
            { label: "Lost Revenue Recovered", val: "₹12.8L" },
            { label: "Avg. Fill Time", val: "4.2 Min" },
            { label: "Waitlist Conversion", val: "64%" }
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-5xl font-black tracking-tighter mb-2 text-[#C9A24D]">{stat.val}</p>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">{stat.label}</p>
            </div>
          ))}
          <Users className="text-white/5 absolute -right-10 top-0" size={200} />
        </div>
      </section>

      {/* 4. FINAL STATEMENT */}
      <section className="py-40 bg-white flex flex-col items-center justify-center text-center px-12">
        <Users className="text-[#C9A24D] mb-10" size={48} />
        <h2 className="text-[8vw] font-black uppercase tracking-tighter leading-[0.8]">
          Never Miss <br /> <span className="italic text-[#C9A24D]">A Beat.</span>
        </h2>
      </section>

    </div>
  );
};

export default WaitlistIntelligence;