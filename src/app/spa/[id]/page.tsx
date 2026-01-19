/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Star } from 'lucide-react';
import { getSpaById } from '@/lib/dummy-data';
import BookingModal, { type BookingService } from '@/components/booking/BookingFlowModal';

const LOCATION_STORAGE_KEY = 'cutpoint_location';

function isVenueAvailableInLocation(selectedLocation: string, venueLocationText: string): boolean {
  const loc = selectedLocation.trim().toLowerCase();
  const haystack = venueLocationText.trim().toLowerCase();
  if (!loc) return false;
  if (!haystack) return false;
  return haystack.includes(loc);
}

export default function SpaDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const spaId = typeof params?.id === 'string' ? params.id : Array.isArray(params?.id) ? params.id[0] : '';

  // Backend handoff point: replace with real spa fetch by id.
  const spa = useMemo(() => getSpaById(spaId), [spaId]);

  const [selectedLocation, setSelectedLocation] = useState<string>(() => {
    if (typeof window === 'undefined') return 'Mumbai';
    const stored = localStorage.getItem(LOCATION_STORAGE_KEY);
    return stored && stored.trim() ? stored : 'Mumbai';
  });

  const activeServices = useMemo(() => {
    return spa ? Object.values(spa.services).filter((s) => s.isActive) : [];
  }, [spa]);

  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [isBookingStarted, setIsBookingStarted] = useState(false);

  const spaLocationText = `${spa?.branch ?? ''} ${spa?.address ?? ''}`.trim();
  const isLocationValid = isVenueAvailableInLocation(selectedLocation, spaLocationText);

  useEffect(() => {
    const normalizeLocation = (raw: string | null) => (raw && raw.trim() ? raw : 'Mumbai');

    const applyLocation = (nextLocation: string) => {
      setSelectedLocation(nextLocation);
      if (!isVenueAvailableInLocation(nextLocation, spaLocationText)) {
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
  }, [spaLocationText]);

  const selectedCount = selectedServiceIds.length;
  const totalPrice = useMemo(() => {
    return selectedServiceIds.reduce((sum, id) => {
      const svc = activeServices.find((s) => s.serviceId === id);
      return sum + (svc ? Number.parseInt(svc.price, 10) || 0 : 0);
    }, 0);
  }, [activeServices, selectedServiceIds]);

  const selectedServices = useMemo<BookingService[]>(() => {
    return selectedServiceIds
      .map((id) => activeServices.find((s) => s.serviceId === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({ serviceId: s.serviceId, name: s.name, price: s.price, duration: s.duration, category: s.category }));
  }, [activeServices, selectedServiceIds]);

  const toggleService = (serviceId: string) => {
    if (!isLocationValid) return;
    setSelectedServiceIds((prev) => {
      const exists = prev.includes(serviceId);
      if (exists) return prev.filter((id) => id !== serviceId);
      const service = activeServices.find((s) => s.serviceId === serviceId);
      if (!service) return prev;
      return [...prev, serviceId];
    });
  };

  const canProceed = isLocationValid && selectedCount > 0;
  const goToBooking = () => setIsBookingStarted(true);

  if (!spa) {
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
            <h1 className="mt-4 text-2xl font-serif font-bold text-cocoa">Spa not found</h1>
            <p className="mt-2 text-sm text-taupe">This spa may be unavailable or the link is invalid.</p>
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

                <h1 className="text-3xl md:text-4xl font-serif font-bold text-cocoa truncate">{spa.name}</h1>
                <p className="text-sm text-taupe flex items-center gap-2 mt-2">
                  <MapPin className="w-4 h-4 text-goldDark" />
                  <span className="truncate">{spa.address}</span>
                </p>

                {!isLocationValid && (
                  <div className="mt-4 bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-4">
                    <p className="text-sm font-bold">This spa is not available in the selected location</p>
                    <p className="text-xs text-rose-900/80 mt-1">
                      Selected: <span className="font-bold">{selectedLocation}</span> • Spa:{' '}
                      <span className="font-bold">{spaLocationText || '—'}</span>
                    </p>
                  </div>
                )}

                <div className="mt-3 inline-flex items-center gap-2 bg-linen border border-borderSoft rounded-xl px-3 py-2">
                  <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                    {spa.rating.toFixed(1)} <Star className="w-3 h-3 fill-current" />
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
            <img src={spa.image} alt={spa.name} className="w-full h-[260px] md:h-[360px] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
          </div>
        </section>

        <div className="sticky top-20 z-30 mt-6">
          <div className="bg-white/95 backdrop-blur-md border border-borderSoft rounded-2xl shadow-sm px-2 py-2">
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'services', label: 'Services' },
                { id: 'about', label: 'About' },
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
              <h2 className="text-lg font-serif font-bold text-cocoa">Spa Details</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-linen border border-borderSoft rounded-xl p-4">
                  <p className="text-xs font-bold text-taupe uppercase tracking-wider">Address</p>
                  <p className="mt-1 text-cocoa font-medium">{spa.address}</p>
                </div>
                <div className="bg-linen border border-borderSoft rounded-xl p-4">
                  <p className="text-xs font-bold text-taupe uppercase tracking-wider">Rating</p>
                  <p className="mt-1 text-cocoa font-medium">{spa.rating.toFixed(1)} / 5</p>
                </div>
              </div>
            </div>

            <div id="services" className="scroll-mt-32 bg-white border border-borderSoft rounded-2xl shadow-card p-6">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-lg font-serif font-bold text-cocoa">Services</h2>
                <p className="text-xs text-taupe font-bold uppercase tracking-wider">{activeServices.length} Active</p>
              </div>

              <div className="mt-5 space-y-4">
                {!isLocationValid ? (
                  <div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-4">
                    <p className="text-sm font-bold">This spa is not available in the selected location</p>
                    <p className="text-xs text-rose-900/80 mt-1">Change your city in the header to continue.</p>
                  </div>
                ) : (
                  activeServices.map((service) => (
                    (() => {
                      const isSelected = selectedServiceIds.includes(service.serviceId);
                      return (
                        <div
                          key={service.serviceId}
                          className="bg-linen border border-borderSoft rounded-2xl p-4 flex gap-4 items-start"
                        >
                          <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-sand">
                            <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-cocoa truncate">{service.name}</p>
                                <p className="text-xs text-taupe mt-1 line-clamp-2">{service.description}</p>
                                <p className="text-[10px] font-bold text-taupe uppercase tracking-wider mt-2">
                                  {service.category} • {service.duration} min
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
                    })()
                  ))
                )}

                {activeServices.length === 0 && <p className="text-sm text-taupe">No active services available.</p>}
              </div>
            </div>

            {canProceed && (
              <BookingModal
                isOpen={isBookingStarted}
                onClose={() => setIsBookingStarted(false)}
                key={`${spa.id}:${selectedServiceIds.slice().sort().join('|')}`}
                venue={{ id: spa.id, name: spa.name, type: 'spa' }}
                services={selectedServices}
                totalPrice={totalPrice}
                onChangeServices={() => { }}
              />
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-white border border-borderSoft rounded-2xl shadow-card p-6 lg:sticky lg:top-28">
              <h2 className="text-lg font-serif font-bold text-cocoa">About</h2>
              <p className="text-sm text-taupe mt-3">{spa.description}</p>
              <div className="mt-4 bg-linen border border-borderSoft rounded-2xl p-4">
                <p className="text-xs font-bold text-taupe uppercase tracking-wider">Branch</p>
                <p className="mt-1 text-sm font-bold text-cocoa">{spa.branch}</p>
              </div>
            </div>
          </aside>
        </section>
      </div>

      {selectedCount > 0 && (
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
                onClick={goToBooking}
                disabled={!canProceed}
                className={`w-full sm:w-auto bg-gradient-to-r from-gold to-goldDark text-white px-6 py-3 rounded-xl font-bold shadow-soft ${canProceed ? 'hover:brightness-95' : 'opacity-70 cursor-not-allowed'
                  }`}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
