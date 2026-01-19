'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  Crown, 
  Sparkles, 
  Fingerprint,
  Activity,
  UserRoundCheck,
  Globe,
  CheckCircle2,
  Gem,
  Calendar,
  ShieldCheck
} from 'lucide-react';

const EliteMemberships = () => {
  const [activeTier, setActiveTier] = useState(0);

  // Explicitly typing variants to resolve the TS error
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] // This is where the error was
      } 
    }
  };

  const tiers = [
    {
      name: "Standard",
      level: "The Essential Elite",
      price: "₹1.5L / year",
      details: "Perfect for the regular guest who values time and consistency. This tier ensures you never have to wait for an appointment and keeps your look maintained with precision.",
      metrics: { retention: "92%", utilization: "78%", satisfaction: "4.9/5" },
      perks: [
        "Guaranteed Weekend Slots",
        "10% Off All Retail Products",
        "Complimentary Scalp Massages",
        "Seasonal Style Consultations"
      ],
      uiIcon: <Sparkles className="text-[#C9A24D]" size={32} />
    },
    {
      name: "Premium",
      level: "The Gold Standard",
      price: "₹3.5L / year",
      details: "Designed for those who view the salon as their private sanctuary. Includes high-access benefits and specialized treatments that go beyond standard maintenance.",
      metrics: { retention: "96%", utilization: "85%", satisfaction: "5.0/5" },
      perks: [
        "Private VIP Suite Access",
        "Unlimited Signature Blowouts",
        "Dedicated Style Concierge",
        "Priority Booking for Events"
      ],
      uiIcon: <Crown className="text-[#C9A24D]" size={32} />
    },
    {
      name: "Luxury",
      level: "The Ultimate Zenith",
      price: "₹7.0L / year",
      details: "Total salon integration. This tier is for the global citizen who requires 24/7 styling support, total privacy, and the ability to bring the salon experience anywhere in the world.",
      metrics: { retention: "99%", utilization: "94%", satisfaction: "5.0/5" },
      perks: [
        "Full Studio Buyout Rights",
        "Global In-Home Stylist Dispatch",
        "24/7 Direct Concierge Line",
        "Unlimited Family Guest Passes"
      ],
      uiIcon: <Fingerprint className="text-[#C9A24D]" size={32} />
    }
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-white min-h-screen text-[#1A1A1A] font-sans overflow-x-hidden selection:bg-[#C9A24D] selection:text-white"
    >
      
      {/* 1. KINETIC SIDE-BY-SIDE GALLERY */}
      <section className="flex flex-col lg:flex-row min-h-screen border-b border-[#EEEEEE]">
        
        {/* LEFT: THE INTERACTIVE LIST */}
        <div className="w-full lg:w-[40%] border-r border-[#EEEEEE] flex flex-col justify-center px-12 py-20">
          <motion.div variants={itemVariants} className="space-y-4 mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F5] border border-[#EEEEEE]">
              <Activity size={12} className="text-[#C9A24D]" />
              <span className="text-[10px] font-black uppercase tracking-widest">Membership Selection</span>
            </div>
            <h1 className="text-6xl font-black uppercase tracking-tighter leading-none">Choose Your <br /> <span className="text-[#C9A24D]">Access.</span></h1>
            <p className="text-gray-400 font-medium max-w-xs uppercase text-[10px] tracking-widest">Hover to explore tier-specific intelligence</p>
          </motion.div>

          <div className="space-y-0">
            {tiers.map((tier, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                onMouseEnter={() => setActiveTier(i)}
                className="group py-8 border-b border-[#F5F5F5] last:border-0 cursor-crosshair relative"
              >
                <div className="flex items-center justify-between relative z-10 transition-transform duration-500 group-hover:translate-x-4">
                  <div className="space-y-1">
                    <p className={`text-[10px] font-black transition-colors ${activeTier === i ? 'text-[#C9A24D]' : 'text-gray-300'}`}>
                      {tier.level}
                    </p>
                    <h2 className={`text-6xl font-black uppercase tracking-tighter transition-all ${activeTier === i ? 'text-[#1A1A1A]' : 'text-gray-200'}`}>
                      {tier.name}
                    </h2>
                  </div>
                  <ArrowRight active={activeTier === i} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT: THE DYNAMIC INTELLIGENCE PANEL */}
        <motion.div 
          variants={itemVariants}
          className="w-full lg:w-[60%] bg-[#FAFAFA] relative flex items-center justify-center p-8 lg:p-20"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTier}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div className="relative">
                <div className="aspect-[4/5] bg-white rounded-[40px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-[#EEEEEE] p-10 flex flex-col justify-between overflow-hidden">
                  <div className="flex justify-between items-start">
                    {tiers[activeTier].uiIcon}
                    <div className="text-right">
                      <p className="text-[9px] font-black uppercase text-[#C9A24D] tracking-widest">Annual Dues</p>
                      <p className="text-xl font-black tracking-tighter">{tiers[activeTier].price}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-4xl font-black uppercase tracking-tighter leading-none">{tiers[activeTier].name} <br /> <span className="text-[#C9A24D]">Benefits</span></h3>
                    <div className="space-y-3">
                      {tiers[activeTier].perks.map((perk, p) => (
                        <div key={p} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-500">
                          <CheckCircle2 size={12} className="text-[#C9A24D]" /> {perk}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 border-t border-[#F5F5F5] flex justify-between items-end">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white" />
                      ))}
                    </div>
                    <p className="text-[8px] font-black text-gray-300 uppercase tracking-[0.3em]">Join 200+ Members</p>
                  </div>
                </div>
                
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -top-6 -right-6 bg-[#1A1A1A] text-white p-6 rounded-3xl shadow-2xl"
                >
                  <p className="text-[8px] font-black text-[#C9A24D] uppercase mb-1">Satisfaction</p>
                  <p className="text-2xl font-black">{tiers[activeTier].metrics.satisfaction}</p>
                </motion.div>
              </div>

              <div className="space-y-12">
                <div className="space-y-4">
                  <p className="text-xs font-black text-[#C9A24D] uppercase tracking-widest">Why This Tier?</p>
                  <p className="text-lg font-medium leading-relaxed text-gray-500 italic">
                    "{tiers[activeTier].details}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 border-t border-[#EEEEEE] pt-12">
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Renewal Rate</p>
                    <p className="text-2xl font-black tracking-tighter">{tiers[activeTier].metrics.retention}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Usage Frequency</p>
                    <p className="text-2xl font-black tracking-tighter">{tiers[activeTier].metrics.utilization}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                   <div className="p-3 rounded-xl bg-white border border-[#EEEEEE] text-[#C9A24D]">
                     <Globe size={20} />
                   </div>
                   <div className="p-3 rounded-xl bg-white border border-[#EEEEEE] text-[#C9A24D]">
                     <UserRoundCheck size={20} />
                   </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 3. FINAL ANALYTICS STRIP */}
      <section className="bg-[#2A1D19] text-white py-24 px-12 lg:px-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A24D]/30 to-transparent" />
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
          {[
            { label: "Community MRR", val: "₹18.4L" },
            { label: "Elite Members", val: "242" },
            { label: "Avg Spend", val: "₹12,400" },
            { label: "Waitlist Time", val: "4 Months" }
          ].map((stat, s) => (
            <div key={s} className="group">
               <motion.p 
                 initial={{ opacity: 0, y: 10 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: s * 0.1 }}
                 className="text-4xl lg:text-5xl font-black tracking-tighter mb-2 group-hover:text-[#C9A24D] transition-colors duration-500"
               >
                 {stat.val}
               </motion.p>
               <p className="text-[10px] font-black uppercase text-[#C9A24D]/80 tracking-[0.4em]">
                 {stat.label}
               </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. DEEP DIVE DETAILS */}
      <section className="py-32 px-12 lg:px-32 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            {[
              { 
                icon: <Calendar />, 
                title: "Effortless Booking", 
                desc: "Never look at a calendar again. Our AI-driven engine predicts your next grooming session and reserves your preferred slot automatically." 
              },
              { 
                icon: <Gem />, 
                title: "Curated Luxury", 
                desc: "Access a rotating gallery of niche fragrances and hair treatments available exclusively to our membership collective." 
              },
              { 
                icon: <ShieldCheck />, 
                title: "Priority Vault", 
                desc: "Your style preferences, formula history, and beverage choices are encrypted and synced across all our global partner studios." 
              }
            ].map((item, i) => (
              <motion.div 
                whileInView={{ opacity: [0, 1], y: [20, 0] }}
                viewport={{ once: true }}
                key={i} 
                className="space-y-6"
              >
                <div className="w-16 h-16 bg-[#FAFAFA] rounded-2xl flex items-center justify-center text-[#C9A24D]">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-black uppercase tracking-tighter">{item.title}</h4>
                <p className="text-gray-400 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const ArrowRight = ({ active }: { active: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={`transition-all duration-500 ${active ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#C9A24D" strokeWidth="3" strokeLinecap="square"/>
  </svg>
);

export default EliteMemberships;