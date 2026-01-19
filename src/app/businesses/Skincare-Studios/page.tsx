import Image from "next/image";
import Link from "next/link";

/* ================= IMAGE URLS ================= */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1600&auto=format&fit=crop",
  treatment: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
  analysis: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop",
  products: "https://images.unsplash.com/photo-1601612628452-9e99ced43524?q=80&w=1200&auto=format&fit=crop",
};

export default function SkincareStudioPage() {
  return (
    <main className="bg-[#FBF7F4] text-[#2D1B15]">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24D] mb-6">
            Global Solutions
          </p>

          <h1 className="font-serif text-4xl lg:text-5xl mb-6">
            Skincare Studios
          </h1>

          <p className="text-lg text-[#6A5550] max-w-xl mb-10">
            Transform your skincare practice with elegant tools designed
            exclusively for modern aestheticians and luxury studios.
          </p>

          <div className="flex gap-4">
            <Link
              href="/auth/register"
              className="bg-[#4A1F23] text-[#FBF7F4] px-8 py-3 rounded-full text-sm tracking-widest uppercase"
            >
              Get Started
            </Link>

            <Link
              href="/booking"
              className="border border-[#4A1F23]/40 px-8 py-3 rounded-full text-sm tracking-widest uppercase"
            >
              Book a Demo
            </Link>
          </div>
        </div>

        {/* HERO IMAGE */}
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl">
          <Image src={IMAGES.hero} alt="Skincare studio" fill className="object-cover" priority />
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#FFF9F4] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          <h2 className="font-serif text-3xl mb-16">
            Built for Your Business
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            <Feature
              index="01"
              image={IMAGES.treatment}
              title="Treatment Booking"
              desc="Facials, peels, and consultations scheduled seamlessly online."
            />

            <Feature
              index="02"
              image={IMAGES.analysis}
              title="Skin Analysis Tracking"
              desc="Document skin journeys with photos, notes, and progress tracking."
            />

            <Feature
              index="03"
              image={IMAGES.products}
              title="Product Recommendations"
              desc="Suggest homecare products and track client purchase history."
            />

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <p className="font-serif italic text-xl mb-8">
          Ready to elevate your studio?
        </p>

        <Link
          href="/auth/register"
          className="bg-[#C9A24D] text-[#2D1B15] px-10 py-4 rounded-full text-sm tracking-widest uppercase font-semibold"
        >
          Start Free Trial
        </Link>
      </section>

    </main>
  );
}

/* ================= FEATURE CARD ================= */

function Feature({
  index,
  image,
  title,
  desc,
}: {
  index: string;
  image: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm">

      <div className="relative h-48">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>

      <div className="p-8 relative">
        <span className="absolute top-6 right-6 text-6xl font-serif text-[#2D1B15]/5">
          {index}
        </span>

        <h3 className="font-serif text-lg mb-3">{title}</h3>
        <p className="text-[#6A5550]">{desc}</p>
      </div>
    </div>
  );
}
