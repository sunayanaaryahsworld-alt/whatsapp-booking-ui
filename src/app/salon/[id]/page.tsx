/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Star } from 'lucide-react';
import { getSalonById } from '@/lib/dummy-data';
import BookingModal, { type BookingService } from '@/components/booking/BookingFlowModal';

const LOCATION_STORAGE_KEY = 'cutpoint_location';

function isSalonAvailableInLocation(selectedLocation: string, salonLocationText: string): boolean {
  const loc = selectedLocation.trim().toLowerCase();
  const haystack = salonLocationText.trim().toLowerCase();
  if (!loc) return false;
  if (!haystack) return false;
  return haystack.includes(loc);
}

function formatExpires(ts: number): string {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '—';
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
  const day = d.getUTCDate();
  const month = monthNames[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

export default function SalonDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const salonId = typeof params?.id === 'string' ? params.id : Array.isArray(params?.id) ? params.id[0] : '';

  // Backend handoff point: replace with real salon fetch by id.
  const salon = useMemo(() => getSalonById(salonId), [salonId]);

  const [selectedLocation, setSelectedLocation] = useState<string>(() => {
    if (typeof window === 'undefined') return 'Mumbai';
    const stored = localStorage.getItem(LOCATION_STORAGE_KEY);
    return stored && stored.trim() ? stored : 'Mumbai';
  });

  const activeServices = useMemo(() => {
    return salon ? Object.values(salon.services).filter((s) => s.isActive) : [];
  }, [salon]);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  const salonLocationText = `${salon?.branch ?? ''} ${salon?.address ?? ''}`.trim();
  const isLocationValid = isSalonAvailableInLocation(selectedLocation, salonLocationText);

  useEffect(() => {
    const normalizeLocation = (raw: string | null) => (raw && raw.trim() ? raw : 'Mumbai');

    const applyLocation = (nextLocation: string) => {
      setSelectedLocation(nextLocation);
      if (!isSalonAvailableInLocation(nextLocation, salonLocationText)) {
        setSelectedServiceIds([]);
      }
    };

    const syncFromStorage = () => {
      applyLocation(normalizeLocation(localStorage.getItem(LOCATION_STORAGE_KEY)));
    };

    const onLocationChange = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === 'string' && detail.trim()) {
        applyLocation(detail);
        return;
      }
      syncFromStorage();
    };

    window.addEventListener('storage', syncFromStorage);
    window.addEventListener('cutpoint_location_change', onLocationChange as EventListener);

    return () => {
      window.removeEventListener('storage', syncFromStorage);
      window.removeEventListener('cutpoint_location_change', onLocationChange as EventListener);
    };
  }, [salonLocationText]);

  const selectedCount = selectedServiceIds.length;
  const totalPrice = useMemo(() => {
    return selectedServiceIds.reduce((sum, id) => {
      const svc = activeServices.find((s) => s.serviceId === id);
      return sum + (svc ? Number.parseInt(svc.price, 10) || 0 : 0);
    }, 0);
  }, [activeServices, selectedServiceIds]);

  const [isBookingStarted, setIsBookingStarted] = useState(false);

  const toggleService = (serviceId: string) => {
    if (!isLocationValid) return;
    setIsBookingStarted(false); // Reset booking flow if services change
    setSelectedServiceIds((prev) => {
      const exists = prev.includes(serviceId);
      if (exists) return prev.filter((id) => id !== serviceId);
      const service = activeServices.find((s) => s.serviceId === serviceId);
      if (!service) return prev;
      return [...prev, serviceId];
    });
  };

  const canProceed = isLocationValid && selectedCount > 0;

  const handleProceed = () => {
    setIsBookingStarted(true);
  };

  const selectedServices = useMemo<BookingService[]>(() => {
    return selectedServiceIds
      .map((id) => activeServices.find((s) => s.serviceId === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({ serviceId: s.serviceId, name: s.name, price: s.price, duration: s.duration, category: s.category }));
  }, [activeServices, selectedServiceIds]);

  if (!salon) {
    return (
      <div className="min-h-screen bg-linen pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white border border-borderSoft rounded-3xl shadow-soft p-8">
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 text-sm font-bold text-cocoa/70 hover:text-cocoa transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <h1 className="mt-4 text-2xl font-serif font-bold text-cocoa">Salon not found</h1>
            <p className="mt-2 text-sm text-taupe">This salon may be unavailable or the link is invalid.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <section className="bg-white border border-borderSoft rounded-3xl shadow-soft overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="inline-flex items-center gap-2 text-sm font-bold text-cocoa/70 hover:text-cocoa transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>

                <h1 className="text-3xl md:text-4xl font-serif font-bold text-cocoa truncate">
                  {salon.name}
                </h1>
                <p className="text-sm text-taupe flex items-center gap-2 mt-2">
                  <MapPin className="w-4 h-4 text-goldDark" />
                  <span className="truncate">{salon.address}</span>
                </p>
                {!isLocationValid && (
                  <div className="mt-4 bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-4">
                    <p className="text-sm font-bold">This salon is not available in the selected location</p>
                    <p className="text-xs text-rose-900/80 mt-1">
                      Selected: <span className="font-bold">{selectedLocation}</span> • Salon:{" "}
                      <span className="font-bold">{salonLocationText || '—'}</span>
                    </p>
                  </div>
                )}
                <div className="mt-3 inline-flex items-center gap-2 bg-linen border border-borderSoft rounded-xl px-3 py-2">
                  <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                    {salon.rating.toFixed(1)} <Star className="w-3 h-3 fill-current" />
                  </span>
                  <span className="text-xs font-bold text-cocoa/70">Top Rated</span>
                </div>
              </div>

              <div className="flex md:justify-end">
                <div className="w-full md:w-auto bg-linen border border-borderSoft text-cocoa px-4 py-3 rounded-xl font-bold text-sm text-center">
                  {isLocationValid ? 'Select services to proceed' : 'Location mismatch'}
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src={salon.image}
              alt={salon.name}
              className="w-full h-[260px] md:h-[360px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
          </div>
        </section>

        <div className="sticky top-20 z-30 mt-6">
          <div className="bg-white/95 backdrop-blur-md border border-borderSoft rounded-2xl shadow-sm px-2 py-2">
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'services', label: 'Services' },
                { id: 'about', label: 'About' },
                { id: 'membership', label: 'Membership' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="py-2.5 rounded-xl text-sm font-bold text-cocoa hover:bg-sand/40 transition-colors"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div id="about" className="scroll-mt-32 bg-white border border-borderSoft rounded-2xl shadow-card p-6">
              <h2 className="text-lg font-serif font-bold text-cocoa">Salon Details</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-linen border border-borderSoft rounded-xl p-4">
                  <p className="text-xs font-bold text-taupe uppercase tracking-wider">Address</p>
                  <p className="mt-1 text-cocoa font-medium">{salon.address}</p>
                </div>
                <div className="bg-linen border border-borderSoft rounded-xl p-4">
                  <p className="text-xs font-bold text-taupe uppercase tracking-wider">Rating</p>
                  <p className="mt-1 text-cocoa font-medium">{salon.rating.toFixed(1)} / 5</p>
                </div>
              </div>
            </div>

            <div id="services" className="scroll-mt-32 bg-white border border-borderSoft rounded-2xl shadow-card p-6">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-lg font-serif font-bold text-cocoa">Services</h2>
                <p className="text-xs text-taupe font-bold uppercase tracking-wider">
                  {activeServices.length} Active
                </p>
              </div>

              <div className="mt-5 space-y-8">
                {!isLocationValid ? (
                  <div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-4">
                    <p className="text-sm font-bold">This salon is not available in the selected location</p>
                    <p className="text-xs text-rose-900/80 mt-1">
                      Change your city in the header to continue.
                    </p>
                  </div>
                ) : (
                  (() => {
                    // Group services by category
                    const servicesByCategory: Record<string, typeof activeServices> = {};
                    activeServices.forEach((s) => {
                      const cat = s.category || 'Other';
                      if (!servicesByCategory[cat]) servicesByCategory[cat] = [];
                      servicesByCategory[cat].push(s);
                    });

                    const categories = Object.keys(servicesByCategory).sort();

                    return categories.map((category) => (
                      <div key={category}>
                        <h3 className="text-md font-bold text-cocoa/80 mb-3 px-1">{category}</h3>
                        <div className="space-y-4">
                          {servicesByCategory[category].map((service) => {
                            const isSelected = selectedServiceIds.includes(service.serviceId);
                            return (
                              <div
                                key={service.serviceId}
                                className="bg-linen border border-borderSoft rounded-2xl p-4 flex gap-4 items-start"
                              >
                                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-sand">
                                  <img
                                    src={service.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                      <p className="text-sm font-bold text-cocoa truncate">{service.name}</p>
                                      <p className="text-xs text-taupe mt-1 line-clamp-2">{service.description}</p>
                                      <p className="text-[10px] font-bold text-taupe uppercase tracking-wider mt-2">
                                        {service.duration} min
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-sm font-serif font-bold text-goldDark">₹{service.price}</p>
                                      <button
                                        type="button"
                                        disabled={!isLocationValid}
                                        onClick={() => toggleService(service.serviceId)}
                                        className={`mt-2 px-3 py-1.5 rounded-lg font-bold text-xs transition-colors ${isSelected
                                          ? 'bg-cocoa text-sand border border-cocoa hover:bg-taupe'
                                          : 'bg-white border border-borderSoft text-cocoa hover:border-gold'
                                          } ${!isLocationValid ? 'opacity-50 cursor-not-allowed' : ''}`}
                                      >
                                        {isSelected ? 'Remove' : 'Add'}
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ));
                  })()
                )}

                {activeServices.length === 0 && (
                  <p className="text-sm text-taupe">No active services available.</p>
                )}
              </div>
            </div>

            {isBookingStarted && (
              <div id="booking-flow-start" className="mt-8">
                <BookingModal
                  isOpen={isBookingStarted}
                  onClose={() => setIsBookingStarted(false)}
                  key={`${salon.id}:${selectedServiceIds.slice().sort().join('|')}`}
                  venue={{ id: salon.id, name: salon.name, type: 'salon' }}
                  services={selectedServices}
                  totalPrice={totalPrice}
                  onChangeServices={() => {
                    setIsBookingStarted(false);
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                />
              </div>
            )}
          </div>

          <aside id="membership" className="scroll-mt-32 lg:col-span-4">
            <div className="bg-white border border-borderSoft rounded-2xl shadow-card p-6 lg:sticky lg:top-28">
              <h2 className="text-lg font-serif font-bold text-cocoa">Membership</h2>
              <div className="mt-4 bg-linen border border-borderSoft rounded-2xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-cocoa capitalize">{salon.subscription.plan} Plan</p>
                    <p className="text-xs text-taupe mt-1 capitalize">{salon.subscription.status}</p>
                  </div>
                  <p className="text-sm font-serif font-bold text-goldDark">₹{salon.subscription.amount}</p>
                </div>
                <div className="mt-4 border-t border-borderSoft pt-4">
                  <p className="text-xs text-taupe">Expires</p>
                  <p className="text-sm font-bold text-cocoa mt-1">
                    {formatExpires(salon.subscription.expiresAt)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="mt-5 w-full bg-cocoa text-sand py-3 rounded-xl font-bold hover:bg-taupe transition-colors shadow-soft"
              >
                Manage Membership
              </button>
            </div>
          </aside>
        </section>

        <div className="mt-8 text-xs text-taupe">
          <span className="font-bold">{salon.name}</span>
        </div>
      </div>

      {selectedCount > 0 && !isBookingStarted && (
        <div className="fixed bottom-0 inset-x-0 z-50 border-t border-borderSoft bg-white/95 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center justify-between sm:justify-start gap-4">
              <div>
                <p className="text-xs font-bold text-taupe uppercase tracking-wider">Selected</p>
                <p className="text-sm font-bold text-cocoa">{selectedCount} service{selectedCount > 1 ? 's' : ''}</p>
              </div>
              <div className="border-l border-borderSoft pl-4">
                <p className="text-xs font-bold text-taupe uppercase tracking-wider">Total</p>
                <p className="text-sm font-serif font-bold text-goldDark">₹{totalPrice}</p>
              </div>
            </div>

            <div className="w-full sm:w-auto" title={!isLocationValid ? 'Select a matching location to proceed' : undefined}>
              <button
                type="button"
                onClick={handleProceed}
                disabled={!canProceed}
                className={`w-full sm:w-auto bg-gradient-to-r from-gold to-goldDark text-white px-6 py-3 rounded-xl font-bold shadow-soft ${canProceed ? 'hover:brightness-95' : 'opacity-70 cursor-not-allowed'
                  }`}
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
