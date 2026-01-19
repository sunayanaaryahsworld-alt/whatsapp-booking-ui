"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Scissors, PenTool, Layout, ArrowRight, CheckCircle2 } from "lucide-react";

/* ================= IMAGE ASSETS ================= */
// Using high-quality Unsplash placeholders that match the vibe
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=2000",
  tattoo: "https://images.unsplash.com/photo-1590204553774-482a8848cf9b?auto=format&fit=crop&q=80&w=800",
  piercing: "https://images.unsplash.com/photo-1512690132921-507963282200?auto=format&fit=crop&q=80&w=800",
  studio: "https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?auto=format&fit=crop&q=80&w=800",
};

/* ================= ANIMATION VARIANTS ================= */
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

export default function TattooPiercingPage() {
  return (
    <main className="bg-[#FBF7F4] text-[#2D1B15] overflow-hidden">
      
      {/* Decorative Background Element */}
      <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-[#C9A24D]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* ================= HERO SECTION ================= */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.p variants={fadeIn} className="text-[11px] uppercase tracking-[0.4em] text-[#C9A24D] font-bold mb-6">
            Digital Canvas for Artists
          </motion.p>

          <motion.h1 variants={fadeIn} className="font-serif text-5xl lg:text-7xl leading-[1.1] mb-8">
            Where Art Meets <span className="italic text-[#4A1F23]">Precision</span>
          </motion.h1>

          <motion.p variants={fadeIn} className="text-xl text-[#6A5550] max-w-xl mb-12 leading-relaxed">
            The all-in-one management suite built for elite tattoo and piercing studios. 
            Focus on the needle; we’ll handle the schedule.
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-wrap gap-5">
            <Link
              href="/auth/register"
              className="group bg-[#2D1B15] text-[#FBF7F4] px-10 py-4 rounded-full text-sm tracking-widest uppercase flex items-center gap-3 hover:bg-[#4A1F23] transition-all duration-300"
            >
              Start Your Studio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/booking"
              className="bg-white/50 backdrop-blur-sm border border-[#2D1B15]/10 px-10 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-white transition-all shadow-sm"
            >
              Watch Demo
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative h-[600px] rounded-[40px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)]"
        >
          <Image
            src={IMAGES.hero}
            alt="Professional tattoo studio"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B15]/40 to-transparent" />
        </motion.div>
      </section>

      {/* ================= STATS BAR ================= */}
      <section className="bg-[#2D1B15] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-12">
          <Stat value="85%" label="Client Retention" />
          <Stat value="100%" label="Artist Creative Control" />
          <Stat value="24/7" label="Online Booking" />
          <Stat value="No" label="Double Bookings" />
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-32 bg-white/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="font-serif text-4xl mb-6 text-[#2D1B15]">Engineered for Modern Studios</h2>
            <p className="text-[#6A5550]">Say goodbye to paper waivers and messy calendars. Welcome to the future of body art management.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<PenTool className="w-6 h-6 text-[#C9A24D]" />}
              image={IMAGES.tattoo}
              title="Session Control"
              desc="Manage multi-day sessions, deposit tracking, and high-res stencil uploads."
            />
            <FeatureCard
              icon={<Scissors className="w-6 h-6 text-[#C9A24D]" />}
              image={IMAGES.piercing}
              title="Piercing Flow"
              desc="Automated digital consent forms and aftercare instructions via SMS."
            />
            <FeatureCard
              icon={<Layout className="w-6 h-6 text-[#C9A24D]" />}
              image={IMAGES.studio}
              title="Artist Portfolios"
              desc="Integrated galleries that sync directly with your booking engine."
            />
          </div>
        </div>
      </section>

      {/* ================= ANALYTICS ================= */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold mb-4">Intelligence</p>
            <h2 className="font-serif text-4xl mb-8 leading-snug">Visualise Your Growth</h2>
            
            <ul className="space-y-6 mb-12">
              <li className="flex gap-4 items-start text-[#6A5550]">
                <CheckCircle2 className="w-6 h-6 text-[#C9A24D] shrink-0" />
                <span>Track revenue per artist and booth occupancy rates.</span>
              </li>
              <li className="flex gap-4 items-start text-[#6A5550]">
                <CheckCircle2 className="w-6 h-6 text-[#C9A24D] shrink-0" />
                <span>Automated tax reporting and commission calculations.</span>
              </li>
              <li className="flex gap-4 items-start text-[#6A5550]">
                <CheckCircle2 className="w-6 h-6 text-[#C9A24D] shrink-0" />
                <span>Heatmaps of your most popular appointment slots.</span>
              </li>
            </ul>

            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 text-sm tracking-widest uppercase font-bold text-[#C9A24D] group"
            >
              Explore Analytics <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[32px] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-black/5 relative"
          >
            <div className="absolute top-6 left-10 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <svg viewBox="0 0 300 160" className="w-full h-64 mt-10">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#C9A24D" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#C9A24D" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,130 Q40,120 80,105 T160,70 T240,50 T300,20" fill="none" stroke="#C9A24D" strokeWidth="4" />
              <path d="M0,130 Q40,120 80,105 T160,70 T240,50 T300,20 V160 H0 Z" fill="url(#gradient)" />
            </svg>
            <div className="flex justify-between mt-6 text-[10px] uppercase tracking-widest text-[#6A5550] font-bold">
                <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Dec</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-[#4A1F23]/5 -z-10" />
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center px-6"
        >
          <h2 className="font-serif text-5xl mb-10 leading-tight">Elevate Your Artistry Today.</h2>
          <Link
            href="/auth/register"
            className="inline-block bg-[#C9A24D] text-[#FBF7F4] px-12 py-5 rounded-full text-sm tracking-[0.2em] uppercase font-bold hover:bg-[#2D1B15] hover:scale-105 transition-all shadow-xl shadow-[#C9A24D]/20"
          >
            Start Free 14-Day Trial
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

/* ================= REUSABLE COMPONENTS ================= */

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <motion.div 
      whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
      className="text-center"
    >
      <p className="font-serif text-5xl text-[#C9A24D] mb-3">{value}</p>
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#E3C6AD] opacity-80">{label}</p>
    </motion.div>
  );
}

function FeatureCard({ image, title, desc, icon }: { image: string; title: string; desc: string; icon: React.ReactNode }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-black/5 flex flex-col h-full"
    >
      <div className="relative h-56 group overflow-hidden">
        <Image 
            src={image} 
            alt={title} 
            fill 
            className="object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-2xl">
            {icon}
        </div>
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="font-serif text-2xl mb-4 text-[#2D1B15]">{title}</h3>
        <p className="text-[#6A5550] leading-relaxed mb-6 text-sm flex-grow">{desc}</p>
        <div className="pt-6 border-t border-black/5">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#C9A24D]">Learn More</span>
        </div>
      </div>
    </motion.div>
  );
}