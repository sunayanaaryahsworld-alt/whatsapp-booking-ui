'use client';

import React from 'react';
import { 
  BrainCircuit, 
  History, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  Fingerprint, 
  Zap, 
  Layers,
  ChevronRight
} from 'lucide-react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';

const ClientRetentionFeature = () => {
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0.2, 0.5], ["0%", "20%"]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  // Mock data for the infinite marquee
  const formulas = [
    { id: 1, name: "Wella Illumina Mix", formula: "9/60 + 10/1 + 1.9% Pastel" },
    { id: 2, name: "Oasis Gloss", formula: "Clear + 9.12 + 6Vol" },
    { id: 3, name: "Root Shadow", formula: "6N + 7NA + 10Vol" },
    { id: 4, name: "Tonal Refresher", formula: "10.32 + Gold Additive" },
    { id: 5, name: "Scalp Shield", formula: "Pre-treatment Layer 0.5mm" },
  ];

  return (
    <div className="bg-white font-sans selection:bg-[#C9A24D] selection:text-white overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center px-6 bg-[#FCFAF8] relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-6">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-[#EADFD8]">
              <BrainCircuit className="text-[#C9A24D]" size={14} />
              <span className="text-[9px] font-black text-[#3E2B24] uppercase tracking-[0.3em]">Client Intelligence</span>
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black text-[#3E2B24] leading-[0.85] tracking-tighter uppercase">
              The Digital <br /><span className="text-[#C9A24D]">Memory.</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg text-[#7B6A63] font-medium leading-relaxed max-w-md">
              Capture every nuance of the client journey. From chemical history to preferred tea, ensure every visit feels like their first.
            </motion.p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative flex justify-center">
            <div className="w-full max-w-[380px] bg-white p-8 rounded-[40px] shadow-[0_40px_80px_-15px_rgba(62,43,36,0.12)] border border-[#EADFD8] z-20">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-full bg-[#3E2B24] flex items-center justify-center text-[#C9A24D] text-xl font-black">AN</div>
                <div>
                  <h3 className="text-lg font-black text-[#3E2B24] uppercase tracking-tighter">Ananya Nair</h3>
                  <p className="text-[9px] font-black text-[#C9A24D] uppercase tracking-widest">Premium Member</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-[#FCFAF8] rounded-xl border border-[#EADFD8]">
                  <span className="text-[9px] font-black text-[#7B6A63] uppercase">Balayage Mix</span>
                  <span className="text-[10px] font-bold text-[#3E2B24]">9.1 + 8.13 Oasis</span>
                </div>
                <div className="flex justify-between p-3 bg-[#FCFAF8] rounded-xl border border-[#EADFD8]">
                  <span className="text-[9px] font-black text-[#7B6A63] uppercase">Notes</span>
                  <span className="text-[10px] font-bold text-[#3E2B24]">Sensitive Scalp</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS TICKER */}
      <div className="bg-[#3E2B24] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-8">
          {[
            { label: "Data Points/Client", val: "42" },
            { label: "Sync Speed", val: "0.2s" },
            { label: "Retention Lift", val: "+34%" },
            { label: "Security", val: "End-to-End" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-[#C9A24D] text-2xl font-black tracking-tighter">{stat.val}</span>
              <span className="text-white/40 text-[8px] font-bold uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. INFINITE ARCHIVE SECTION - ALIGNMENT FIX */}
<section className="py-24 px-6 bg-white overflow-hidden relative min-h-[700px] flex items-center">
  {/* Large Subtle Watermark */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.03]">
    <span className="text-[30vw] font-black text-[#3E2B24] leading-none tracking-tighter uppercase">ARCHIVE</span>
  </div>

  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
    
    {/* TEXT CONTENT (5 Cols) */}
    <motion.div 
      initial={{ opacity: 0, x: -30 }} 
      whileInView={{ opacity: 1, x: 0 }} 
      viewport={{ once: true }} 
      className="lg:col-span-5 space-y-8"
    >
      <h2 className="text-6xl md:text-[5rem] font-black text-[#3E2B24] uppercase tracking-tighter leading-[0.85]">
        Infinite <br /><span className="text-[#C9A24D]">Archive.</span>
      </h2>
      <p className="text-[#7B6A63] text-xl font-medium max-w-md leading-relaxed">
        Stop relying on messy paper cards. Store chemical formulas and visit history with time-stamped precision.
      </p>
    </motion.div>

    {/* VISUAL STACK (7 Cols) - FIXED ALIGNMENT */}
    <div className="lg:col-span-7 relative flex items-center justify-center min-h-[550px]">
      
      {/* Container for Centered Cards */}
      <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
    

        {/* Center Hero Card: VISIT HISTORY */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          className="relative bg-[#3E2B24] p-10 rounded-[60px] w-full aspect-square flex flex-col justify-end text-white shadow-[0_50px_100px_-20px_rgba(62,43,36,0.3)] z-20"
        >
           <History className="text-[#C9A24D] mb-auto" size={48} />
           <p className="text-white text-2xl font-black uppercase tracking-tight">Visit History</p>
           <p className="text-white/40 text-[10px] uppercase tracking-widest mt-2">Historical Chemical Logs</p>
        </motion.div>

      </div>
    </div>
  </div>
</section>

      {/* 4. DYNAMIC CONTINUOUS FORMULA FEED */}
      <section className="py-20 bg-[#FCFAF8] border-y border-[#EADFD8] overflow-hidden">
        <div className="mb-10 text-center">
          <p className="text-[10px] font-black text-[#C9A24D] uppercase tracking-[0.4em] mb-2">Live Activity</p>
          <h3 className="text-3xl font-black text-[#3E2B24] uppercase tracking-tighter italic">Precision in motion.</h3>
        </div>
        
        {/* Infinite Scroller Container */}
        <div className="flex overflow-hidden relative group">
          <div className="flex animate-marquee whitespace-nowrap gap-6 py-4">
            {/* First set of items */}
            {[...formulas, ...formulas].map((item, idx) => (
              <div key={idx} className="w-[300px] p-6 bg-white border border-[#EADFD8] rounded-3xl shadow-sm flex-shrink-0">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#3E2B24] flex items-center justify-center text-[#C9A24D] text-[10px] font-bold">#{item.id}</div>
                  <span className="text-[8px] font-black text-[#C9A24D] uppercase tracking-widest">Formula Log</span>
                </div>
                <p className="text-xs font-black text-[#3E2B24] uppercase mb-1 tracking-tight">{item.name}</p>
                <p className="text-[9px] font-medium text-[#7B6A63] tracking-wide">{item.formula}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURE RITUALS (Tightened Grid) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Unified Profile", desc: "Consolidate visit history and preferences into one digital card.", icon: <Layers size={18}/> },
            { title: "Churn Guard", desc: "Identify clients who haven't booked in their usual window.", icon: <Zap size={18}/> },
            { title: "Service Notes", desc: "Encryption for sensitive formulas and consultation notes.", icon: <ShieldCheck size={18}/> },
            { title: "VIP Tiering", desc: "Automated ranking of your top 10% spenders.", icon: <Star size={18}/> },
            { title: "Smart Tags", desc: "Label clients by behavior like 'Silent Service'.", icon: <BrainCircuit size={18}/> },
            { title: "Photo Vault", desc: "Unlimited high-res transformation photos.", icon: <Sparkles size={18}/> }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-[32px] bg-[#FCFAF8] border border-[#EADFD8] hover:border-[#C9A24D] transition-all duration-300 group"
            >
              <div className="text-[#C9A24D] mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
              <h3 className="text-base font-black text-[#3E2B24] uppercase tracking-tighter mb-2">{item.title}</h3>
              <p className="text-[#7B6A63] text-xs font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. PRE-FOOTER CTA */}
      <section className="pb-32 px-6 bg-white">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-[#3E2B24] rounded-[48px] p-16 md:p-24 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A24D] rounded-full blur-[140px] opacity-10" />
          <Zap className="text-[#C9A24D] mx-auto mb-8" size={32} />
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-8 leading-none">
            Scale the <br /><span className="text-[#C9A24D]">Standard.</span>
          </h2>
          <button className="bg-[#C9A24D] text-[#3E2B24] px-10 py-4 rounded-full font-black uppercase text-[10px] tracking-[0.2em] hover:bg-white transition-colors flex items-center gap-2 mx-auto">
            Get Started <ChevronRight size={14} />
          </button>
        </motion.div>
      </section>

      {/* INFINITE MARQUEE ANIMATION */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

    </div>
  );
};

export default ClientRetentionFeature;