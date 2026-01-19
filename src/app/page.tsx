export default function Home() {
  return (
    <div className="min-h-screen bg-linen pt-28 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h1 className="text-5xl md:text-6xl font-serif text-cocoa font-bold leading-tight">
              CUT <span className="text-gold">POINT</span>
            </h1>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <button className="bg-cocoa text-linen px-8 py-3 rounded-xl hover:bg-goldDark transition-colors shadow-soft w-full sm:w-auto">
              Book Appointment
            </button>
          </div>

          <div className="lg:col-span-7">
            <p className="text-taupe text-lg md:text-xl max-w-2xl">
              Premium Hair Care & Spa Treatments
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
