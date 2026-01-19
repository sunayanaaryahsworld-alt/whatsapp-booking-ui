'use client';

import React from 'react';
import { 
  Globe, Smartphone, CreditCard, PlusCircle, 
  ShieldCheck, ChevronRight, Zap,
  UserCheck, Sparkles, ArrowRight
} from 'lucide-react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';

const BookingFeature = () => {
  const { scrollYProgress } = useScroll();
  const yRange = useTransform(scrollYProgress, [0, 1], [0, -50]);

  // Fixes the TS Error by explicitly typing the Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        // Using "easeOut" string to avoid the number[] type mismatch
        ease: "easeOut" 
      } 
    }
  };

  return (
    <div className="bg-white font-sans selection:bg-[#C9A24D] selection:text-white overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center px-6 bg-[#FCFAF8] relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white border border-[#EADFD8] shadow-sm">
              <Sparkles className="text-[#C9A24D]" size={16} />
              <span className="text-[10px] font-black text-[#3E2B24] uppercase tracking-[0.3em]">Client Experience</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black text-[#3E2B24] leading-[0.85] tracking-tighter uppercase">
              The Digital <br /><span className="text-[#C9A24D]">Front Desk.</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl text-[#7B6A63] font-medium leading-relaxed max-w-lg">
              Empower your clients to book their transformation in under 60 seconds. No apps, no logins, just pure convenience.
            </motion.p>
          </motion.div>

          <motion.div style={{ y: yRange }} className="relative flex justify-center z-10">
            <div className="w-[320px] h-[640px] bg-[#3E2B24] rounded-[50px] border-[10px] border-[#1a120f] shadow-[0_50px_100px_-20px_rgba(62,43,36,0.4)] overflow-hidden relative">
              <div className="p-6 space-y-6">
                <div className="flex justify-between items-center text-white/40 pt-2">
                  <span className="text-[10px] font-bold">17:09</span>
                  <div className="h-4 w-20 bg-black rounded-full" />
                  <Smartphone size={14} />
                </div>
                <div className="space-y-4">
                  <p className="text-[#C9A24D] text-[10px] font-black uppercase tracking-widest">Step 02</p>
                  <p className="text-white font-black text-2xl uppercase tracking-tighter">Choose Your <span className="text-[#C9A24D]">Artist</span></p>
                  <div className="space-y-3">
                    {['Ishaan Malhotra', 'Ananya Sharma', 'Rahul Verma'].map((name, i) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + (i * 0.1) }}
                        key={i} 
                        className="bg-white/5 p-4 rounded-2xl border border-white/10 hover:border-[#C9A24D] transition-all cursor-pointer"
                      >
                        <p className="text-white text-xs font-bold">{name}</p>
                        <p className="text-[#C9A24D] text-[8px] font-black uppercase tracking-widest">View Availability</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INFINITE MARQUEE STRIP */}
      <div className="bg-[#3E2B24] py-12 overflow-hidden border-y border-white/10 flex">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-20 items-center"
        >
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-20 items-center">
              <span className="text-white/20 text-5xl font-black uppercase tracking-tighter">Book Online</span>
              <Sparkles className="text-[#C9A24D]" size={24} />
              <span className="text-white/20 text-5xl font-black uppercase tracking-tighter">Choose Artist</span>
              <Sparkles className="text-[#C9A24D]" size={24} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* 3. PROCESS RITUAL */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { num: "01", title: "Discovery", desc: "Clients land on your branded portal via Instagram or Google." },
            { num: "02", title: "Preference", desc: "User picks their artist. AI syncs with their specific schedule." },
            { num: "03", title: "Commitment", desc: "UPI deposit collection ensures zero no-shows for your team." }
          ].map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group p-12 rounded-[48px] bg-[#FCFAF8] border border-[#EADFD8] hover:bg-[#3E2B24] transition-all duration-700"
            >
              <div className="w-14 h-14 rounded-full bg-[#C9A24D] text-[#3E2B24] flex items-center justify-center font-black mb-8 group-hover:scale-110 transition-transform">
                {step.num}
              </div>
              <h3 className="text-2xl font-black text-[#3E2B24] group-hover:text-white uppercase tracking-tighter mb-4">{step.title}</h3>
              <p className="text-[#7B6A63] group-hover:text-white/60 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. PRE-FOOTER CALL TO ACTION (Bridges the gap to footer) */}
      <section className="py-24 px-6 bg-white">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-[#3E2B24] rounded-[64px] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A24D] rounded-full blur-[160px] opacity-10" />
          
          <div className="relative z-10 space-y-10">
            <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none">
              Ready to <br /><span className="text-[#C9A24D]">Elevate?</span>
            </h2>
            <p className="text-white/60 text-xl max-w-xl mx-auto font-medium">
              Join India's most elite studios. Start your 14-day free trial today.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#C9A24D] text-[#3E2B24] px-12 py-6 rounded-full font-black uppercase text-sm tracking-[0.2em] inline-flex items-center gap-4 group"
            >
              Get Started
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
            </motion.button>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default BookingFeature;