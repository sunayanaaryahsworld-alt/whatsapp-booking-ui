"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Scissors, Users, BarChart3, ArrowRight, Star, Clock, UserCheck } from "lucide-react";
import { easeInOut } from "framer-motion";

/* ================= RELATIVE IMAGES (UPGRADED) ================= */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1600&auto=format&fit=crop", // Modern dark barbershop
  cuts: "https://images.unsplash.com/photo-1593702295094-ada74bc4a149?q=80&w=800&auto=format&fit=crop", // Barber cutting hair detail
  tools: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop", // High-end barber tools
  clients: "https://images.unsplash.com/photo-1512690132921-507963282200?q=80&w=800&auto=format&fit=crop", // Client in chair
};

/* ================= ANIMATION VARIANTS ================= */
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: easeInOut }
};

export default function BarbershopPage() {
  return (
    <main className="bg-[#FBF7F4] text-[#2D1B15] selection:bg-[#C9A24D]/20">
      
      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-8">
            <span className="w-10 h-[1px] bg-[#C9A24D]"></span>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#C9A24D] font-bold">
              The Gold Standard of Management
            </p>
          </div>

          <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] mb-8">
            Built for Modern <br /> 
            <span className="italic font-light text-[#6A5550]">Master Barbers</span>
          </h1>

          <p className="text-xl text-[#6A5550] max-w-xl mb-12 font-light leading-relaxed">
            Sync your chairs, barbers, and bookings in real-time. A unified platform 
            engineered for high-volume, premium barbershops.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              href="/auth/register"
              className="bg-[#2D1B15] text-[#FBF7F4] px-10 py-5 rounded-full text-sm tracking-widest uppercase font-bold hover:bg-[#4A1F23] transition-all flex items-center justify-center gap-3 group"
            >
              Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/booking"
              className="bg-white border border-[#2D1B15]/10 px-10 py-5 rounded-full text-sm tracking-widest uppercase font-bold hover:bg-[#2D1B15] hover:text-white transition-all text-center"
            >
              Book a Demo
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative h-[600px] rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)]"
        >
          <Image src={IMAGES.hero} alt="Premium barbershop" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B15]/40 to-transparent" />
        </motion.div>
      </section>

      {/* ================= STATS BAR ================= */}
      <section className="bg-[#2D1B15] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-12">
          <Stat icon={<UserCheck className="w-5 h-5 mb-3 mx-auto" />} value="+60%" label="Repeat Clients" />
          <Stat icon={<Clock className="w-5 h-5 mb-3 mx-auto" />} value="15min" label="Avg. Wait Time" />
          <Stat icon={<Scissors className="w-5 h-5 mb-3 mx-auto" />} value="5x" label="Chair Turns" />
          <Stat icon={<Users className="w-5 h-5 mb-3 mx-auto" />} value="100%" label="Walk-In Efficiency" />
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-32 bg-[#FFF9F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold mb-4">Core Operating System</p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#2D1B15]">Everything Your Barbers Need</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard
              image={IMAGES.cuts}
              title="Hybrid Booking"
              desc="Seamlessly merge scheduled appointments with walk-in waitlists on one screen."
            />
            <FeatureCard
              image={IMAGES.tools}
              title="Barber Analytics"
              desc="Deep-dive into individual barber performance, commissions, and tip tracking."
            />
            <FeatureCard
              image={IMAGES.clients}
              title="Digital Profile"
              desc="Store high-res cut photos, formula notes, and client preferences for perfect consistency."
            />
          </div>
        </div>
      </section>

      {/* ================= PERFORMANCE / ANALYTICS ================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <BarChart3 className="text-[#C9A24D] w-8 h-8 mb-6" />
            <h2 className="font-serif text-4xl lg:text-5xl mb-8 leading-tight">Track Daily Revenue <br />& Chair Flow</h2>
            <p className="text-[#6A5550] text-lg mb-12 font-light leading-relaxed">
              Understand your busiest hours and most profitable services. Our real-time 
              dashboard shows you exactly which chairs are producing the most value.
            </p>

            <Link
              href="/auth/register"
              className="inline-flex items-center gap-3 text-sm tracking-widest uppercase font-bold border-b-2 border-[#C9A24D] pb-2 text-[#2D1B15] group"
            >
              Access Business Intelligence 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#2D1B15] rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden"
          >
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-6">
              <span className="text-white font-bold text-sm tracking-widest">LIVE SHOP FLOW</span>
              <span className="flex items-center gap-2 text-[#C9A24D] text-[10px] font-bold">
                <span className="w-2 h-2 bg-[#C9A24D] rounded-full animate-pulse"></span> UPDATED NOW
              </span>
            </div>
            
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between items-center text-white/80 text-sm">
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">{i}</span>
                    Chair #{i} (Active)
                  </span>
                  <span className="font-mono text-[#C9A24D]">$45.00</span>
                </div>
              ))}
            </div>

            <div className="mt-10 h-32 w-full flex items-end gap-2">
              {[40, 70, 45, 90, 65, 80, 50, 95].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ delay: i * 0.1, duration: 1 }}
                  className="flex-1 bg-gradient-to-t from-[#C9A24D] to-[#E3C6AD] rounded-t-sm"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= TESTIMONIAL / TRUST ================= */}
      <section className="py-32 bg-white text-center border-y border-black/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-[#C9A24D] text-2xl mb-8 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} className="fill-[#C9A24D] w-5 h-5" />)}
          </div>
          <h3 className="font-serif text-3xl lg:text-4xl mb-8">
            "The only platform that understands the speed of a high-end barbershop."
          </h3>
          <p className="text-[#6A5550] uppercase tracking-widest text-xs font-bold">— Director, The Grooming Lounge</p>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-32 text-center bg-[#FBF7F4]">
        <motion.div {...fadeInUp}>
          <p className="font-serif italic text-3xl text-[#2D1B15] mb-12">
            Faster cuts. Better service. Stronger business.
          </p>

          <Link
            href="/auth/register"
            className="inline-block bg-[#C9A24D] text-[#2D1B15] px-16 py-6 rounded-full text-sm tracking-[0.3em] uppercase font-black hover:bg-[#2D1B15] hover:text-[#FBF7F4] transition-all transform hover:scale-105 shadow-2xl"
          >
            Start Your Free Trial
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
      whileInView={{ opacity: [0, 1], y: [20, 0] }}
      viewport={{ once: true }}
      className="text-white"
    >
      <div className="text-[#C9A24D] opacity-80">{icon}</div>
      <p className="font-serif text-4xl text-[#C9A24D] mb-2">{value}</p>
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#E3C6AD] opacity-60 font-bold">{label}</p>
    </motion.div>
  );
}

function FeatureCard({ image, title, desc }: { image: string; title: string; desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -15 }}
      className="bg-white rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-black/5 group"
    >
      <div className="relative h-64 overflow-hidden">
        <Image 
          src={image} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
      </div>
      <div className="p-10">
        <h3 className="font-serif text-2xl mb-4 text-[#2D1B15]">{title}</h3>
        <p className="text-[#6A5550] leading-relaxed font-light mb-6">{desc}</p>
        <div className="w-10 h-1 bg-[#C9A24D]/30 group-hover:w-full transition-all duration-500"></div>
      </div>
    </motion.div>
  );
}