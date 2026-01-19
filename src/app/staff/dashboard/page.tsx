"use client";
import React, { useState } from 'react';
import { motion } from "framer-motion";
import { 
  Clock, Star, Award, TrendingUp, ChevronRight, 
  CheckCircle, Zap, MapPin 
} from "lucide-react";

/* ==========================================================
   MOCK DATA (Replace this with an API call later)
   ========================================================== */
const STAFF_PROFILE = {
  name: "Kavita Menon",
  role: "Senior Therapist",
  specialty: "Ayurvedic & Deep Tissue Therapy",
  rating: 4.9,
  todaySessions: 6,
  location: "Bandra, Mumbai"
};

const KPI_DATA = [
  { id: 1, title: "Monthly Revenue Share", value: "₹85,400", trend: "+12%", description: "Top 5% of staff", icon: TrendingUp },
  { id: 2, title: "Completion Rate", value: "98%", trend: "Stable", description: "30/32 tasks done", icon: CheckCircle },
  { id: 3, title: "Experience Points", value: "1,240 XP", trend: "+150", description: "Level 5 Therapist", icon: Zap },
];

const SKILLS = [
  { label: "Ayurvedic Massage", progress: 92, color: "#C9A24D", count: "156 Sessions" },
  { label: "Deep Tissue", progress: 75, color: "#7B6A63", count: "84 Sessions" },
  { label: "Aromatherapy", progress: 60, color: "#E3C6AD", count: "42 Sessions" },
];

const NEXT_SESSION = {
  initials: "PS",
  clientName: "Priya Sharma",
  service: "Ayurvedic Massage",
  duration: "90 min",
  time: "10:00 AM",
  room: "Room 04"
};

/* ==========================================================
   ANIMATION VARIANTS
   ========================================================== */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function StaffPerformanceDashboard() {
  // Handlers for button clicks (Backend ready)
  const handleDetailsClick = () => console.log("Fetching detailed logs...");
  const handleClaimRewards = () => alert("Reward claim request sent to Admin!");
  const handleSessionClick = () => console.log("Opening session details...");

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="p-8 bg-linen min-h-screen font-sans text-cocoa"
    >
      {/* Header */}
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <motion.div variants={itemVariants}>
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-4xl font-serif text-cocoa">{STAFF_PROFILE.name}</h1>
            <span className="px-3 py-1 bg-gold/10 text-goldDark text-xs font-bold rounded-full border border-gold/20 flex items-center gap-1">
              <Award size={12} /> {STAFF_PROFILE.role}
            </span>
          </div>
          <p className="text-taupe italic flex items-center gap-2">
            <MapPin size={14} className="text-gold" /> {STAFF_PROFILE.location} • {STAFF_PROFILE.specialty}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex gap-3">
          <div className="text-right px-4 border-r border-borderSoft">
            <p className="text-xs uppercase tracking-widest text-taupe font-bold">Rating</p>
            <p className="text-xl font-semibold flex items-center justify-end gap-1">
              {STAFF_PROFILE.rating} <Star size={16} fill="#C9A24D" className="text-gold" />
            </p>
          </div>
          <div className="text-right px-4">
            <p className="text-xs uppercase tracking-widest text-taupe font-bold">Today</p>
            <p className="text-xl font-semibold">{STAFF_PROFILE.todaySessions} Sessions</p>
          </div>
        </motion.div>
      </header>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {KPI_DATA.map((kpi) => (
          <StaffKpiCard key={kpi.id} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          {/* Service Mastery */}
          <div className="bg-pearl rounded-3xl p-8 border border-borderSoft shadow-card">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-serif">Service Mastery</h2>
              <button 
                suppressHydrationWarning
                onClick={handleDetailsClick}
                className="text-gold text-sm font-bold flex items-center gap-1 hover:text-goldDark transition-colors"
              >
                Details <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-8">
              {SKILLS.map((skill, index) => (
                <SkillProgressBar key={index} {...skill} />
              ))}
            </div>
          </div>

          {/* Schedule Preview */}
          <div className="bg-pearl rounded-3xl p-8 border border-borderSoft shadow-card overflow-hidden">
             <h2 className="text-xl font-serif mb-6">Your Next Session</h2>
             <motion.div 
               whileHover={{ x: 5 }}
               onClick={handleSessionClick}
               className="flex items-center justify-between p-6 bg-sand/30 rounded-2xl border border-gold/10 hover:border-gold/30 transition-all cursor-pointer group"
             >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-gold text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-soft">
                    {NEXT_SESSION.initials}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{NEXT_SESSION.clientName}</h3>
                    <p className="text-taupe text-sm">{NEXT_SESSION.service} • {NEXT_SESSION.duration}</p>
                  </div>
                </div>
                <div className="text-right">
                   <p className="font-bold text-gold">{NEXT_SESSION.time}</p>
                   <p className="text-xs text-taupe uppercase tracking-widest font-bold">{NEXT_SESSION.room}</p>
                </div>
             </motion.div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="bg-gradient-to-br from-cocoa to-taupe rounded-3xl p-8 text-pearl shadow-float relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/20 blur-3xl rounded-full" />
            <h3 className="text-xl font-serif mb-4">Pro Achievement</h3>
            <div className="flex items-center gap-4 mb-6">
               <div className="p-3 bg-gold/20 rounded-xl border border-gold/30">
                  <Award className="text-gold" size={24} />
               </div>
               <p className="text-sm font-medium leading-relaxed opacity-90">
                 You are only <span className="text-gold font-bold">4 sessions</span> away from the "Elite Healer" badge!
               </p>
            </div>
            <button 
              suppressHydrationWarning
              onClick={handleClaimRewards}
              className="w-full py-3 bg-pearl text-cocoa hover:bg-gold hover:text-white rounded-xl font-bold text-sm transition-all shadow-soft"
            >
              Claim Rewards
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ================= HELPER COMPONENTS ================= */

function StaffKpiCard({ title, value, icon: Icon, trend, description }: any) {
  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -5 }}
      className="bg-pearl p-6 rounded-3xl border border-borderSoft shadow-soft group cursor-default"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-sand rounded-2xl text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-300">
          <Icon size={24} />
        </div>
        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">{trend}</span>
      </div>
      <p className="text-xs uppercase tracking-widest text-taupe font-bold mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-cocoa mb-2">{value}</h3>
      <p className="text-xs text-taupe opacity-70">{description}</p>
    </motion.div>
  );
}

function SkillProgressBar({ label, progress, color, count }: any) {
  return (
    <div>
      <div className="flex justify-between mb-3 text-sm font-bold uppercase tracking-widest text-taupe">
        <span>{label}</span>
        <span className="text-cocoa">{count}</span>
      </div>
      <div className="h-3 bg-sand rounded-full overflow-hidden shadow-inner">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${progress}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full rounded-full shadow-soft"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}