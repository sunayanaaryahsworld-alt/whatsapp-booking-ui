'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  IndianRupee, 
  ShieldCheck, 
  Zap, 
  Receipt, 
  Cpu,
  ArrowDown,
  MonitorCheck,
  CreditCard,
  Layers,
  Fingerprint
} from 'lucide-react';

// --- Shared Variants ---
// --- Shared Variants (Now Typed) ---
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

const POSFeatureTight = () => {
  // State to simulate the payment success
  const [isPaid, setIsPaid] = useState(false);

  // Trigger the success state automatically after a few seconds for demo purposes
  useEffect(() => {
    const timer = setTimeout(() => {
        setIsPaid(true);
    }, 3500); // Waits 3.5s after load to trigger the "success" animation
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white min-h-screen text-[#1A1A1A] font-sans selection:bg-[#C9A24D] selection:text-white">
      
      {/* 1. COMPACT HERO SECTION */}
      <section className="pt-32 pb-16 px-12 lg:px-32 border-b border-[#F5F5F5]">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row justify-between items-end gap-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#C9A24D]">Core Module // 01</span>
              <motion.div variants={lineReveal} className="h-px bg-[#C9A24D]" />
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-[9vw] font-black leading-[0.8] tracking-tighter uppercase"
            >
              POS <br /> <span className="text-[#C9A24D]">Engine.</span>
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
              High-velocity fiscal management designed for the luxury Indian salon landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. DENSE DATA STRIP */}
      <section className="bg-[#1A1A1A] text-white py-12 px-12 lg:px-32 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-[1600px] mx-auto flex flex-wrap justify-between items-center gap-8"
        >
          {[
            { label: "LATENCY", val: "0.02ms" },
            { label: "ENCRYPTION", val: "AES-256" },
            { label: "TAX LOGIC", val: "GST-AUTO" },
            { label: "UPTIME", val: "99.9%" }
          ].map((stat, i) => (
            <motion.div variants={fadeInUp} key={i} className="flex flex-col">
              <span className="text-[8px] font-black text-[#C9A24D] uppercase tracking-[0.3em]">{stat.label}</span>
              <span className="text-2xl font-black italic">{stat.val}</span>
            </motion.div>
          ))}
          
          <motion.div variants={fadeInUp} className="h-10 w-px bg-white/10 hidden lg:block" />
          
          <motion.div variants={fadeInUp} className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-[9px] font-black uppercase tracking-widest opacity-60">System Synchronized</span>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. DECONSTRUCTION GRID (WITH NEW SUCCESS STATE) */}
      <section className="py-24 px-12 lg:px-32 bg-white border-b border-[#F5F5F5]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* TECHNICAL SPECS */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:col-span-5 space-y-2"
          >
            {[
              { title: "Split Settlement", desc: "Process UPI, Card, and Cash in a single unified ticket.", icon: <Zap size={16}/> },
              { title: "GST Automation", desc: "Automated 18% tax splitting for CGST/SGST compliance.", icon: <ShieldCheck size={16}/> },
              { title: "Associate Attribution", desc: "Real-time commission mapping for multiple stylists.", icon: <Cpu size={16}/> },
              { title: "Cloud Ledger", desc: "Instant sync with multi-branch accounting nodes.", icon: <Layers size={16}/> }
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

          {/* --- VISUAL ABSTRACT (THE RECEIPT) --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "circOut" }}
            viewport={{ once: true }}
            // We animate the border color based on paid state
            animate={{ borderColor: isPaid ? '#C9A24D' : '#EEEEEE' }}
            className="lg:col-span-7 relative bg-[#FAFAFA] border p-12 overflow-hidden"
          >
             <div className="relative z-20 space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center border-b border-[#EEEEEE] pb-6">
                   <h5 className="text-[10px] font-black uppercase tracking-[0.4em]">Audit Trail // Mumbai Node</h5>
                   {/* Icon swaps to a checkmark on success */}
                   <AnimatePresence mode="wait">
                    {!isPaid ? (
                        <motion.div key="receipt" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                            <Receipt size={20} className="text-[#C9A24D]" />
                        </motion.div>
                    ) : (
                        <motion.div key="check" initial={{scale:0}} animate={{scale:1.2}} transition={{type:"spring"}}>
                             <ShieldCheck size={24} className="text-[#C9A24D]" />
                        </motion.div>
                    )}
                   </AnimatePresence>
                </div>
                
                {/* Line Items - These dim out when paid */}
                <motion.div 
                    animate={{ opacity: isPaid ? 0.4 : 1, filter: isPaid ? "grayscale(100%)" : "none" }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                >
                   <div className="flex justify-between items-center text-sm font-black uppercase tracking-tighter">
                      <span>Keratin Therapy — Rohan M.</span>
                      <span>₹18,000</span>
                   </div>
                   <div className="flex justify-between items-center text-sm font-black uppercase tracking-tighter">
                      <span>Post-Care Kit</span>
                      <span>₹5,500</span>
                   </div>
                   <div className="h-px w-full bg-[#EEEEEE] my-4" />
                   <div className="flex justify-between items-center text-[10px] font-black text-gray-400">
                      <span>GST (18%)</span>
                      <span>₹4,230</span>
                   </div>
                </motion.div>

                {/* Total Section - Highlights when paid */}
                <div className="flex justify-between items-end pt-4 relative z-20">
                   <div className="flex flex-col">
                        {/* Swapping Labels smoothly */}
                        <AnimatePresence mode='wait'>
                            {!isPaid ? (
                                <motion.span key="label1" initial={{y:10, opacity:0}} animate={{y:0, opacity:1}} exit={{y:-10, opacity:0}} className="text-[10px] font-black uppercase text-gray-400">
                                    Total Payable
                                </motion.span>
                            ) : (
                                <motion.span key="label2" initial={{y:10, opacity:0}} animate={{y:0, opacity:1}} className="text-[10px] font-black uppercase text-[#C9A24D] flex items-center gap-2">
                                     Transaction Complete
                                </motion.span>
                            )}
                        </AnimatePresence>
                   </div>
                   {/* The amount turns gold */}
                   <motion.span 
                    initial={{ filter: "blur(10px)", opacity: 0 }}
                    whileInView={{ filter: "blur(0px)", opacity: 1 }}
                    animate={{ color: isPaid ? "#C9A24D" : "#1A1A1A" }}
                    transition={{ duration: 0.8 }}
                    className="text-6xl font-black tracking-tighter"
                  >
                    ₹27,730
                  </motion.span>
                </div>
             </div>
             
             {/* THE PREMIUM "PAID" STAMP ANIMATION */}
             <AnimatePresence>
                {isPaid && (
                    <motion.div
                        initial={{ scale: 2, opacity: 0, rotate: -15 }}
                        animate={{ scale: 1, opacity: 0.1, rotate: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20, mass: 1.2 }}
                        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none select-none"
                    >
                        <div className="border-[6px] border-[#C9A24D] p-4 rounded-xl transform -rotate-12">
                            <span className="text-[10rem] font-black text-[#C9A24D] uppercase tracking-tighter leading-none">
                                PAID
                            </span>
                        </div>
                    </motion.div>
                )}
             </AnimatePresence>

             {/* Rotating Fingerprint Background - kept subtly in the back */}
             <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-10 -right-10 text-white opacity-40 pointer-events-none z-0"
             >
                <Fingerprint size={240} />
             </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. FINAL CLOSING */}
      <section className="py-32 px-12 lg:px-32 flex flex-col items-center text-center bg-white relative">
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
             <CreditCard className="text-[#C9A24D] mb-6" size={32} />
        </motion.div>
        
        <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[7vw] font-black uppercase tracking-tighter leading-none"
        >
          Secure <br /> <span className="text-[#C9A24D] italic">Settlement.</span>
        </motion.h2>

        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-10 flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.4em] text-gray-300"
        >
           <span>Encrypted</span>
           <div className="w-1 h-1 rounded-full bg-gray-300" />
           <span>GST Verified</span>
           <div className="w-1 h-1 rounded-full bg-gray-300" />
           <span>UPI Ready</span>
        </motion.div>
      </section>

    </div>
  );
};

export default POSFeatureTight;