'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Star } from 'lucide-react';
import type { Salon, Spa } from '@/lib/dummy-data';

function getPriceTierFromServices(salon: Salon): string {
  const activePrices = Object.values(salon.services)
    .filter((s) => s.isActive)
    .map((s) => Number.parseInt(s.price, 10))
    .filter((n) => Number.isFinite(n) && n > 0);

  const avg = activePrices.length
    ? activePrices.reduce((a, b) => a + b, 0) / activePrices.length
    : 0;

  const tier =
    avg >= 2500 ? 4 :
    avg >= 1200 ? 3 :
    avg >= 600 ? 2 :
    1;

  return '₹'.repeat(tier);
}

type ListingKind = 'salon' | 'spa';

type ListingBase = {
  id: string;
  name: string;
  address: string;
  branch: string;
  image: string;
  rating: number;
  services: Record<string, { price: string; isActive: boolean }>;
};

type ListingCardProps =
  | { kind: 'salon'; item: Salon }
  | { kind: 'spa'; item: Spa };

export default function SalonCard({ kind, item }: ListingCardProps) {
  const router = useRouter();

  const priceTier = useMemo(() => getPriceTierFromServices(item as unknown as Salon), [item]);
  const city = item.address.split(',').map((s) => s.trim()).slice(-1)[0] ?? '';

  const navigate = () => router.push(kind === 'spa' ? `/spa/${item.id}` : `/salon/${item.id}`);

  return (
    <div
      className="group break-inside-avoid bg-white rounded-2xl border border-borderSoft overflow-hidden hover:shadow-card hover:border-gold/30 transition-all duration-300 cursor-pointer"
      role="button"
      tabIndex={0}
      onClick={navigate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') navigate();
      }}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-cocoa shadow-sm">
          {kind}
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 text-green-600 fill-current" />
          <span className="text-xs font-bold text-green-800">{item.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start gap-3 mb-2">
          <h3 className="text-lg font-serif font-bold text-cocoa group-hover:text-goldDark transition-colors leading-tight">
            {item.name}
          </h3>
          <span className="text-xs font-bold text-cocoa/60 whitespace-nowrap">{priceTier}</span>
        </div>

        <p className="text-sm text-taupe flex items-center gap-1.5 mb-4">
          <MapPin className="w-3.5 h-3.5 text-goldDark" />
          <span className="truncate">{item.branch}{city ? `, ${city}` : ''}</span>
        </p>

        <button
          type="button"
          className="w-full bg-gradient-to-r from-gold to-goldDark text-white py-2.5 rounded-xl font-bold hover:brightness-110 transition-all shadow-soft"
          onClick={(e) => {
            e.stopPropagation();
            navigate();
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
