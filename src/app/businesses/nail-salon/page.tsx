"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Calendar, 
  Palette, 
  TrendingUp, 
  ArrowRight, 
  Heart, 
  Clock, 
  UserCircle 
} from "lucide-react";

/* ================= CHIC IMAGES ================= */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1600&auto=format&fit=crop", // Elegant nail station
  manicure: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?q=80&w=1200&auto=format&fit=crop", // Detailed nail art
  pedicure: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=1200&auto=format&fit=crop", // Luxury pedicure spa
  polish: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop", // Product shelf
};

/* ================= ANIMATION VARIANTS ================= */
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] }
};

export default function NailSalonPage() {
  return (
    <main className="bg-[#FBF7F4] text-[#2D1B15] selection:bg-[#4A1F23]/10">

      {/* ================= HERO ================= */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="w-4 h-4 text-[#C9A24D]" />
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#C9A24D] font-bold">
              The Art of the Manicure
            </p>
          </div>

          <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] mb-8">
            Precision Beauty <br /> 
            <span className="italic font-light text-[#6A5550]">Refined for You.</span>
          </h1>

          <p className="text-xl text-[#6A5550] max-w-xl mb-12 font-light leading-relaxed">
            Manage your boutique nail studio with ease. From complex nail art bookings 
            to polish inventory and loyalty rewards, we handle the details so you can focus on the art.
          </p>

          <div className="flex flex-col sm:row gap-5">
            <Link
              href="/auth/register"
              className="bg-[#4A1F23] text-[#FBF7F4] px-10 py-5 rounded-full text-sm tracking-[0.2em] uppercase font-bold hover:bg-[#2D1B15] transition-all flex items-center justify-center gap-3 group"
            >
              Start Free Trial <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/booking"
              className="border border-[#4A1F23]/20 bg-white/50 backdrop-blur-sm px-10 py-5 rounded-full text-sm tracking-[0.2em] uppercase font-bold hover:bg-[#4A1F23]/5 transition-all text-center"
            >
              Book a Demo
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl"
        >
          <Image src={IMAGES.hero} alt="Luxury nail salon" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B15]/20 to-transparent" />
        </motion.div>
      </section>

      {/* ================= STATS BAR ================= */}
      <section className="bg-white py-20 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <Stat value="+72%" label="Repeat Clients" icon={<Heart className="w-5 h-5 mb-2 mx-auto text-[#C9A24D]" />} />
          <Stat value="10min" label="Faster Turnover" icon={<Clock className="w-5 h-5 mb-2 mx-auto text-[#C9A24D]" />} />
          <Stat value="4x" label="Daily Seat Usage" icon={<Calendar className="w-5 h-5 mb-2 mx-auto text-[#C9A24D]" />} />
          <Stat value="98%" label="Satisfaction" icon={<Sparkles className="w-5 h-5 mb-2 mx-auto text-[#C9A24D]" />} />
        </div>
      </section>

      {/* ================= CORE SERVICES ================= */}
      <section className="py-32 bg-[#FFF9F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="text-center mb-24">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold mb-4">The Studio Suite</p>
            <h2 className="font-serif text-4xl lg:text-5xl">Built for High-End Nail Studios</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard
              image={IMAGES.manicure}
              icon={<Palette className="w-5 h-5" />}
              title="Artist Scheduling"
              desc="Deep-dive into nail art complexity and artist-specific booking durations."
            />
            <FeatureCard
              image={IMAGES.pedicure}
              icon={<Sparkles className="w-5 h-5" />}
              title="Spa Management"
              desc="Manage luxury pedicure stations, foot-spa zones, and technician rotations."
            />
            <FeatureCard
              image={IMAGES.polish}
              icon={<TrendingUp className="w-5 h-5" />}
              title="Inventory & Trends"
              desc="Live tracking for polish brands, shades, and trending seasonal color alerts."
            />
          </div>
        </div>
      </section>

      {/* ================= ANALYTICS SECTION ================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold mb-4">
              Studio Intelligence
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-8 leading-tight">
              Visualize Your <br />Growth & Trends
            </h2>
            <p className="text-[#6A5550] text-lg mb-10 font-light leading-relaxed">
              Identify your most popular nail services and peak studio hours. Our 
              analytics dashboard helps you stock the right shades before they trend.
            </p>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-4 text-sm tracking-[0.2em] uppercase font-bold border-b-2 border-[#C9A24D] pb-2 text-[#2D1B15] group"
            >
              Access Salon Dashboard
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="bg-white rounded-[3rem] p-12 shadow-[0_40px_80px_rgba(0,0,0,0.04)] border border-black/5 relative overflow-hidden"
          >
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FBF7F4] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#C9A24D]" />
                </div>
                <h4 className="text-sm font-bold uppercase tracking-widest">Monthly Revenue</h4>
              </div>
              <span className="font-serif text-xl">$12,450.00</span>
            </div>
            
            <svg viewBox="0 0 300 120" className="w-full h-40">
              <defs>
                <linearGradient id="nailGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C9A24D" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#C9A24D" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path 
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: [0.42, 0, 0.58, 1] }}
                d="M0,100 C40,95 80,85 120,80 C160,70 200,50 240,45 280,30 300,10" 
                fill="none" 
                stroke="#C9A24D" 
                strokeWidth="4" 
                strokeLinecap="round"
              />
              <path d="M0,100 C40,95 80,85 120,80 C160,70 200,50 240,45 280,30 300,10 V120 H0 Z" fill="url(#nailGrad)" />
            </svg>
            
            <div className="flex justify-between mt-6 text-[10px] uppercase tracking-widest font-bold text-[#6A5550]">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
              <span>Sun</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-32 text-center">
        <motion.div {...fadeInUp}>
          <p className="font-serif italic text-3xl text-[#2D1B15] mb-12">
            Elevate every detail. Delight every client.
          </p>

          <Link
            href="/auth/register"
            className="inline-block bg-[#C9A24D] text-[#2D1B15] px-16 py-6 rounded-full text-sm tracking-[0.3em] uppercase font-black hover:bg-[#4A1F23] hover:text-[#FBF7F4] transition-all transform hover:scale-105 shadow-2xl"
          >
            Start Free Trial
          </Link>
        </motion.div>
      </section>

    </main>
  );
}

/* ================= COMPONENTS ================= */

function Stat({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="group"
    >
      <div className="transition-transform group-hover:-translate-y-1 duration-300">{icon}</div>
      <p className="font-serif text-4xl text-[#2D1B15] mb-1">{value}</p>
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#6A5550] font-bold opacity-60">{label}</p>
    </motion.div>
  );
}

function FeatureCard({ image, title, desc, icon }: { image: string; title: string; desc: string; icon: React.ReactNode }) {
  return (
    <motion.div 
      whileHover={{ y: -15 }}
      className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.03)] border border-black/5 h-full group transition-all duration-500"
    >
      <div className="relative h-64 overflow-hidden">
        <Image src={image} alt={title} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg text-[#C9A24D]">
          {icon}
        </div>
      </div>
      <div className="p-10">
        <h3 className="font-serif text-2xl mb-4 text-[#2D1B15]">{title}</h3>
        <p className="text-[#6A5550] leading-relaxed font-light mb-6">{desc}</p>
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#C9A24D]">
          <UserCircle className="w-3 h-3" /> Professional Suite
        </div>
      </div>
    </motion.div>
  );
}