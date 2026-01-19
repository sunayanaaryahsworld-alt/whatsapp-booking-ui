"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Scissors, 
  Users, 
  CreditCard, 
  Star, 
  ArrowUpRight, 
  Sparkles,
  CalendarCheck,
  Check
} from "lucide-react";

/* ================= ANIMATION VARIANTS ================= */
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

export default function HairSalonPage() {
  return (
    <main className="bg-[#FBF4EE] text-[#2D1B15] selection:bg-[#4A1F23]/10">

      {/* ================= HERO ================= */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="w-4 h-4 text-[#C9A24D]" />
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#7B6A63] font-bold">
              Luxury Salon Management
            </p>
          </div>

          <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] mb-8">
            The Art of <br /> 
            <span className="italic font-light text-[#4A1F23]">Elite Styling</span>
          </h1>

          <p className="text-xl text-[#6A5550] max-w-xl mb-12 font-light leading-relaxed">
            From appointment flow to stylist performance, elevate every touchpoint 
            of your salon with a platform designed for the modern visionary.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              href="/booking"
              className="bg-[#4A1F23] text-[#FBF4EE] px-10 py-5 rounded-full text-sm tracking-[0.2em] uppercase font-bold hover:bg-[#2D1B15] transition-all shadow-xl shadow-[#4A1F23]/20 flex items-center justify-center gap-3 group"
            >
              Book a Demo <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </Link>

            <Link
              href="/businesses"
              className="border border-[#4A1F23]/20 bg-white/40 backdrop-blur-md px-10 py-5 rounded-full text-sm tracking-[0.2em] uppercase font-bold hover:bg-white transition-all text-center"
            >
              Explore Solutions
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative h-[650px] rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)]"
        >
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop"
            alt="Luxury hair salon interior"
            fill
            className="object-cover transition-transform duration-[4s] hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#4A1F23]/20 to-transparent" />
        </motion.div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <motion.div {...fadeInUp} className="max-w-2xl mb-24">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold mb-4">Core Ecosystem</p>
          <h2 className="font-serif text-4xl lg:text-5xl">Designed for premium hair salons</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <Feature
            image="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"
            icon={<CalendarCheck className="w-5 h-5" />}
            title="Smart Scheduling"
            desc="Intuitive booking flow that prevents overlaps and manages complex color processing times."
          />

          <Feature
            image="https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?q=80&w=1200&auto=format&fit=crop"
            icon={<Users className="w-5 h-5" />}
            title="Artist & Chair Management"
            desc="Track chair utilization, individual stylist KPIs, and commission structures in real time."
          />

          <Feature
            image="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1200&auto=format&fit=crop"
            icon={<CreditCard className="w-5 h-5" />}
            title="Seamless Checkouts"
            desc="Accept contactless payments and digital tips with automated inventory deduction."
          />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-[#4A1F23] text-[#FBF4EE] py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="font-serif text-4xl lg:text-5xl mb-4 leading-tight">
              Upgrade your salon <br /> 
              <span className="italic text-[#C9A24D]">experience today</span>
            </h2>
          </motion.div>

          <Link
            href="/auth/register"
            className="bg-[#C9A24D] text-[#2D1B15] px-16 py-6 rounded-full text-sm tracking-[0.3em] uppercase font-black hover:bg-white hover:scale-105 transition-all shadow-2xl"
          >
            Get Started
          </Link>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-[0.03] rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
      </section>

      {/* ================= TRUST ================= */}
      <section className="py-32 bg-white relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeInUp}>
            <div className="flex justify-center gap-1 mb-10">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C9A24D] text-[#C9A24D]" />
              ))}
            </div>
            
            <h3 className="font-serif text-4xl mb-10 italic leading-relaxed">
              "This platform transformed our colorist's workflow. We've seen a 30% increase 
              in re-bookings in just three months."
            </h3>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-4 grayscale">
                <Image 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200" 
                  width={64} height={64} alt="Owner" 
                />
              </div>
              <p className="text-sm tracking-[0.2em] font-bold uppercase text-[#2D1B15]">Elena Moretti</p>
              <p className="text-xs tracking-widest text-[#7A635B] uppercase mt-1">Founding Stylist, Studio Chic</p>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}

/* ---------------- FEATURE CARD ---------------- */

function Feature({
  image,
  title,
  desc,
  icon
}: {
  image: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.div 
      whileHover={{ y: -15 }}
      className="bg-white rounded-[2.5rem] overflow-hidden border border-black/5 shadow-[0_20px_40px_rgba(0,0,0,0.02)] group transition-all duration-500"
    >
      <div className="relative h-72 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-[#4A1F23]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl text-[#4A1F23]">
          {icon}
        </div>
      </div>

      <div className="p-10">
        <h3 className="font-serif text-2xl mb-4 group-hover:text-[#4A1F23] transition-colors">
          {title}
        </h3>

        <p className="text-[#6A5550] leading-relaxed font-light mb-6">
          {desc}
        </p>
        
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-[#C9A24D]">
          <Check className="w-3 h-3" /> Professional Suite
        </div>
      </div>
    </motion.div>
  );
}