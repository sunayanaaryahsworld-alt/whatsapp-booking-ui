'use client';

import React from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Activity, 
  PieChart, 
  Target, 
  ArrowUpRight,
  MousePointerClick,
  CalendarCheck
} from 'lucide-react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';

const RevenueIntelligence = () => {
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0.1, 0.4], ["0%", "15%"]);

  return (
    <div className="bg-white font-sans selection:bg-[#C9A24D] selection:text-white overflow-x-hidden">
      
      {/* 1. HERO: DATA PERSPECTIVE */}
      <section className="min-h-screen flex items-center justify-center px-6 bg-[#FCFAF8] relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-[#EADFD8]">
              <TrendingUp className="text-[#C9A24D]" size={14} />
              <span className="text-[9px] font-black text-[#3E2B24] uppercase tracking-[0.3em]">Revenue Intelligence</span>
            </div>
            
            <h1 className="text-7xl md:text-[8rem] font-black text-[#3E2B24] leading-[0.8] tracking-tighter uppercase">
              Vision <br /><span className="text-[#C9A24D]">Control.</span>
            </h1>
            
            <p className="text-[#7B6A63] text-lg font-medium leading-relaxed max-w-md">
              Beyond basic reporting. Our AI models your salon’s financial future, identifying invisible leaks and high-margin opportunities.
            </p>
          </motion.div>

          {/* PERFORMANCE VISUALIZATION */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 rounded-[60px] border border-[#EADFD8] shadow-[0_40px_80px_-15px_rgba(62,43,36,0.06)] relative"
          >
            <div className="flex justify-between items-end mb-12">
              <div>
                <p className="text-[#C9A24D] text-[10px] font-black uppercase tracking-widest mb-2">Monthly Revenue</p>
                <h3 className="text-5xl font-black text-[#3E2B24] tracking-tighter italic">₹42.8L</h3>
              </div>
              <div className="text-right">
                <span className="text-green-600 font-bold text-xs flex items-center gap-1 bg-green-50 px-3 py-1 rounded-full">
                   <ArrowUpRight size={14}/> +12.4%
                </span>
              </div>
            </div>

            {/* AI Chart Bars */}
            <div className="flex items-end gap-3 h-32 mb-10">
              {[30, 50, 45, 80, 55, 90, 100].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.3 + (i * 0.1), duration: 0.8 }}
                  className={`flex-1 rounded-t-xl ${i === 6 ? 'bg-[#C9A24D]' : 'bg-[#3E2B24]/10'}`}
                />
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="p-5 rounded-3xl bg-[#FCFAF8] border border-[#EADFD8]">
                  <p className="text-[#7B6A63] text-[8px] font-black uppercase tracking-widest mb-1">Utilization</p>
                  <p className="text-xl font-black text-[#3E2B24]">94.2%</p>
               </div>
               <div className="p-5 rounded-3xl bg-[#FCFAF8] border border-[#EADFD8]">
                  <p className="text-[#7B6A63] text-[8px] font-black uppercase tracking-widest mb-1">Avg. Ticket</p>
                  <p className="text-xl font-black text-[#3E2B24]">₹1,240</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE METRICS STRIP */}
      <section className="py-16 bg-[#3E2B24]">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between gap-12">
           {[
             { label: "New Client LTV", val: "₹18.5k" },
             { label: "Rebook Rate", val: "84%" },
             { label: "Ad Conversion", val: "4.2%" },
             { label: "Net Margin", val: "32.1%" }
           ].map((stat, i) => (
             <div key={i} className="flex flex-col">
                <span className="text-[#C9A24D] text-3xl font-black tracking-tighter">{stat.val}</span>
                <span className="text-white/40 text-[9px] font-black uppercase tracking-[0.2em] mt-1">{stat.label}</span>
             </div>
           ))}
        </div>
      </section>

      {/* 3. HEATMAP ANALYSIS */}
      <section className="py-32 px-6 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <h2 className="text-6xl md:text-7xl font-black text-[#3E2B24] uppercase tracking-tighter leading-[0.85]">
              Predictive <br /><span className="text-[#C9A24D]">Profit.</span>
            </h2>
            <p className="text-[#7B6A63] text-xl font-medium leading-relaxed">
              Instantly see which days and stylists are driving your revenue. Our AI identifies "Dead Zones" and suggests pivots in real-time.
            </p>
          </motion.div>
          
          <div className="lg:col-span-7 relative flex justify-center items-center">
             <div className="w-full h-[450px] bg-[#FCFAF8] rounded-[56px] border border-[#EADFD8] p-4 grid grid-cols-7 grid-rows-5 gap-2 relative shadow-sm">
                {[...Array(35)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`rounded-2xl opacity-40`}
                    style={{ 
                      backgroundColor: i % 7 === 5 || i % 7 === 6 ? '#C9A24D' : i % 3 === 0 ? '#3E2B24' : '#EADFD8'
                    }}
                  />
                ))}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-6 rounded-3xl border border-[#EADFD8] shadow-xl text-center">
                   <p className="text-[9px] font-black text-[#C9A24D] uppercase mb-1 tracking-widest">Peak Demand Identified</p>
                   <p className="text-lg font-black text-[#3E2B24] uppercase tracking-tighter">Saturdays: 11am — 4pm</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. ANALYTICS CLUSTER */}
      <section className="py-24 px-6 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
           {[
             { title: "Churn Prediction", desc: "Flags clients with a high probability of leaving before they do.", icon: <Activity size={18}/> },
             { title: "Yield Management", desc: "Dynamic pricing recommendations based on demand and peak hours.", icon: <Target size={18}/> },
             { title: "Service Mix", desc: "Analyze which services are trending up and which are wasting space.", icon: <PieChart size={18}/> },
             { title: "LTV Tracking", desc: "Calculate the exact lifetime value of every guest in your database.", icon: <Users size={18}/> },
             { title: "Campaign ROI", desc: "Track every rupee spent on marketing down to the individual booking.", icon: <MousePointerClick size={18}/> },
             { title: "Staff Efficiency", desc: "Measure service speed vs. client satisfaction per stylist.", icon: <TrendingUp size={18}/> }
           ].map((feature, i) => (
             <div 
               key={i} 
               className="p-10 rounded-[32px] bg-white border border-[#EADFD8] hover:border-[#C9A24D] transition-all"
             >
                <div className="text-[#C9A24D] mb-4">{feature.icon}</div>
                <h3 className="text-base font-black text-[#3E2B24] uppercase tracking-tighter mb-2">{feature.title}</h3>
                <p className="text-[#7B6A63] text-xs font-medium leading-relaxed">{feature.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* 5. EDITORIAL EXIT */}
      <section className="py-40 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center relative">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="space-y-6"
          >
            <h2 className="text-5xl md:text-[9rem] font-black text-[#3E2B24] uppercase tracking-tighter leading-[0.8] mb-10">
              Future <br /><span className="text-[#C9A24D]">Outcome.</span>
            </h2>
            <p className="text-[#7B6A63] text-xl font-medium max-w-xl mx-auto uppercase tracking-widest">
              Automated Intelligence for the Studio Boardroom.
            </p>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default RevenueIntelligence;