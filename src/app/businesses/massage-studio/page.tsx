"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, Users2, DoorOpen, ArrowRight, BarChart3, Star } from "lucide-react";

/* ================= PROFESSIONAL IMAGES ================= */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2000&auto=format&fit=crop", // Luxury spa treatment room
  therapy: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop", // Professional massage session
  room: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop", // Zen spa environment
  therapist: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=800&auto=format&fit=crop", // Professional therapist at work
};

/* ================= ANIMATION VARIANTS ================= */
const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

export default function MassageStudioPage() {
  return (
    <main className="bg-[#FBF7F4] text-[#2D1B15] selection:bg-[#4A1F23]/10">
      
      {/* ================= HERO ================= */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Star className="w-4 h-4 text-[#C9A24D] fill-[#C9A24D]" />
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#C9A24D] font-bold">
              Premium Studio Software
            </p>
          </div>

          <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] mb-8">
            Relaxation Meets <br /> 
            <span className="italic font-light text-[#6A5550]">Precision Care</span>
          </h1>

          <p className="text-xl text-[#6A5550] max-w-xl mb-12 font-light leading-relaxed">
            The sophisticated operating system for massage studios. Effortlessly 
            synchronize therapists, suites, and wellness plans in one intuitive space.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/auth/register"
              className="bg-[#2D1B15] text-[#FBF7F4] px-10 py-4 rounded-full text-sm tracking-widest uppercase font-semibold hover:bg-[#4A1F23] transition-all duration-300 shadow-xl shadow-black/10 flex items-center gap-3 group"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/booking"
              className="bg-white/40 backdrop-blur-md border border-[#2D1B15]/10 px-10 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-white transition-all shadow-sm"
            >
              View Demo
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative h-[600px] rounded-[48px] overflow-hidden shadow-2xl"
        >
          <Image
            src={IMAGES.hero}
            alt="Luxury massage studio"
            fill
            className="object-cover transition-transform duration-[3s] hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B15]/30 to-transparent" />
        </motion.div>
      </section>

      {/* ================= STATS (DARK BAR) ================= */}
      <section className="bg-[#2D1B15] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
          <Stat value="72%" label="Client Retention" />
          <Stat value="98%" label="On-Time Starts" />
          <Stat value="2.5x" label="Staff Productivity" />
          <Stat value="Zero" label="Booking Conflicts" />
        </div>
        {/* Subtle decorative circle */}
        <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-[#C9A24D] opacity-5 blur-3xl" />
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-32 bg-[#FFF9F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeIn} className="max-w-2xl mb-20">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold mb-4">
              Studio Capabilities
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl">
              Designed for Wellness Professionals
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard
              icon={<CalendarCheck className="w-6 h-6" />}
              image={IMAGES.therapy}
              title="Intelligent Scheduling"
              desc="Optimized booking for deep tissue, sports, and reflexology. Automatically manage therapist turnaround times."
            />
            <FeatureCard
              icon={<Users2 className="w-6 h-6" />}
              image={IMAGES.therapist}
              title="Therapist Portals"
              desc="Allow your team to manage their certifications, schedules, and commission tracking with personal dashboards."
            />
            <FeatureCard
              icon={<DoorOpen className="w-6 h-6" />}
              image={IMAGES.room}
              title="Suite Optimization"
              desc="Assign rooms based on equipment needs (heated tables, aromatherapy diffusers) to maximize studio flow."
            />
          </div>
        </div>
      </section>

      {/* ================= ANALYTICS ================= */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="text-[#C9A24D] w-5 h-5" />
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold">Insights</p>
            </div>
            
            <h2 className="font-serif text-4xl mb-8 leading-tight">
              Understand Your <br />
              <span className="italic">Studio Performance</span>
            </h2>

            <p className="text-[#6A5550] text-lg mb-10 leading-relaxed font-light">
              Visualize peak hours, popular therapy types, and therapist utilization rates. 
              Our analytics help you make data-driven decisions to grow your practice.
            </p>

            <Link
              href="/auth/register"
              className="inline-flex items-center gap-4 text-sm tracking-[0.2em] uppercase font-bold border-b-2 border-[#C9A24D] pb-2 text-[#2D1B15] group"
            >
              Explore Dashboard
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="bg-white rounded-[40px] p-12 shadow-[0_40px_80px_rgba(0,0,0,0.04)] border border-black/5 relative"
          >
            <div className="flex justify-between items-center mb-10">
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#2D1B15]">Monthly Revenue</h4>
              <span className="text-[10px] px-3 py-1 bg-green-100 text-green-700 rounded-full font-bold">+14% Growth</span>
            </div>
            
            <svg viewBox="0 0 300 120" className="w-full h-48">
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C9A24D" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#C9A24D" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path 
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                d="M0,100 C50,90 80,40 120,60 S200,10 300,30" 
                fill="none" 
                stroke="#C9A24D" 
                strokeWidth="4" 
                strokeLinecap="round"
              />
              <path d="M0,100 C50,90 80,40 120,60 S200,10 300,30 V120 H0 Z" fill="url(#areaGrad)" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-32 text-center bg-[#2D1B15] relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl lg:text-5xl text-[#FBF7F4] mb-12"
          >
            Calm your clients. <br />
            <span className="text-[#C9A24D]">Empower your business.</span>
          </motion.h2>

          <Link
            href="/auth/register"
            className="inline-block bg-[#C9A24D] text-[#2D1B15] px-14 py-5 rounded-full text-sm tracking-[0.3em] uppercase font-bold hover:bg-[#FBF7F4] transition-all transform hover:scale-105 shadow-2xl"
          >
            Start Free Trial
          </Link>
        </div>
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
      </section>

    </main>
  );
}

/* ================= COMPONENTS ================= */

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="text-center group"
    >
      <p className="font-serif text-5xl text-[#C9A24D] mb-3 transition-transform group-hover:scale-110 duration-500">{value}</p>
      <p className="text-[10px] uppercase tracking-[0.3em] text-[#E3C6AD] font-medium opacity-80">{label}</p>
    </motion.div>
  );
}

function FeatureCard({ image, title, desc, icon }: { image: string; title: string; desc: string; icon: React.ReactNode }) {
  return (
    <motion.div 
      whileHover={{ y: -15 }}
      className="bg-white rounded-[40px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.03)] border border-black/5 h-full group"
    >
      <div className="relative h-64 overflow-hidden">
        <Image 
          src={image} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl text-[#C9A24D]">
          {icon}
        </div>
      </div>
      <div className="p-10">
        <h3 className="font-serif text-2xl mb-4 text-[#2D1B15]">{title}</h3>
        <p className="text-[#6A5550] leading-relaxed font-light mb-8 text-base">{desc}</p>
        <div className="h-px w-full bg-[#C9A24D]/10 mb-6" />
        <span className="text-[10px] uppercase tracking-widest font-bold text-[#C9A24D]">Learn more</span>
      </div>
    </motion.div>
  );
}