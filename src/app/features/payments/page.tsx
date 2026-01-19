'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  IndianRupee, 
  ShieldCheck, 
  Zap, 
  Receipt, 
  Smartphone,
  TrendingUp,
  Activity,
  ArrowDown,
  Layers,
  Search,
  CheckCircle2,
  Clock,
  Fingerprint
} from 'lucide-react';

const PaymentsDetailedUI = () => {
  const { scrollYProgress } = useScroll();
  
  // Parallax for the word "EASY"
  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -300]);

  return (
    <div className="bg-white min-h-screen text-[#1A1A1A] font-sans selection:bg-[#C9A24D] selection:text-white overflow-x-hidden">
      
      {/* 1. HERO: SUBTLE "EASY" BACKGROUND WITH RIGHT-SIDE DATA */}
      <section className="min-h-screen flex items-center px-12 lg:px-32 relative border-b border-[#F5F5F5] overflow-hidden">
        
        {/* BG TEXT - FOCUS ON "EASY" */}
        <motion.div style={{ x: xLeft }} className="absolute top-[42%] -left-10 whitespace-nowrap opacity-[0.05] pointer-events-none z-0">
          <h2 className="text-[20vw] font-black text-gray-500 leading-none tracking-tighter uppercase">EASY</h2>
        </motion.div>

        <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-[10vw] font-black leading-[0.85] tracking-tighter uppercase">
              <motion.span 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="block"
              >BEYOND</motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-[#C9A24D] block italic"
              >BILLING.</motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl font-medium text-gray-400 max-w-lg leading-relaxed"
            >
              Every transaction is a data point. Automated GST, split-commissions, and instant UPI settlement for high-end salon operations.
            </motion.p>
          </div>

          {/* RIGHT CONTENT - FILLING THE GAP */}
          <div className="lg:col-span-5 flex flex-col justify-center items-end relative">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="w-full max-w-sm space-y-8 border-l border-[#F5F5F5] pl-10"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C9A24D] animate-ping" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300">Live Fiscal Feed</span>
                </div>
                <p className="text-4xl font-black tracking-tighter italic">₹1,42,800.00</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Processed Today // 24 Nodes</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#FAFAFA] border border-[#EEEEEE]">
                   <p className="text-[8px] font-black uppercase text-gray-400 mb-1">UPI Rate</p>
                   <p className="text-sm font-black italic">0.0% FEE</p>
                </div>
                <div className="p-4 bg-[#FAFAFA] border border-[#EEEEEE]">
                   <p className="text-[8px] font-black uppercase text-gray-400 mb-1">Sync Time</p>
                   <p className="text-sm font-black italic">0.02 MS</p>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4 opacity-20">
                <Fingerprint size={40} strokeWidth={1} />
                <div className="h-px flex-1 bg-gray-300" />
                <ShieldCheck size={40} strokeWidth={1} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. LIVE TRANSACTION LEDGER */}
      <section className="py-40 px-12 lg:px-32 bg-[#FAFAFA]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          <div className="lg:col-span-8">
            <div className="bg-white border border-[#EEEEEE] rounded-sm overflow-hidden shadow-sm">
              <div className="p-6 border-b border-[#F5F5F5] flex justify-between items-center bg-white">
                <div className="flex items-center gap-4">
                  <Search size={16} className="text-gray-300" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Transaction Audit Log // Mumbai North</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[9px] font-black uppercase tracking-tighter text-gray-400">Live Sync</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-[#FAFAFA]">
                      <th className="p-6">Time</th>
                      <th className="p-6">Service / Client</th>
                      <th className="p-6">Method</th>
                      <th className="p-6 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium">
                    {[
                      { time: "14:22", service: "Balayage - Ananya R.", method: "UPI / PhonePe", amount: "₹12,500" },
                      { time: "13:45", service: "Keratin - Sameer K.", method: "Credit Card", amount: "₹8,200" },
                      { time: "13:10", service: "Skin Detox - Rahul V.", method: "Cash", amount: "₹4,500" },
                      { time: "12:50", service: "Bridal Trial - Megha S.", method: "UPI / GPay", amount: "₹18,000" }
                    ].map((row, i) => (
                      <motion.tr 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className="border-b border-[#F5F5F5] hover:bg-gray-50 transition-colors"
                      >
                        <td className="p-6 text-gray-400 font-black">{row.time}</td>
                        <td className="p-6 uppercase tracking-tighter font-black">{row.service}</td>
                        <td className="p-6 flex items-center gap-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-[#C9A24D]" />
                           <span className="text-[10px] uppercase font-black">{row.method}</span>
                        </td>
                        <td className="p-6 text-right font-black">{row.amount}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <h3 className="text-4xl font-black uppercase tracking-tighter">Settlement <br /> <span className="text-[#C9A24D]">Breakdown.</span></h3>
            <div className="space-y-6">
              {[
                { label: "CGST (9%)", val: "₹1,620", width: "30%" },
                { label: "SGST (9%)", val: "₹1,620", width: "30%" },
                { label: "Stylist Commission", val: "₹3,400", width: "50%" },
                { label: "Net Profit", val: "₹11,360", width: "80%" }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>{item.label}</span>
                    <span>{item.val}</span>
                  </div>
                  <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: item.width }}
                      className="h-full bg-[#C9A24D]" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL ARCHITECTURE */}
      <section className="py-32 px-12 lg:px-32 bg-white">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-4">
            <Smartphone className="text-[#C9A24D]" size={32} />
            <h4 className="text-xl font-black uppercase tracking-tighter">Dynamic QR</h4>
            <p className="text-sm text-gray-400 font-medium leading-relaxed">Unique QR codes generated for every specific bill amount, preventing manual entry errors by clients.</p>
          </div>
          <div className="space-y-4">
            <Layers className="text-[#C9A24D]" size={32} />
            <h4 className="text-xl font-black uppercase tracking-tighter">Split Settlement</h4>
            <p className="text-sm text-gray-400 font-medium leading-relaxed">Accept partial payments across UPI, Card, and Cash on a single invoice without breaking the ledger.</p>
          </div>
          <div className="space-y-4">
            <ShieldCheck className="text-[#C9A24D]" size={32} />
            <h4 className="text-xl font-black uppercase tracking-tighter">Bank Grade</h4>
            <p className="text-sm text-gray-400 font-medium leading-relaxed">All card data is tokenized through PCI-DSS Level 1 gateways. No sensitive data is ever stored locally.</p>
          </div>
        </div>
      </section>

      {/* 4. REAL-TIME FLOW STRIP */}
      <section className="bg-[#1A1A1A] py-24 px-12 lg:px-32 text-white">
        <div className="max-w-[1600px] mx-auto flex flex-wrap justify-between gap-12">
          {[
            { icon: <Clock size={20}/>, label: "Settlement Cycle", val: "T + 1 Business Day" },
            { icon: <CheckCircle2 size={20}/>, label: "Compliance", val: "GST Ready (India)" },
            { icon: <TrendingUp size={20}/>, label: "Volume Limit", val: "Unlimited Processing" },
            { icon: <Activity size={20}/>, label: "Latency", val: "< 0.02ms Response" }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="text-[#C9A24D] mt-1">{item.icon}</div>
              <div className="space-y-1">
                <p className="text-[9px] font-black uppercase tracking-widest text-gray-500">{item.label}</p>
                <p className="text-lg font-black italic">{item.val}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. MINIMAL CLOSING */}
      <section className="py-60 flex flex-col items-center text-center px-12 bg-white relative">
        <div className="w-12 h-px bg-[#C9A24D] mb-12" />
        <h2 className="text-7xl lg:text-[10vw] font-black uppercase tracking-tighter leading-none">
          Precise <br /> <span className="text-[#C9A24D] italic">Profits.</span>
        </h2>
        <p className="mt-8 text-[10px] font-black uppercase tracking-[1em] text-gray-300">End of Module</p>
      </section>

    </div>
  );
};

export default PaymentsDetailedUI;