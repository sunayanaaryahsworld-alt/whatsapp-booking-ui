'use client';

import React from 'react';
import { 
  Megaphone, 
  Target, 
  Sparkles, 
  BarChart3, 
  Layers, 
  Flame,
  Layout,
  MousePointer2,
  Check
} from 'lucide-react';
import { motion } from 'framer-motion';

const CampaignIntelligence = () => {
  return (
    <div className="bg-white font-sans selection:bg-[#C9A24D] selection:text-white overflow-x-hidden">
      
      {/* 1. HERO: THE LAUNCHPAD */}
      <section className="min-h-screen flex items-center justify-center px-6 bg-[#FCFAF8] relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white border border-[#EADFD8]">
              <Megaphone className="text-[#C9A24D]" size={14} />
              <span className="text-[10px] font-black text-[#3E2B24] uppercase tracking-[0.4em]">Campaign Engine</span>
            </div>
            
            <h1 className="text-7xl md:text-[8rem] font-black text-[#3E2B24] leading-[0.8] tracking-tighter uppercase">
              Impact <br /><span className="text-[#C9A24D]">Studio.</span>
            </h1>
            
            <p className="text-[#7B6A63] text-xl font-medium max-w-lg leading-relaxed">
              Craft beautiful, high-conversion marketing campaigns in minutes. Use AI-driven segmentation to reach the right guests with the right offer.
            </p>
          </motion.div>

          {/* UI VISUAL: CAMPAIGN COMPOSER */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-8 rounded-[56px] shadow-[0_50px_100px_-20px_rgba(62,43,36,0.1)] border border-[#EADFD8] relative z-10"
            >
              <div className="flex items-center justify-between mb-8">
                <p className="text-[10px] font-black text-[#C9A24D] uppercase tracking-[0.2em]">New Campaign: Summer Glow</p>
                <div className="flex gap-1">
                  {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#EADFD8]" />)}
                </div>
              </div>

              <div className="space-y-6">
                {/* Visualizing Segment Selection */}
                <div className="p-5 rounded-3xl bg-[#FCFAF8] border border-[#EADFD8] space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase text-[#3E2B24]">Target Audience</span>
                    <span className="text-[9px] font-bold text-[#C9A24D]">1,240 Selected</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 bg-[#3E2B24] text-white text-[8px] font-black rounded-full uppercase tracking-widest">Color Guests</div>
                    <div className="px-3 py-1 bg-white border border-[#EADFD8] text-[#3E2B24] text-[8px] font-black rounded-full uppercase tracking-widest">High Spenders</div>
                  </div>
                </div>

                {/* Visualizing Message Preview */}
                <div className="p-5 rounded-3xl bg-[#3E2B24] text-white relative overflow-hidden">
                   <p className="text-[8px] font-black text-[#C9A24D] uppercase mb-2">SMS Preview</p>
                   <p className="text-sm font-medium leading-tight italic">"Ready for a refresh? Book your Summer Balayage today and receive a complimentary gloss treatment."</p>
                   <MousePointer2 className="absolute bottom-4 right-4 text-[#C9A24D]" size={20} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CAMPAIGN METRICS (Real-time Feedback) */}
      <section className="py-24 bg-white border-y border-[#EADFD8]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: "Bookings Generated", val: "142" },
            { label: "Revenue Attributed", val: "₹5.4L" },
            { label: "CTR (Click Rate)", val: "24.2%" },
            { label: "Cost Per Booking", val: "₹180" }
          ].map((stat, i) => (
            <div key={i} className="space-y-1">
               <p className="text-[#3E2B24] text-4xl font-black tracking-tighter">{stat.val}</p>
               <p className="text-[#C9A24D] text-[9px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURE: INTELLIGENT SEGMENTATION */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-6xl font-black text-[#3E2B24] uppercase tracking-tighter leading-[0.85]">
              Sniper <br /><span className="text-[#C9A24D]">Precision.</span>
            </h2>
            <p className="text-[#7B6A63] text-lg font-medium leading-relaxed">
              Don't broadcast—narrowcast. Our AI analyzes 20+ data points to identify which clients are most likely to respond to your current offer.
            </p>
            
            <div className="space-y-4 pt-4">
               {[
                 { icon: <Flame size={16}/>, text: "Last visit > 90 days ago" },
                 { icon: <Target size={16}/>, text: "Prefer Balayage services" },
                 { icon: <Layout size={16}/>, text: "Purchased retail in last 6 months" }
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-3">
                    <div className="text-[#C9A24D]">{item.icon}</div>
                    <span className="text-[10px] font-black text-[#3E2B24] uppercase tracking-widest">{item.text}</span>
                 </div>
               ))}
            </div>
          </div>

          <div className="lg:col-span-7">
             <div className="grid grid-cols-2 gap-6">
                <div className="p-10 rounded-[48px] bg-[#FCFAF8] border border-[#EADFD8] aspect-square flex flex-col justify-center text-center">
                   <BarChart3 className="text-[#C9A24D] mx-auto mb-6" size={40} />
                   <p className="text-sm font-black text-[#3E2B24] uppercase tracking-tighter">ROI Tracking</p>
                </div>
                <div className="p-10 rounded-[48px] bg-[#3E2B24] text-white aspect-square flex flex-col justify-center text-center translate-y-12">
                   <Layers className="text-[#C9A24D] mx-auto mb-6" size={40} />
                   <p className="text-sm font-black uppercase tracking-tighter">A/B Testing</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. CAMPAIGN ARCHETYPES (Quick Visuals) */}
      <section className="py-32 px-6 bg-[#FCFAF8]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "Seasonal Drops", desc: "Launch quarterly collections to your most fashion-forward clients." },
             { title: "Flash Fillers", desc: "Automated texts to fill cancellation gaps within 24 hours." },
             { title: "VIP Exclusives", desc: "Invite-only events for your top 5% revenue generators." }
           ].map((type, i) => (
             <div key={i} className="bg-white p-12 rounded-[56px] border border-[#EADFD8] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8">
                   <Check className="text-[#C9A24D] opacity-20" size={48} />
                </div>
                <h3 className="text-2xl font-black text-[#3E2B24] uppercase tracking-tight mb-4">{type.title}</h3>
                <p className="text-[#7B6A63] text-sm leading-relaxed mb-6">{type.desc}</p>
                <div className="h-1 w-12 bg-[#C9A24D] transition-all group-hover:w-full" />
             </div>
           ))}
        </div>
      </section>

      {/* 5. STATEMENT EXIT */}
      <section className="py-40 bg-white">
        <div className="max-w-4xl mx-auto text-center px-6">
           <Sparkles className="text-[#C9A24D] mx-auto mb-10" size={32} />
           <h2 className="text-6xl md:text-[8rem] font-black text-[#3E2B24] uppercase tracking-tighter leading-[0.8]">
             Market <br /><span className="text-[#C9A24D]">Better.</span>
           </h2>
        </div>
      </section>

    </div>
  );
};

export default CampaignIntelligence;