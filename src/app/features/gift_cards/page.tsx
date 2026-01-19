// # Paste your code/text here
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gift, 
  Send, 
  Smartphone, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  BarChart3,
  MailOpen,
  MousePointer2,
  Ticket
} from 'lucide-react';

const GiftCardEngine = () => {
  const [selectedAmount, setSelectedAmount] = useState('₹5,000');

  return (
    <div className="bg-white min-h-screen text-[#1A1A1A] font-sans selection:bg-[#C9A24D] selection:text-white">
      
      {/* 1. HERO: THE DIGITAL ENVELOPE */}
      <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        
        {/* LEFT: CUSTOMIZATION */}
        <div className="flex flex-col justify-center px-12 lg:px-24 py-20 border-r border-[#EEEEEE]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F5] border border-[#EEEEEE]">
                <Gift size={12} className="text-[#C9A24D]" />
                <span className="text-[10px] font-black uppercase tracking-widest">Revenue Accelerator</span>
              </div>
              <h1 className="text-7xl font-black uppercase tracking-tighter leading-[0.8]">
                Gift <br /> <span className="text-[#C9A24D]">Couture.</span>
              </h1>
              <p className="text-gray-500 font-medium max-w-sm">
                Transform traditional gifting into a high-conversion digital experience. Fully integrated with your salon's ledger.
              </p>
            </div>

            <div className="space-y-8">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Select Endowment</p>
              <div className="grid grid-cols-3 gap-4">
                {['₹5,000', '₹10,000', '₹25,000'].map((amt) => (
                  <div 
                    key={amt}
                    onMouseEnter={() => setSelectedAmount(amt)}
                    className={`py-6 text-center rounded-3xl border transition-all duration-500 cursor-none ${selectedAmount === amt ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white text-[#1A1A1A] border-[#EEEEEE]'}`}
                  >
                    <span className="text-sm font-black">{amt}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: THE VISUAL ASSET */}
        <div className="bg-[#FAFAFA] flex items-center justify-center p-12 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedAmount}
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              className="relative w-full max-w-md aspect-[1.6/1] bg-white rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-[#EEEEEE] p-12 flex flex-col justify-between overflow-hidden"
            >
              {/* Glossy Overlay UI */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#C9A24D]/10 to-transparent rounded-bl-full" />
              
              <div className="flex justify-between items-start z-10">
                <div className="space-y-1">
                  <p className="text-[8px] font-black uppercase tracking-widest text-[#C9A24D]">Official Endowment</p>
                  <h2 className="text-2xl font-black uppercase tracking-tight">The Salon Asset</h2>
                </div>
                <Ticket className="text-[#1A1A1A]" size={24} />
              </div>

              <div className="z-10">
                <p className="text-5xl font-black tracking-tighter">{selectedAmount}</p>
                <p className="text-[9px] font-medium text-gray-400 uppercase tracking-widest mt-2 italic">Redeemable at any location</p>
              </div>

              <div className="flex justify-between items-end z-10 pt-6 border-t border-[#F5F5F5]">
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-200" />)}
                </div>
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-300">Auth Token: 882-QX</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Floating Success Notification UI */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute bottom-20 right-20 bg-[#1A1A1A] text-white p-6 rounded-3xl shadow-2xl flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-[#C9A24D] flex items-center justify-center">
              <Send size={18} />
            </div>
            <div>
              <p className="text-[8px] font-black uppercase text-[#C9A24D]">Status</p>
              <p className="text-xs font-bold uppercase tracking-tight">Sent to Ananya</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CAPABILITIES GRID (No Empty Space) */}
      <section className="py-32 px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-1px bg-[#EEEEEE] border border-[#EEEEEE]">
          {[
            { 
              icon: <Smartphone size={28}/>, 
              title: "Digital Delivery", 
              desc: "Instant SMS & Email delivery with high-fidelity animated unboxing experience." 
            },
            { 
              icon: <ShieldCheck size={28}/>, 
              title: "Fraud Shield", 
              desc: "Blockchain-inspired secure tokens to prevent unauthorized duplication." 
            },
            { 
              icon: <BarChart3 size={28}/>, 
              title: "Liability Tracking", 
              desc: "Real-time ledger updates to track outstanding card balances and expirations." 
            }
          ].map((feature, i) => (
            <div key={i} className="bg-white p-16 space-y-6 hover:bg-[#FAFAFA] transition-all group">
              <div className="text-[#C9A24D] group-hover:scale-110 transition-transform duration-500">{feature.icon}</div>
              <h3 className="text-xl font-black uppercase tracking-tighter">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. EXPERIENCE PREVIEW: THE UNBOXING */}
      <section className="py-40 bg-[#1A1A1A] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-6xl font-black uppercase tracking-tighter leading-none">
              The <br /> <span className="text-[#C9A24D]">Unboxing.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              When the recipient opens their gift, they are greeted with a personalized cinematic video from the studio, setting the stage for their visit.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest"><MailOpen size={14} className="text-[#C9A24D]" /> Auto-Open</div>
              <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest"><Sparkles size={14} className="text-[#C9A24D]" /> AI Personalization</div>
            </div>
          </div>

          <div className="relative">
            <div className="w-full aspect-square bg-white/5 rounded-[60px] border border-white/10 flex items-center justify-center group overflow-hidden">
               <div className="relative">
                 <motion.div 
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 6 }}
                 >
                   <Gift className="text-[#C9A24D]" size={120} strokeWidth={0.5} />
                 </motion.div>
                 <MousePointer2 className="absolute -bottom-4 -right-4 text-white" size={32} />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLOSING: CORPORATE GIFTING */}
      <section className="py-40 bg-white text-center px-12">
        <div className="max-w-3xl mx-auto space-y-12">
           <Clock className="text-[#C9A24D] mx-auto" size={40} />
           <h2 className="text-7xl font-black uppercase tracking-tighter leading-[0.8]">
             Endless <br /> <span className="text-[#C9A24D]">Liquidity.</span>
           </h2>
           <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Generate revenue 24/7 without opening a single door.</p>
        </div>
      </section>

    </div>
  );
};

export default GiftCardEngine;