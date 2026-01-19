import Image from "next/image";
import Link from "next/link";

/* ================= IMAGE URLS ================= */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
  injectables: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
  laser: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
  products: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1200&auto=format&fit=crop",
};

export default function MedSpaPage() {
  return (
    <main className="bg-[#FBF7F4] text-[#2D1B15]">

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] mb-6">
            Medical Aesthetic Solutions
          </p>

          <h1 className="font-serif text-4xl lg:text-5xl mb-6 leading-tight">
            Modern Med Spa <br /> Management Platform
          </h1>

          <p className="text-lg text-[#6A5550] max-w-xl mb-10">
            Designed for injectables, laser therapies, and advanced aesthetic
            practices — combining clinical precision with luxury experience.
          </p>

          <div className="flex gap-4">
            <Link
              href="/auth/register"
              className="bg-[#4A1F23] text-[#FBF7F4] px-8 py-3 rounded-full text-sm tracking-widest uppercase hover:opacity-90 transition"
            >
              Get Started
            </Link>

            <Link
              href="/booking"
              className="border border-[#4A1F23]/40 px-8 py-3 rounded-full text-sm tracking-widest uppercase hover:bg-[#4A1F23]/5 transition"
            >
              Book a Demo
            </Link>
          </div>
        </div>

        <div className="relative h-[440px] rounded-3xl overflow-hidden shadow-2xl">
          <Image src={IMAGES.hero} alt="Med Spa Interior" fill className="object-cover" priority />
        </div>
      </section>

      {/* ================= KPI STATS ================= */}
      <section className="bg-white py-14 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <Stat value="98%" label="Patient Satisfaction" />
          <Stat value="+42%" label="Revenue Growth" />
          <Stat value="24/7" label="Smart Scheduling" />
          <Stat value="100%" label="HIPAA Ready" />
        </div>
      </section>

      {/* ================= PERFORMANCE GRAPH ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] mb-4">
              Business Insights
            </p>

            <h2 className="font-serif text-3xl mb-6">
              Track Growth & Performance
            </h2>

            <p className="text-[#6A5550] mb-10 max-w-lg">
              Visualize bookings, revenue, and client retention with
              real-time dashboards designed for med spa owners.
            </p>

            <Link
              href="/auth/register"
              className="inline-block text-sm tracking-widest uppercase border-b border-[#C9A24D] pb-1 text-[#C9A24D]"
            >
              View Dashboard →
            </Link>
          </div>

          {/* GRAPH */}
          <div className="bg-white rounded-2xl p-8 shadow-md border border-black/5">
            <svg viewBox="0 0 300 160" className="w-full h-40">
              <polyline
                fill="none"
                stroke="#C9A24D"
                strokeWidth="3"
                points="0,120 40,90 80,100 120,60 160,80 200,40 240,60 280,30"
              />
            </svg>
            <p className="text-xs text-[#6A5550] mt-4 text-center">
              Monthly Revenue Growth
            </p>
          </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="bg-[#FFF9F4] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] mb-4">
            Core Capabilities
          </p>

          <h2 className="font-serif text-3xl mb-16">
            Built for Advanced Aesthetics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard image={IMAGES.injectables} title="Injectables & Consults" desc="Botox, fillers, and consultations with medical-grade workflows." />
            <FeatureCard image={IMAGES.laser} title="Laser & Device Tracking" desc="Track devices, consumables, certifications, and safety logs." />
            <FeatureCard image={IMAGES.products} title="Clinical Product Sales" desc="Prescription skincare with client purchase history." />
          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 text-center">
        <p className="font-serif italic text-xl mb-8">
          Deliver medical precision with luxury experience
        </p>

        <Link
          href="/auth/register"
          className="inline-block bg-[#C9A24D] text-[#2D1B15] px-10 py-4 rounded-full text-sm tracking-widest uppercase font-semibold hover:bg-[#B08D3E] transition"
        >
          Start Free Trial
        </Link>
      </section>

    </main>
  );
}

/* ================= COMPONENTS ================= */

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-3xl text-[#C9A24D] mb-2">{value}</p>
      <p className="text-xs uppercase tracking-widest text-[#6A5550]">{label}</p>
    </div>
  );
}

function FeatureCard({ image, title, desc }: { image: string; title: string; desc: string }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 hover:shadow-md transition">
      <div className="relative h-48">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="p-8">
        <h3 className="font-serif text-lg mb-3">{title}</h3>
        <p className="text-[#6A5550] leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
