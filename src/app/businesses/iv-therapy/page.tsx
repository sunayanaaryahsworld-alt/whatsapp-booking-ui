"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, easeOut } from "framer-motion";
import { 
  ShieldCheck, 
  Stethoscope, 
  CreditCard, 
  ArrowUpRight, 
  Activity, 
  PlusCircle, 
  Clock 
} from "lucide-react";
import AnimatedLineChart from "../AnimatedLineChart";

/* ================= CLINICAL IMAGES ================= */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2000&auto=format&fit=crop", // Modern medical IV lounge
  clinical: "https://images.unsplash.com/photo-1579152276506-2d50148bc85f?q=80&w=800&auto=format&fit=crop", // IV Drip detail
  consult: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=800&auto=format&fit=crop", // Practitioner with client
};

/* ================= ANIMATION VARIANTS ================= */
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: easeOut }
};

export default function IVTherapyPage() {
  return (
    <main className="bg-[#FBF4EC] text-[#2D1B15] selection:bg-[#C9A24D]/20">

      {/* ================= HERO ================= */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-12 py-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#C9A24D]/10 rounded-lg">
              <PlusCircle className="w-4 h-4 text-[#C9A24D]" />
            </div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A24D] font-bold">
              Medical Grade Wellness
            </p>
          </div>

          <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] mb-8">
            Precision Care for <br /> 
            <span className="italic font-light text-[#7A635B]">Modern Clinics</span>
          </h1>

          <p className="text-xl text-[#7A635B] max-w-xl mb-12 font-light leading-relaxed">
            Deliver safe, effective, and personalized IV therapy. Streamline clinical 
            oversight and inventory while providing a seamless patient experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <Link
              href="/booking"
              className="bg-[#4A2A1F] text-white px-10 py-5 rounded-full text-sm tracking-widest uppercase font-bold hover:bg-[#2D1B15] transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#4A2A1F]/20"
            >
              Start Registration <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/consultation"
              className="bg-white/50 backdrop-blur-sm border border-[#4A2A1F]/10 px-10 py-5 rounded-full text-sm tracking-widest uppercase font-bold hover:bg-white transition-all text-center shadow-sm"
            >
              Clinical Demo
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative h-[550px] rounded-[40px] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)]"
        >
          <Image
            src={IMAGES.hero}
            alt="Luxury IV therapy suite"
            fill
            priority
            className="object-cover transition-transform duration-[4s] hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#4A2A1F]/20 to-transparent" />
        </motion.div>
      </section>

      {/* ================= CLINICAL STATS ================= */}
      <section className="bg-white py-20 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <Stat value="100%" label="HIPAA Compliant" icon={<ShieldCheck className="w-5 h-5 mb-2 text-[#C9A24D]" />} />
          <Stat value="< 5min" label="Check-in Time" icon={<Clock className="w-5 h-5 mb-2 text-[#C9A24D]" />} />
          <Stat value="Zero" label="Dosing Errors" icon={<Activity className="w-5 h-5 mb-2 text-[#C9A24D]" />} />
          <Stat value="45%" label="Revenue Growth" icon={<ArrowUpRight className="w-5 h-5 mb-2 text-[#C9A24D]" />} />
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div {...fadeInUp} className="max-w-2xl mb-20">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] font-bold mb-4">Clinic Capabilities</p>
            <h2 className="font-serif text-4xl lg:text-5xl">Designed for premium IV therapy</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Feature
              icon={<Stethoscope className="w-6 h-6" />}
              title="Clinical Protocols"
              desc="Standardized medical formulations with dynamic dosing calculators for personalized patient care."
            />
            <Feature
              icon={<Activity className="w-6 h-6" />}
              title="Inventory Tracking"
              desc="Real-time alerts for vitamins, minerals, and saline bags to ensure you're never understocked."
            />
            <Feature
              icon={<CreditCard className="w-6 h-6" />}
              iconColor="text-blue-500"
              title="Automated Memberships"
              desc="Seamlessly manage recurring hydration plans, drip bundles, and digital tipping for nurses."
            />
          </div>
        </div>
      </section>

      {/* ================= INSIGHTS + GRAPH ================= */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-20 items-center">

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-[#C9A24D] w-6 h-6" />
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#C9A24D]">Business Intelligence</p>
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl mb-8 leading-tight">
              Understand Clinical <br /> Demand Patterns
            </h2>

            <p className="text-[#7A635B] text-lg max-w-xl mb-12 font-light leading-relaxed">
              Optimize staffing and clinic utilization. Our predictive analytics help you 
              forecast peak appointment times and manage medical inventory with surgical precision.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {['Forecast peak days', 'IV Inventory alerts', 'Staffing optimization', 'Client return rates'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-[#2D1B15] font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C9A24D]" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="lg:col-span-1 bg-[#FBF4EC] p-8 rounded-[32px] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.05)] border border-black/5"
          >
            <AnimatedLineChart title="Weekly Patient Flow" />
          </motion.div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-32 bg-[#4A2A1F] text-[#FBF4EC] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl lg:text-6xl mb-12 leading-tight"
          >
            Upgrade your IV therapy <br /> <span className="text-[#C9A24D] italic">experience today</span>
          </motion.h2>

          <Link
            href="/auth/register"
            className="inline-block bg-[#C9A24D] text-[#2D1B15] px-16 py-6 rounded-full text-sm tracking-[0.3em] uppercase font-black hover:bg-white hover:scale-105 transition-all shadow-2xl"
          >
            Get Started Free
          </Link>
        </div>
        {/* Subtle background graphic */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A24D] rounded-full opacity-5 blur-[120px] -translate-y-1/2 translate-x-1/2" />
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
      viewport={{ once: true }}
      className="flex flex-col items-center group"
    >
      <div className="mb-2 group-hover:scale-110 transition-transform duration-500">{icon}</div>
      <p className="font-serif text-4xl text-[#2D1B15] mb-2">{value}</p>
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A635B] font-bold">{label}</p>
    </motion.div>
  );
}

function Feature({ title, desc, icon, iconColor }: { title: string; desc: string; icon: React.ReactNode; iconColor?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white rounded-[32px] p-10 shadow-[0_15px_30px_rgba(0,0,0,0.02)] border border-black/5 hover:border-[#C9A24D]/20 transition-all group"
    >
      <div className={`w-12 h-12 bg-[#FBF4EC] rounded-2xl flex items-center justify-center mb-8 ${iconColor ?? 'text-[#C9A24D]'} group-hover:bg-[#C9A24D] group-hover:text-white transition-colors duration-500`}>
        {icon}
      </div>
      <h3 className="font-serif text-2xl mb-4 text-[#2D1B15]">{title}</h3>
      <p className="text-[#7A635B] leading-relaxed font-light">{desc}</p>
    </motion.div>
  );
}