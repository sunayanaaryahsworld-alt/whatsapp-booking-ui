'use client';

import React from 'react';
import { 
  CalendarDays, 
  Clock, 
  Users, 
  CheckCircle2, 
  Zap, 
  BarChart3, 
  ArrowUpRight 
} from 'lucide-react';
import { motion } from 'framer-motion';

const CalendarFeature = () => {
  return (
    <div className="bg-[#FCFAF8] font-sans selection:bg-[#C9A24D] selection:text-white">
      
      {/* 1. HERO - THE SCHEDULING CORE */}
      <section className="min-h-[80vh] flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white border border-[#EADFD8] shadow-sm">
              <CalendarDays className="text-[#C9A24D]" size={16} />
              <span className="text-[10px] font-black text-[#3E2B24] uppercase tracking-[0.3em]">Operational Mastery</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-[#3E2B24] leading-[0.85] tracking-tighter uppercase">
              Track <br />Every <span className="text-[#C9A24D]">Second.</span>
            </h1>
            <p className="text-xl text-[#7B6A63] font-medium leading-relaxed max-w-lg">
              Stop guessing your studio's availability. From the morning's first haircut to the week's total revenue, monitor your growth with surgical precision.
            </p>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1200&auto=format&fit=crop" 
              className="rounded-[48px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 border-[12px] border-white"
              alt="Salon Management"
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[32px] shadow-xl border border-[#EADFD8] hidden md:block">
               <p className="text-[10px] font-black text-[#C9A24D] uppercase mb-2 tracking-widest">Live Efficiency</p>
               <p className="text-4xl font-black text-[#3E2B24]">94.2%</p>
               <p className="text-xs font-bold text-[#7B6A63]">Occupancy rate today</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. DAILY DEEP DIVE (REAL-TIME LIST) */}
      <section className="py-32 px-6 bg-white border-y border-[#EADFD8]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/2 sticky top-32 h-fit">
               <h2 className="text-4xl md:text-5xl font-black text-[#3E2B24] mb-6 uppercase tracking-tighter leading-none">
                 The Daily <br /><span className="text-[#C9A24D]">Deep Dive</span>
               </h2>
               <p className="text-[#7B6A63] text-lg font-medium mb-10">
                 Monitor your floor in real-time. See who's arriving, who's running late, and which stations are ready for the next client.
               </p>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <div className="bg-[#FCFAF8] w-10 h-10 rounded-xl flex items-center justify-center border border-[#EADFD8]"><Clock className="text-[#3E2B24]" size={20}/></div>
                    <h4 className="font-black text-[#3E2B24] text-xs uppercase tracking-widest">Instant Arrival</h4>
                    <p className="text-xs text-[#7B6A63] leading-relaxed">Live status updates as clients enter the studio door.</p>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-[#FCFAF8] w-10 h-10 rounded-xl flex items-center justify-center border border-[#EADFD8]"><Users className="text-[#3E2B24]" size={20}/></div>
                    <h4 className="font-black text-[#3E2B24] text-xs uppercase tracking-widest">Staff Sync</h4>
                    <p className="text-xs text-[#7B6A63] leading-relaxed">Real-time technician availability at a single glance.</p>
                  </div>
               </div>
            </div>

            <div className="md:w-1/2 space-y-4 pt-12 md:pt-0">
              {[
                { time: "09:00 AM", client: "Aditi Rao", service: "Luxe Facial", status: "In-Progress" },
                { time: "10:15 AM", client: "Vikram S.", service: "Hair Sculpt", status: "Arrived" },
                { time: "11:00 AM", client: "Priya D.", service: "Mani-Pedi", status: "Upcoming" },
                { time: "12:30 PM", client: "Rahul K.", service: "Deep Tissue", status: "Upcoming" },
                { time: "01:45 PM", client: "Sonal M.", service: "Bridal Trial", status: "Upcoming" },
              ].map((appt, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="bg-[#FCFAF8] p-6 rounded-[24px] border border-[#EADFD8] flex items-center justify-between group hover:border-[#3E2B24] transition-all cursor-pointer shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-black text-[#3E2B24] text-sm">{appt.time}</span>
                    <div>
                      <h4 className="font-black text-[#3E2B24] uppercase text-xs tracking-wider">{appt.client}</h4>
                      <p className="text-[10px] font-bold text-[#C9A24D] uppercase tracking-[0.2em]">{appt.service}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${appt.status === 'In-Progress' ? 'bg-[#3E2B24] text-white' : 'bg-white text-[#3E2B24] border border-[#EADFD8]'}`}>
                    {appt.status}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WEEKLY FORECAST (DATA-RICH CHART) */}
      <section className="py-32 px-6 bg-[#3E2B24] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="order-2 lg:order-1 relative"
            >
              <div className="bg-white/5 p-10 rounded-[48px] border border-white/10 backdrop-blur-md relative">
                {/* Y-Axis Markers */}
                <div className="absolute left-6 top-10 bottom-24 flex flex-col justify-between text-[8px] font-black text-white/20 uppercase tracking-widest">
                  <span>$5k</span><span>$3k</span><span>$1k</span><span>$0</span>
                </div>

                <div className="flex justify-between items-end h-72 gap-4 ml-8">
                  {[
                    { day: "Mon", h: 42, rev: "$1.2k", busy: "Low" },
                    { day: "Tue", h: 65, rev: "$2.8k", busy: "Mid" },
                    { day: "Wed", h: 50, rev: "$1.9k", busy: "Mid" },
                    { day: "Thu", h: 95, rev: "$4.8k", busy: "Peak" }, 
                    { day: "Fri", h: 82, rev: "$3.9k", busy: "High" },
                    { day: "Sat", h: 88, rev: "$4.2k", busy: "High" },
                    { day: "Sun", h: 30, rev: "$0.8k", busy: "Closed" },
                  ].map((data, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-6 relative group/bar">
                      {/* Hover Tooltip */}
                      <div className="absolute -top-12 opacity-0 group-hover/bar:opacity-100 transition-all duration-300 pointer-events-none">
                        <div className="bg-[#C9A24D] text-[#3E2B24] px-3 py-1 rounded-lg text-[10px] font-black whitespace-nowrap shadow-xl uppercase">
                          {data.rev}
                        </div>
                      </div>

                      <div className="w-full bg-white/5 rounded-2xl relative overflow-hidden h-full">
                        <motion.div 
                          initial={{ height: 0 }}
                          whileInView={{ height: `${data.h}%` }}
                          transition={{ duration: 1.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                          className={`absolute bottom-0 w-full transition-colors duration-500 ${data.busy === 'Peak' ? 'bg-[#C9A24D]' : 'bg-white/20 group-hover/bar:bg-white/40'}`}
                        />
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-tighter ${data.busy === 'Peak' ? 'text-[#C9A24D]' : 'text-white/40'}`}>
                        {data.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Insight Card */}
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                className="absolute -right-8 -bottom-8 bg-white p-6 rounded-[32px] shadow-2xl hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-2 rounded-full"><ArrowUpRight className="text-green-600" size={20} /></div>
                  <div>
                    <p className="text-[9px] font-black text-[#7B6A63] uppercase tracking-widest leading-none mb-1">Peak Insight</p>
                    <p className="text-xl font-black text-[#3E2B24]">Thu +22%</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <div className="order-1 lg:order-2 space-y-8">
              <Zap className="text-[#C9A24D]" size={32} />
              <h2 className="text-5xl md:text-6xl font-black leading-none uppercase tracking-tighter">
                Predictive <br /><span className="text-[#C9A24D]">Weekly</span> Scaling
              </h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-md">
                Our algorithm identifies your "Peak Revenue Window." It suggests when to double-staff and when to run promotions, ensuring you never pay for an empty chair.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                <div className="space-y-2">
                  <h4 className="text-[#C9A24D] font-black text-2xl tracking-tighter">98.4%</h4>
                  <p className="text-[10px] font-bold uppercase text-white/40 tracking-widest">Data Accuracy</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[#C9A24D] font-black text-2xl tracking-tighter">+$3.2k</h4>
                  <p className="text-[10px] font-bold uppercase text-white/40 tracking-widest">Avg. Growth</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AESTHETIC GALLERY MARQUEE */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center max-w-2xl mx-auto">
             <h2 className="text-4xl md:text-6xl font-black text-[#3E2B24] uppercase tracking-tighter mb-6">Designed for <span className="text-[#C9A24D]">Expansion.</span></h2>
             <p className="text-[#7B6A63] font-medium italic">"The transition from one chair to a ten-station studio starts with the right data."</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=600&auto=format&fit=crop"
            ].map((url, i) => (
              <motion.div 
                whileHover={{ y: -15, scale: 1.02 }}
                key={i} 
                className={`h-64 rounded-[32px] overflow-hidden bg-gray-200 ${i % 2 !== 0 ? 'md:mt-12' : ''}`}
              >
                <img src={url} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Studio Detail" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CalendarFeature;