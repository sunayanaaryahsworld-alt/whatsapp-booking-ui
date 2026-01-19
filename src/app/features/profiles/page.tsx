'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { 
  Users, 
  Target, 
  Zap, 
  Fingerprint, 
  TrendingUp, 
  Award,
  ShieldCheck,
  Scissors
} from 'lucide-react';

// --- Typed Animation Variants ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const lineReveal: Variants = {
  hidden: { width: 0 },
  visible: { 
    width: 48, 
    transition: { duration: 1, ease: "circOut" } 
  }
};

const barFill: Variants = {
  hidden: { width: "0%" },
  visible: { 
    width: "75%", 
    transition: { duration: 1.5, ease: "easeInOut", delay: 0.5 } 
  }
};

const ProfileFeatureShowcase = () => {
  return (
    <div className="bg-white min-h-screen text-[#1A1A1A] font-sans selection:bg-[#C9A24D] selection:text-white">
      
      {/* 1. HEADER: CLEAN & BOLD */}
      <section className="pt-32 pb-16 px-12 lg:px-32 border-b border-[#F5F5F5]">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row justify-between items-end gap-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#C9A24D]">Feature // 02</span>
              <motion.div variants={lineReveal} className="h-px bg-[#C9A24D]" />
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-[9vw] font-black leading-[0.8] tracking-tighter uppercase"
            >
              Smart <br /> <span className="text-[#C9A24D]">Profiles.</span>
            </motion.h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-md text-right pb-2"
          >
            <p className="text-xl font-medium text-gray-400 italic leading-snug">
              Stop using paper files. Start using digital blueprints for every guest and staff member.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. DENSE DATA STRIP: WHAT IT TRACKS */}
      <section className="bg-[#1A1A1A] text-white py-12 px-12 lg:px-32 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-[1600px] mx-auto flex flex-wrap justify-between gap-8"
        >
          {[
            { label: "TRACKING", val: "Hair Formulas" },
            { label: "STAFF", val: "Sales Targets" },
            { label: "GUESTS", val: "Visit History" },
            { label: "SAFETY", val: "Allergy Alerts" }
          ].map((item, i) => (
            <motion.div variants={fadeInUp} key={i} className="flex flex-col">
              <span className="text-[8px] font-black text-[#C9A24D] uppercase tracking-[0.3em]">{item.label}</span>
              <span className="text-2xl font-black italic">{item.val}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. MAIN EXPLANATION GRID */}
      <section className="py-24 px-12 lg:px-32 bg-white border-b border-[#F5F5F5]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT SIDE: SIMPLE BULLET POINTS */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:col-span-5 space-y-4"
          >
            {[
              { 
                title: "Guest Memory", 
                desc: "Never forget a client's favorite color or how they like their coffee.", 
                icon: <Fingerprint size={18}/> 
              },
              { 
                title: "Work Records", 
                desc: "Check how much money Arjun or Priya made for the salon today.", 
                icon: <TrendingUp size={18}/> 
              },
              { 
                title: "Auto-Levels", 
                desc: "The system promotes staff automatically when they hit their targets.", 
                icon: <Award size={18}/> 
              },
              { 
                title: "Safety First", 
                desc: "Pop-up warnings for skin allergies before any service starts.", 
                icon: <ShieldCheck size={18}/> 
              }
            ].map((item, i) => (
              <motion.div 
                variants={fadeInUp}
                key={i} 
                className="p-8 border border-[#F5F5F5] bg-[#FAFAFA] flex items-start gap-6 group hover:border-[#C9A24D] transition-colors cursor-default"
                whileHover={{ x: 10, transition: { duration: 0.2 } }}
              >
                 <div className="text-[#C9A24D] mt-1">{item.icon}</div>
                 <div className="space-y-1">
                    <h4 className="text-sm font-black uppercase tracking-widest">{item.title}</h4>
                    <p className="text-xs text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                 </div>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT SIDE: THE VISUAL PROOF (ARJUN'S CARD) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "circOut" }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative bg-[#FAFAFA] border border-[#EEEEEE] p-12 overflow-hidden"
          >
             <div className="relative z-10 space-y-10">
                <div className="flex justify-between items-center border-b border-[#EEEEEE] pb-6">
                   <h5 className="text-[10px] font-black uppercase tracking-[0.4em]">Live Staff View // Arjun Mehta</h5>
                   <motion.div 
                     animate={{ opacity: [0.5, 1, 0.5] }} 
                     transition={{ duration: 2, repeat: Infinity }}
                   >
                     <Zap size={20} className="text-[#C9A24D]" />
                   </motion.div>
                </div>
                
                <div className="space-y-8">
                   <div className="space-y-2">
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Monthly Collection</p>
                      <motion.p 
                        initial={{ filter: "blur(10px)", opacity: 0 }}
                        whileInView={{ filter: "blur(0px)", opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-6xl font-black tracking-tighter"
                      >
                        ₹8,42,000
                      </motion.p>
                   </div>

                   <motion.div 
                     initial="hidden"
                     whileInView="visible"
                     viewport={{ once: true }}
                     variants={staggerContainer}
                     className="grid grid-cols-2 gap-4"
                   >
                      <motion.div variants={fadeInUp} className="bg-white p-6 border border-[#EEEEEE]">
                         <p className="text-[9px] font-black uppercase text-gray-400">Client Return</p>
                         <p className="text-2xl font-black italic text-green-600">94%</p>
                      </motion.div>
                      <motion.div variants={fadeInUp} className="bg-white p-6 border border-[#EEEEEE]">
                         <p className="text-[9px] font-black uppercase text-gray-400">Skill Level</p>
                         <p className="text-2xl font-black italic">Master</p>
                      </motion.div>
                   </motion.div>

                   <div className="p-6 bg-[#1A1A1A] text-white">
                      <p className="text-[10px] font-black uppercase text-[#C9A24D] mb-2 tracking-widest">Next Target</p>
                      <div className="h-1 w-full bg-white/10 overflow-hidden">
                         <motion.div 
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true }}
                           variants={barFill}
                           className="h-full bg-[#C9A24D]" 
                         />
                      </div>
                      <div className="flex justify-between mt-3 text-[9px] font-black uppercase">
                         <span>₹10L Goal</span>
                         <span>75% Done</span>
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Large Background Icon Rotating */}
             <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
               className="absolute -bottom-10 -right-10 text-white opacity-40 pointer-events-none"
             >
                <Users size={280} />
             </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. FINAL FOOTER: CLEAN FINISH */}
      <section className="py-32 px-12 lg:px-32 flex flex-col items-center text-center bg-white relative">
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
             <Scissors className="text-[#C9A24D] mb-6" size={32} />
        </motion.div>
        
        <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[7vw] font-black uppercase tracking-tighter leading-none"
        >
          Know Your <br /> <span className="text-[#C9A24D] italic">Business.</span>
        </motion.h2>

        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-10 flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.4em] text-gray-300"
        >
           <span>Digital Files</span>
           <div className="w-1 h-1 rounded-full bg-gray-300" />
           <span>Growth Maps</span>
           <div className="w-1 h-1 rounded-full bg-gray-300" />
           <span>Staff Tracking</span>
        </motion.div>
      </section>

    </div>
  );
};

export default ProfileFeatureShowcase;