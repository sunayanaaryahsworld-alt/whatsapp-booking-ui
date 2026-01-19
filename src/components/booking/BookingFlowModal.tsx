'use client';

import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Sparkles, X } from 'lucide-react';

export type BookingService = {
  serviceId: string;
  name: string;
  price: string;
  duration: string;
  category: string;
};

export type BookingVenue = {
  id: string;
  name: string;
  type: 'salon' | 'spa';
};

type StaffMember = {
  staffId: string;
  name: string;
  role: string;
  categories: string[];
  availableSlots: string[];
};

type Props = {
  venue: BookingVenue;
  services: BookingService[];
  totalPrice: number;
  onChangeServices?: () => void;
};

type FetchStaffInput = {
  venueId: string;
  venueType: BookingVenue['type'];
  serviceIds: string[];
  dateISO?: string;
};

async function fetchStaffMembersStub(input: FetchStaffInput): Promise<StaffMember[]> {
  // Backend handoff point: replace with real staff availability API call.
  // Mocking realistic staff with categories
  const base: StaffMember[] = [
    {
      staffId: `${input.venueType}-${input.venueId}-stf-001`,
      name: 'Aarav',
      role: 'Senior Stylist',
      categories: ['Hair'],
      availableSlots: ['10:00', '10:30', '11:00', '11:30', '12:00', '17:00', '17:30', '18:00'],
    },
    {
      staffId: `${input.venueType}-${input.venueId}-stf-002`,
      name: 'Isha',
      role: 'Top Stylist',
      categories: ['Hair'],
      availableSlots: ['10:30', '11:00', '12:30', '13:00', '17:00', '18:00', '18:30', '19:00'],
    },
    {
      staffId: `${input.venueType}-${input.venueId}-stf-003`,
      name: 'Kabir',
      role: 'Colorist',
      categories: ['Hair'],
      availableSlots: ['11:00', '11:30', '12:00', '16:30', '17:00', '17:30', '19:00', '19:30'],
    },
    {
      staffId: `${input.venueType}-${input.venueId}-stf-004`,
      name: 'Meera',
      role: 'Therapist',
      categories: ['Skin', 'Spa'],
      availableSlots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00'],
    },
    {
      staffId: `${input.venueType}-${input.venueId}-stf-005`,
      name: 'Rohan',
      role: 'Masseur',
      categories: ['Spa', 'Massage'],
      availableSlots: ['11:00', '12:00', '13:00', '17:00', '18:00', '19:00'],
    },
  ];

  return Promise.resolve(base);
}

function getSimulatedBookedSlots(staffId: string): string[] {
  // Backend handoff point: replace with real booked slots availability from backend.
  const lastTwo = staffId.slice(-2);
  if (lastTwo === '01') return ['11:00', '17:00'];
  if (lastTwo === '02') return ['10:30', '18:00'];
  return ['12:00', '19:00'];
}

