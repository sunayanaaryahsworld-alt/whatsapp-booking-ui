'use client';

import React from 'react';
import { 
  Zap, 
  Clock, 
  UserPlus, 
  RotateCcw, 
  Star, 
  Sparkles,
  CalendarHeart,
  MessageSquare
} from 'lucide-react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';

const AutomationFlows = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-white font-sans selection:bg-[#C9A24D] selection:text-white overflow-x-hidden">
      
      {/* 1. HERO: THE AUTOMATION PHILOSOPHY */}
      <section className="min-h-[90vh] flex items-center justify-center px-6 bg-[#FCFAF8] relative">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white border border-[#EADFD8]"
          >
            <Zap className="text-[#C9A24D]" size={14} />
            <span className="text-[10px] font-black text-[#3E2B24] uppercase tracking-[0.4em]">Autonomous Growth</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-[10rem] font-black text-[#3E2B24] leading-[0.75] tracking-tighter uppercase"
          >
            Set. Forget. <br /><span className="text-[#C9A24D]">Succeed.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-[#7B6A63] text-xl font-medium max-w-2xl mx-auto leading-relaxed"
          >
            A suite of pre-configured, high-conversion journeys designed for luxury studios. Your salon grows while you’re behind the chair.
          </motion.p>
        </div>
      </section>

      {/* 2. THE JOURNEY TIMELINE (Flow Visualization) */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto relative">
          {/* Central Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-[#EADFD8] -translate-x-1/2" />

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-24"
          >
            {/* Flow 1: The First Impression */}
            <motion.div variants={itemVariants} className="relative flex flex-col md:flex-row items-center gap-12 group">
              <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#C9A24D] -translate-x-1/2 z-10 border-4 border-white" />
              <div className="md:w-1/2 md:text-right md:pr-16 order-2 md:order-1 ml-16 md:ml-0">
                <p className="text-[10px] font-black text-[#C9A24D] uppercase tracking-widest mb-2">01. The Welcome Ritual</p>
                <h3 className="text-2xl font-black text-[#3E2B24] uppercase tracking-tight mb-4">Immediate Gratification</h3>
                <p className="text-[#7B6A63] text-sm leading-relaxed">Instantly triggers after the first booking. Confirms the appointment with digital concierge details and style inspiration.</p>
              </div>
              <div className="md:w-1/2 order-1 md:order-2 hidden md:block">
                <div className="w-16 h-16 rounded-3xl bg-[#FCFAF8] border border-[#EADFD8] flex items-center justify-center text-[#3E2B24]">
                  <UserPlus size={24} />
                </div>
              </div>
            </motion.div>

            {/* Flow 2: The Maintenance Loop */}
            <motion.div variants={itemVariants} className="relative flex flex-col md:flex-row-reverse items-center gap-12 group">
              <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#3E2B24] -translate-x-1/2 z-10 border-4 border-white" />
              <div className="md:w-1/2 md:text-left md:pl-16 order-2 md:order-1 ml-16 md:ml-0">
                <p className="text-[10px] font-black text-[#C9A24D] uppercase tracking-widest mb-2">02. Precision Follow-up</p>
                <h3 className="text-2xl font-black text-[#3E2B24] uppercase tracking-tight mb-4">The Aftercare Guard</h3>
                <p className="text-[#7B6A63] text-sm leading-relaxed">Sends tailored home-care tips exactly 48 hours after a chemical service, linking back to their specific retail products.</p>
              </div>
              <div className="md:w-1/2 order-1 md:order-2 hidden md:block">
                <div className="w-16 h-16 rounded-3xl bg-[#FCFAF8] border border-[#EADFD8] flex items-center justify-center text-[#3E2B24] ml-auto">
                  <Clock size={24} />
                </div>
              </div>
            </motion.div>

            {/* Flow 3: The Win-Back */}
            <motion.div variants={itemVariants} className="relative flex flex-col md:flex-row items-center gap-12 group">
              <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#C9A24D] -translate-x-1/2 z-10 border-4 border-white" />
              <div className="md:w-1/2 md:text-right md:pr-16 order-2 md:order-1 ml-16 md:ml-0">
                <p className="text-[10px] font-black text-[#C9A24D] uppercase tracking-widest mb-2">03. Churn Prevention</p>
                <h3 className="text-2xl font-black text-[#3E2B24] uppercase tracking-tight mb-4">Smart Re-Engagement</h3>
                <p className="text-[#7B6A63] text-sm leading-relaxed">Recognizes when a client has missed their usual 6-week window and sends a soft 'Missed You' prompt with priority booking slots.</p>
              </div>
              <div className="md:w-1/2 order-1 md:order-2 hidden md:block">
                <div className="w-16 h-16 rounded-3xl bg-[#3E2B24] flex items-center justify-center text-[#C9A24D]">
                  <RotateCcw size={24} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. FLOW CAPABILITIES GRID */}
      <section className="py-24 px-6 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: <MessageSquare size={18}/>, title: "SMS & WhatsApp", desc: "98% open rates with direct mobile-first flows." },
              { icon: <CalendarHeart size={18}/>, title: "Bespoke Events", desc: "Automated triggers for birthdays and anniversaries." },
              { icon: <Sparkles size={18}/>, title: "Review Engine", desc: "Prompt 5-star reviews exactly 2 hours post-service." },
              { icon: <Star size={18}/>, title: "Tier Upgrades", desc: "Notify clients when they reach VIP spending levels." }
            ].map((feature, i) => (
              <div key={i} className="p-10 rounded-[40px] bg-white border border-[#EADFD8] hover:border-[#C9A24D] transition-all">
                <div className="text-[#C9A24D] mb-6">{feature.icon}</div>
                <h4 className="text-sm font-black text-[#3E2B24] uppercase tracking-tighter mb-2">{feature.title}</h4>
                <p className="text-[#7B6A63] text-[10px] font-medium leading-relaxed uppercase tracking-wider">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING: THE SILENT ENGINE */}
      <section className="py-40 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[10px] font-black text-[#C9A24D] uppercase tracking-[0.5em] mb-10 italic">Seamlessly Autonomous</p>
          <h2 className="text-5xl md:text-8xl font-black text-[#3E2B24] uppercase tracking-tighter leading-[0.8]">
            Revenue in <br /><span className="text-[#C9A24D]">Motion.</span>
          </h2>
        </div>
      </section>

    </div>
  );
};

export default AutomationFlows;