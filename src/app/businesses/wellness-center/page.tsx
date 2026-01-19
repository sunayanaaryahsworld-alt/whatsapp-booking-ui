"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, easeOut } from "framer-motion";
import { Sparkles, Flower2, Heart, ArrowRight, TrendingUp } from "lucide-react";

/* ================= PROFESSIONAL IMAGES ================= */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop", // High-end Yoga/Wellness space
  yoga: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=800&auto=format&fit=crop", // Professional Yoga Instructor
  meditation: "https://images.unsplash.com/photo-1528319725582-ddc0b60ea2d1?q=80&w=800&auto=format&fit=crop", // Serene Meditation
  therapy: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop", // Holistic Therapy/Spa
};

/* ================= ANIMATION VARIANTS ================= */
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: easeOut }
};

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { staggerChildren: 0.2 }
};

export default function WellnessCenterPage() {
  return (
    <main className="bg-[#FBF7F4] text-[#2D1B15] selection:bg-[#C9A24D]/30">
      
      {/* ================= HERO ================= */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full border border-[#C9A24D]/30 text-[10px] uppercase tracking-[0.4em] text-[#C9A24D] font-bold mb-8">
            Digital Wellness Suite
          </span>

          <h1 className="font-serif text-5xl lg:text-7xl leading-tight mb-8">
            Balance Mind, <br /> 
            <span className="italic font-light text-[#6A5550]">Body & Business</span>
          </h1>

          <p className="text-xl text-[#6A5550] max-w-xl mb-12 leading-relaxed font-light">
            Empower your practitioners and delight your members with a 
            unified platform designed for holistic excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              href="/auth/register"
              className="bg-[#4A1F23] text-[#FBF7F4] px-10 py-4 rounded-full text-sm tracking-widest uppercase font-semibold hover:bg-[#2D1B15] transition-all duration-300 shadow-xl shadow-[#4A1F23]/20 flex items-center justify-center gap-2"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/booking"
              className="bg-white/50 backdrop-blur-md border border-[#4A1F23]/20 px-10 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-white transition-all text-[#4A1F23] flex items-center justify-center"
            >
              Book a Demo
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative h-[550px] rounded-[40px] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)]"
        >
          <Image
            src={IMAGES.hero}
            alt="Luxury wellness center interior"
            fill
            priority
            className="object-cover transition-transform duration-[2s] hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#2D1B15]/20 to-transparent" />
        </motion.div>
      </section>

      {/* ================= STATS (DARK BAR) ================= */}
      <section className="bg-[#2D1B15] py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <svg width="100%" height="100%"><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/></pattern><rect width="100%" height="100%" fill="url(#grid)" /></svg>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-2 md:grid-cols-4 gap-12">
          <Stat value="+68%" label="Member Retention" />
          <Stat value="95%" label="Attendance Rate" />
          <Stat value="3x" label="Program Revenue" />
          <Stat value="24/7" label="Automated Booking" />
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-32 bg-[#FFF9F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="mb-20">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold mb-4">
              Core Capabilities
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#2D1B15]">
              Designed for Holistic Growth
            </h2>
          </motion.div>

          <motion.div 
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            <FeatureCard
              icon={<Flower2 className="w-5 h-5" />}
              image={IMAGES.yoga}
              title="Classes & Programs"
              desc="From Vinyasa flows to HIIT bootcamps, manage recurring schedules and waitlists automatically."
            />
            <FeatureCard
              icon={<Sparkles className="w-5 h-5" />}
              image={IMAGES.meditation}
              title="Mindfulness & Retreats"
              desc="Seamlessly organize multi-day workshops, meditation series, and high-ticket wellness retreats."
            />
            <FeatureCard
              icon={<Heart className="w-5 h-5" />}
              image={IMAGES.therapy}
              title="Personalized Healing"
              desc="Room management and practitioner scheduling for massage, Reiki, and 1:1 therapy sessions."
            />
          </motion.div>
        </div>
      </section>

      {/* ================= ANALYTICS ================= */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div {...fadeInUp}>
            <div className="flex items-center gap-3 mb-6 text-[#C9A24D]">
              <TrendingUp className="w-6 h-6" />
              <p className="text-[10px] uppercase tracking-[0.35em] font-bold">Smart Analytics</p>
            </div>

            <h2 className="font-serif text-4xl mb-8 leading-tight">
              Track Engagement & <br />Member Wellness
            </h2>

            <p className="text-[#6A5550] text-lg mb-10 font-light leading-relaxed">
              Don't just manage bookings. Gain actionable insights into your community's 
              health trends, practitioner popularity, and seasonal revenue shifts.
            </p>

            <Link
              href="/auth/register"
              className="group inline-flex items-center gap-3 text-sm tracking-widest uppercase font-bold text-[#2D1B15]"
            >
              <span className="border-b-2 border-[#C9A24D] pb-1">Open Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, rotate: 2 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="relative bg-[#FBF7F4] rounded-[32px] p-12 shadow-[0_30px_60px_rgba(0,0,0,0.05)] border border-black/5"
          >
            <div className="flex justify-between items-end mb-8">
                <div>
                    <p className="text-xs text-[#6A5550] uppercase tracking-tighter mb-1">Weekly Growth</p>
                    <p className="text-2xl font-serif text-[#2D1B15]">+24.5%</p>
                </div>
                <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-1.5 h-6 bg-[#C9A24D]/20 rounded-full" />)}
                </div>
            </div>
            <svg viewBox="0 0 300 120" className="w-full h-48 drop-shadow-xl">
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#C9A24D" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#C9A24D" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                fill="none"
                stroke="#C9A24D"
                strokeWidth="4"
                strokeLinecap="round"
                d="M0,100 C40,95 60,40 100,60 C140,80 180,20 220,40 C260,60 280,10 300,30"
              />
              <path d="M0,100 C40,95 60,40 100,60 C140,80 180,20 220,40 C260,60 280,10 300,30 V120 H0 Z" fill="url(#grad)" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[#4A1F23] -z-10" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto px-6"
        >
          <p className="font-serif italic text-3xl text-[#FBF7F4]/90 mb-12 leading-relaxed">
            "Nurture wellness. Scale your impact."
          </p>

          <Link
            href="/auth/register"
            className="inline-block bg-[#C9A24D] text-[#2D1B15] px-12 py-5 rounded-full text-sm tracking-[0.3em] uppercase font-bold hover:bg-[#FBF7F4] transition-all transform hover:scale-105 active:scale-95"
          >
            Start Free 14-Day Trial
          </Link>
        </motion.div>
      </section>

    </main>
  );
}

/* ================= SUB-COMPONENTS ================= */

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <motion.div 
        whileInView={{ opacity: [0, 1], y: [20, 0] }}
        viewport={{ once: true }}
        className="group"
    >
      <p className="font-serif text-5xl text-[#C9A24D] mb-4 group-hover:scale-110 transition-transform duration-500">{value}</p>
      <p className="text-[10px] uppercase tracking-[0.25em] text-[#FBF7F4]/60 font-medium">{label}</p>
    </motion.div>
  );
}

function FeatureCard({ image, title, desc, icon }: { image: string, title: string, desc: string, icon: React.ReactNode }) {
  return (
    <motion.div 
      variants={fadeInUp}
      whileHover={{ y: -12 }}
      className="group bg-white rounded-[32px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.02)] border border-black/5 flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden">
        <Image 
          src={image} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-lg">
          {icon}
        </div>
      </div>
      <div className="p-10 flex flex-col flex-grow">
        <h3 className="font-serif text-2xl mb-4 text-[#2D1B15]">{title}</h3>
        <p className="text-[#6A5550] leading-relaxed font-light text-base mb-8 flex-grow">{desc}</p>
        <div className="h-px w-full bg-[#C9A24D]/10 mb-6" />
        <span className="text-[10px] uppercase tracking-widest font-bold text-[#C9A24D]">Explore Module</span>
      </div>
    </motion.div>
  );
}