function normalizePhone(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

function formatISODate(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function formatDateLabel(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}

function isLoggedIn(): boolean {
  try {
    const raw = localStorage.getItem('salon_user');
    return Boolean(raw && raw !== 'undefined');
  } catch {
    return false;
  }
}

type TimeSlot = {
  slot: string;
  enabled: boolean;
};

type FetchSlotsInput = {
  venueId: string;
  venueType: BookingVenue['type'];
  dateISO: string;
  serviceIds: string[];
  assignments: Array<{ category: string; staffId: string }>;
};

async function fetchAvailableTimeSlotsStub(input: FetchSlotsInput, staffMembers: StaffMember[]): Promise<TimeSlot[]> {
  // Backend handoff point: replace with real time-slot availability API call (includes existing bookings).
  const baseSlots = new Set<string>();

  // Collect all possible slots from all staff
  staffMembers.forEach((s) => s.availableSlots.forEach((slot) => baseSlots.add(slot)));
  const allSlots = Array.from(baseSlots).sort((a, b) => a.localeCompare(b));

  if (input.assignments.length === 0) {
    return allSlots.map(s => ({ slot: s, enabled: false }));
  }

  // INTERSECTION of UNIONS logic:
  // For each category required, find the set of slots where AT LEAST ONE valid staff is available.
  // The final time slot must be present in ALL category sets.

  const categoryValidSlots: Record<string, Set<string>> = {};

  input.assignments.forEach(({ category, staffId }) => {
    categoryValidSlots[category] = new Set();

    // Find candidate staff for this category assignment
    const candidates = staffMembers.filter(s => {
      // 1. Staff must be able to perform this category of service
      // In a real app, we would check specific service capability. 
      // Here we check if staff.categories includes the requested category.
      const canPerform = s.categories.includes(category);
      if (!canPerform) return false;

      // 2. If specific staff selected, filter by ID. If 'any', allow all qualified.
      if (staffId !== 'any' && s.staffId !== staffId) return false;

      return true;
    });

    // Add available slots from all candidates to the pool for this category
    candidates.forEach(s => {
      const booked = getSimulatedBookedSlots(s.staffId);
      s.availableSlots.forEach(slot => {
        if (!booked.includes(slot)) {
          categoryValidSlots[category].add(slot);
        }
      });
    });
  });

  return allSlots.map((slot) => {
    // The slot must exist in the valid set of EVERY category
    const isAvailableForAllCategories = Object.values(categoryValidSlots).every(validSet => validSet.has(slot));
    return { slot, enabled: isAvailableForAllCategories };
  });
}

export function BookingFlow({ venue, services, totalPrice, onChangeServices }: Props) {
  const serviceIdsKey = useMemo(() => services.map((s) => s.serviceId).sort().join('|'), [services]);
  const serviceIds = useMemo(() => services.map((s) => s.serviceId), [services]);

  // Group services by category for multiple selection view
  const servicesByCategory = useMemo(() => {
    const groups: Record<string, BookingService[]> = {};
    services.forEach(s => {
      const cat = s.category || 'Other';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(s);
    });
    return groups;
  }, [services]);
  const categories = Object.keys(servicesByCategory);

  const staffRef = useRef<HTMLDivElement | null>(null);
  const timeRef = useRef<HTMLDivElement | null>(null);
  const reviewRef = useRef<HTMLDivElement | null>(null);
  const customerRef = useRef<HTMLDivElement | null>(null);

  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([]);
  const [isStaffLoading, setIsStaffLoading] = useState(false);

  // Staff Selection State
  // Map category -> staffId. For single service, category is the service category.
  const [staffAssignments, setStaffAssignments] = useState<Record<string, string>>({});
  const [isSmartSelected, setIsSmartSelected] = useState(false);

  const [selectedDateISO, setSelectedDateISO] = useState('');
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [isSlotsLoading, setIsSlotsLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('');

  const [isReviewConfirmed, setIsReviewConfirmed] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'login_required' | 'success'>('idle');

  const resetConfirmation = () => {
    setIsReviewConfirmed(false);
    setSubmitState('idle');
  };

  // Derived state for staff completion
  const isStaffSelectionComplete = useMemo(() => {
    if (isSmartSelected) return true;
    if (services.length === 0) return false;
    // Check if every category has an assignment
    return categories.every(cat => staffAssignments[cat]);
  }, [isSmartSelected, staffAssignments, categories, services.length]);

  const activeStaffIds = useMemo(() => {
    if (isSmartSelected) return ['any']; // specific logic for smart? or just treat as any?
    return Object.values(staffAssignments).filter(id => id && id !== 'any');
  }, [staffAssignments, isSmartSelected]);

  // Labels for review
  const staffSummaryLabel = useMemo(() => {
    if (isSmartSelected) return 'Smart Combination (Best Match)';
    if (activeStaffIds.length === 0) return 'Any available staff';
    // Map IDs to names
    const names = activeStaffIds.map(id => staffMembers.find(s => s.staffId === id)?.name).filter(Boolean);
    if (names.length === 0) return 'Any available staff';
    return names.join(', ');
  }, [isSmartSelected, activeStaffIds, staffMembers]);

  const dateOptions = useMemo(() => {
    const today = new Date();
    const days = Array.from({ length: 7 }).map((_, idx) => {
      const d = new Date(today);
      d.setDate(today.getDate() + idx);
      const iso = formatISODate(d);
      return { iso, label: formatDateLabel(iso) };
    });
    return days;
  }, []);

  // Fetch Staff
  useEffect(() => {
    let cancelled = false;
    setIsStaffLoading(true);
    fetchStaffMembersStub({ venueId: venue.id, venueType: venue.type, serviceIds })
      .then((data) => {
        if (!cancelled) setStaffMembers(data);
      })
      .finally(() => {
        if (!cancelled) setIsStaffLoading(false);
      });
    return () => { cancelled = true; };
  }, [venue.id, venue.type, serviceIdsKey, serviceIds]);

  // Fetch Slots when staff selection is complete and date selected
  useEffect(() => {
    if (!selectedDateISO || !isStaffSelectionComplete) return;

    let cancelled = false;
    setIsSlotsLoading(true);

    // Construct assignments
    // If smart selected, we treat it as 'any' for all categories for availability purposes
    const assignments = isSmartSelected
      ? categories.map(cat => ({ category: cat, staffId: 'any' }))
      : Object.entries(staffAssignments).map(([cat, id]) => ({ category: cat, staffId: id }));

    fetchAvailableTimeSlotsStub(
      { venueId: venue.id, venueType: venue.type, dateISO: selectedDateISO, serviceIds, assignments },
      staffMembers,
    )
      .then((data) => {
        if (!cancelled) setSlots(data);
      })
      .finally(() => {
        if (!cancelled) setIsSlotsLoading(false);
      });

    return () => { cancelled = true; };
  }, [selectedDateISO, isStaffSelectionComplete, isSmartSelected, staffAssignments, staffMembers, venue.id, venue.type, serviceIds, categories]);

  const scrollTo = (el: HTMLElement | null) => el?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Handle Staff Selection
  const handleCategorySelect = (category: string, staffId: string) => {
    resetConfirmation();
    setSelectedSlot('');
    setSlots([]);
    setIsSmartSelected(false);
    setStaffAssignments(prev => ({ ...prev, [category]: staffId }));
  };

  const handleSmartSelect = () => {
    resetConfirmation();
    setSelectedSlot('');
    setSlots([]);
    setIsSmartSelected(true);
    setStaffAssignments({}); // clear manual
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const phone = normalizePhone(phoneNumber);
    if (customerName.trim().length < 2 || phone.length < 10) return;

    if (!isLoggedIn()) {
      setSubmitState('login_required');
      return;
    }
    setSubmitState('success');
  };

  return (
    <div className="space-y-8">
      {/* SECTION 3: STAFF */}
      <div id="booking-staff" ref={staffRef} className="scroll-mt-32 bg-white border border-borderSoft rounded-2xl shadow-card p-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-lg font-serif font-bold text-cocoa">Staff</h2>
          <p className="text-xs text-taupe font-bold uppercase tracking-wider">{venue.type === 'spa' ? 'Spa' : 'Salon'}</p>
        </div>

        <div className="mt-4 space-y-6">
          {/* Smart Recommendation for Multiple Services */}
          {services.length > 1 && (
            <button
              type="button"
              onClick={handleSmartSelect}
              className={`w-full text-left px-5 py-4 rounded-2xl border transition-all ${isSmartSelected
                ? 'border-gold bg-gradient-to-r from-sand/40 to-white shadow-sm'
                : 'border-borderSoft hover:border-gold/50 bg-white'
                }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-goldDark">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-cocoa">Best matched staff combination</p>
                    <p className="text-xs text-taupe mt-1">
                      Our smart algorithm picks the highest-rated available staff for your specific services.
                    </p>
                  </div>
                </div>
                {isSmartSelected && <Check className="w-5 h-5 text-green-700 flex-shrink-0" />}
              </div>
            </button>
          )}

          {/* Service Categories / Staff Lists */}
          {categories.map((category) => {
            const currentAssignment = staffAssignments[category];
            // Filter staff by role? For mock, assume simple role check or show all.
            // Improve: Filter staff based on category (Hair -> Stylist, Skin -> Therapist)
            const categoryStaff = staffMembers.filter(s => {
              if (category === 'Hair') return s.role.includes('Stylist') || s.role.includes('Color');
              if (category === 'Skin' || category === 'Spa') return s.role.includes('Therapist');
              return true; // Fallback
            });

            return (
              <div key={category} className="space-y-3">
                <p className="text-xs font-bold text-taupe uppercase tracking-wider">
                  {services.length > 1 ? `${category} Staff` : 'Select Staff'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {/* Any Available Option per category */}
                  <button
                    type="button"
                    onClick={() => handleCategorySelect(category, 'any')}
                    className={`w-full text-left px-4 py-3 rounded-2xl border transition-colors ${!isSmartSelected && currentAssignment === 'any'
                      ? 'border-gold bg-sand/20'
                      : 'border-borderSoft hover:border-gold/50'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-bold text-cocoa">Any available</p>
                      {!isSmartSelected && currentAssignment === 'any' && <Check className="w-5 h-5 text-green-700" />}
                    </div>
                  </button>

                  {isStaffLoading ? (
                    <div className="text-sm text-taupe px-4 py-3">Loading...</div>
                  ) : (
                    categoryStaff.map((s) => {
                      const active = !isSmartSelected && currentAssignment === s.staffId;
                      return (
                        <button
                          key={s.staffId}
                          type="button"
                          onClick={() => handleCategorySelect(category, s.staffId)}
                          className={`w-full text-left px-4 py-3 rounded-2xl border transition-colors ${active ? 'border-gold bg-sand/20' : 'border-borderSoft hover:border-gold/50'
                            }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-cocoa truncate">{s.name}</p>
                              <p className="text-xs text-taupe mt-1">{s.role}</p>
                            </div>
                            {active && <Check className="w-5 h-5 text-green-700" />}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 4: TIME SLOT */}
      {isStaffSelectionComplete && (
        <div ref={timeRef} className="scroll-mt-32 bg-white border border-borderSoft rounded-2xl shadow-card p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-lg font-serif font-bold text-cocoa">Time</h2>
            <p className="text-xs text-taupe font-bold uppercase tracking-wider">Pick a slot</p>
          </div>

          <div className="mt-4">
            <p className="text-xs font-bold text-taupe uppercase tracking-wider">Select date</p>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {dateOptions.map((d) => {
                const active = selectedDateISO === d.iso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => {
                      resetConfirmation();
                      setSelectedDateISO(d.iso);
                      setSelectedSlot('');
                      setSlots([]);
                    }}
                    className={`px-3 py-2 rounded-xl border text-sm font-bold transition-colors ${active ? 'border-gold bg-sand/30 text-cocoa' : 'border-borderSoft text-cocoa hover:border-gold/50'
                      }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-bold text-taupe uppercase tracking-wider">Available times</p>
            <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">
              {isSlotsLoading ? (
                <div className="col-span-3 sm:col-span-4 bg-linen border border-borderSoft rounded-2xl p-4">
                  <p className="text-sm text-taupe">Loading availability…</p>
                </div>
              ) : (
                (slots.length > 0 ? slots : []).map((t) => {
                  const active = selectedSlot === t.slot;
                  return (
                    <button
                      key={t.slot}
                      type="button"
                      onClick={() => {
                        if (!t.enabled) return;
                        resetConfirmation();
                        setSelectedSlot(t.slot);
                      }}
                      disabled={!selectedDateISO || !t.enabled}
                      className={`px-2 py-2 rounded-xl text-xs font-bold border transition-colors ${!selectedDateISO
                        ? 'border-borderSoft text-taupe/60 bg-white opacity-60 cursor-not-allowed'
                        : t.enabled
                          ? active
                            ? 'border-gold bg-white text-cocoa'
                            : 'border-borderSoft bg-white text-cocoa hover:border-gold/60'
                          : 'border-borderSoft bg-white text-taupe/60 opacity-60 cursor-not-allowed'
                        }`}
                      title={!selectedDateISO ? 'Select a date first' : t.enabled ? undefined : 'Unavailable'}
                    >
                      {t.slot}
                    </button>
                  );
                })
              )}
            </div>

            {!isSlotsLoading && selectedDateISO && slots.length === 0 && (
              <div className="mt-3 bg-linen border border-borderSoft rounded-2xl p-4">
                <p className="text-sm text-taupe">No slots available for this date.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 5: REVIEW */}
      {isStaffSelectionComplete && selectedDateISO && selectedSlot && (
        <div ref={reviewRef} className="scroll-mt-32 bg-white border border-borderSoft rounded-2xl shadow-card p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-lg font-serif font-bold text-cocoa">Review</h2>
            <p className="text-xs text-taupe font-bold uppercase tracking-wider">Confirm details</p>
          </div>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 text-sm">
            <div className="lg:col-span-6 bg-linen border border-borderSoft rounded-2xl p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-bold text-taupe uppercase tracking-wider">Services</p>
                <button
                  type="button"
                  onClick={() => {
                    setIsReviewConfirmed(false);
                    onChangeServices?.();
                  }}
                  className="text-xs font-bold text-goldDark hover:underline"
                >
                  Change
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {services.map((s) => (
                  <div key={s.serviceId} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-cocoa truncate">{s.name}</p>
                      <p className="text-[10px] font-bold text-taupe uppercase tracking-wider">{s.duration} min</p>
                    </div>
                    <p className="text-sm font-serif font-bold text-goldDark">₹{s.price}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="bg-linen border border-borderSoft rounded-2xl p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold text-taupe uppercase tracking-wider">Staff</p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsReviewConfirmed(false);
                      scrollTo(staffRef.current);
                    }}
                    className="text-xs font-bold text-goldDark hover:underline"
                  >
                    Change
                  </button>
                </div>
                <p className="mt-2 text-sm text-cocoa">
                  <span className="font-bold">{staffSummaryLabel}</span>
                </p>
              </div>

              <div className="bg-linen border border-borderSoft rounded-2xl p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold text-taupe uppercase tracking-wider">Date &amp; time</p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsReviewConfirmed(false);
                      scrollTo(timeRef.current);
                    }}
                    className="text-xs font-bold text-goldDark hover:underline"
                  >
                    Change
                  </button>
                </div>
                <p className="mt-2 text-sm text-cocoa">
                  <span className="font-bold">{formatDateLabel(selectedDateISO)}</span> •{' '}
                  <span className="font-bold">{selectedSlot}</span>
                </p>
              </div>

              <div className="bg-linen border border-borderSoft rounded-2xl p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold text-taupe uppercase tracking-wider">Total price</p>
                </div>
                <p className="mt-2 text-xl font-serif font-bold text-goldDark">₹{totalPrice}</p>
              </div>
            </div>
          </div>

          {/* SECTION 6: CUSTOMER DETAILS & SUBMIT */}
          <div ref={customerRef} className="mt-8 border-t border-borderSoft pt-8">
            <h2 className="text-lg font-serif font-bold text-cocoa mb-4">Your Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-taupe uppercase tracking-wider mb-1">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-borderSoft rounded-xl px-4 py-3 text-cocoa focus:outline-none focus:border-gold"
                    placeholder="Enter your name"
                    value={customerName}
                    onChange={e => {
                      setCustomerName(e.target.value);
                      resetConfirmation();
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-taupe uppercase tracking-wider mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    className="w-full bg-white border border-borderSoft rounded-xl px-4 py-3 text-cocoa focus:outline-none focus:border-gold"
                    placeholder="Enter 10-digit number"
                    value={phoneNumber}
                    onChange={e => {
                      setPhoneNumber(e.target.value);
                      resetConfirmation();
                    }}
                  />
                </div>
              </div>

              {submitState === 'login_required' && (
                <div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-4">
                  <p className="text-sm font-bold">Login required</p>
                  <p className="text-xs text-rose-900/80 mt-1">Please log in to complete your booking.</p>
                </div>
              )}

              {submitState === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-900 rounded-2xl p-4">
                  <p className="text-sm font-bold">Booking Confirmed!</p>
                  <p className="text-xs text-green-900/80 mt-1">We have sent the details to your phone.</p>
                </div>
              )}

              {submitState !== 'success' && (
                <button
                  type="submit"
                  className="w-full bg-cocoa text-sand py-4 rounded-xl font-bold text-lg hover:bg-taupe transition-colors shadow-soft mt-4"
                >
                  Confirm Booking
                </button>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


export default function BookingModal({
  isOpen,
  onClose,
  ...props
}: Props & { isOpen: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4 sm:p-6 font-sans">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm -z-10 animate-in fade-in duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-linen rounded-3xl shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-bottom-4 duration-300 scrollbar-hide"
        role="dialog"
        aria-modal="true"
      >
        <div className="sticky top-0 right-0 z-10 flex justify-end p-4 bg-gradient-to-b from-linen via-linen/90 to-transparent pointer-events-none">
          <button
            onClick={onClose}
            className="pointer-events-auto bg-white/80 backdrop-blur-md p-2 rounded-full border border-borderSoft text-cocoa hover:bg-white hover:text-gold transition-all shadow-sm"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 pb-12 md:px-12 md:pb-16 -mt-12">
          <BookingFlow {...props} />
        </div>
      </div>
    </div>,
    document.body
  );
}
