'use client';

import { useSearchParams } from 'next/navigation';
import { Filter } from 'lucide-react';
import { DUMMY_SALONS, DUMMY_SPAS } from '@/lib/dummy-data';
import SalonCard from '@/components/salon/SalonCard';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const category = (searchParams.get('cat') ?? 'all').toLowerCase();
  const query = searchParams.get('q') ?? '';
  const loc =
    searchParams.get('loc') ??
    (typeof window !== 'undefined' ? localStorage.getItem('cutpoint_location') : null) ??
    'Mumbai';

  const normalizedQuery = query.trim().toLowerCase();
  const normalizedLoc = loc.trim().toLowerCase();

  const includeSalons = category === 'all' || category === 'hair' || category === 'salon';
  const includeSpas = category === 'all' || category === 'spa';

  const filteredSalons = includeSalons
    ? DUMMY_SALONS.filter((salon) => {
        if (normalizedLoc) {
          const matchesLoc =
            salon.branch.toLowerCase().includes(normalizedLoc) ||
            salon.address.toLowerCase().includes(normalizedLoc);
          if (!matchesLoc) return false;
        }

        if (normalizedQuery) {
          const matchesName = salon.name.toLowerCase().includes(normalizedQuery);
          const matchesService = Object.values(salon.services).some(
            (s) =>
              s.isActive &&
              (s.name.toLowerCase().includes(normalizedQuery) ||
                s.category.toLowerCase().includes(normalizedQuery))
          );
          if (!matchesName && !matchesService) return false;
        }

        return true;
      })
    : [];

  const filteredSpas = includeSpas
    ? DUMMY_SPAS.filter((spa) => {
        if (normalizedLoc) {
          const matchesLoc =
            spa.branch.toLowerCase().includes(normalizedLoc) ||
            spa.address.toLowerCase().includes(normalizedLoc);
          if (!matchesLoc) return false;
        }

        if (normalizedQuery) {
          const matchesName = spa.name.toLowerCase().includes(normalizedQuery);
          const matchesService = Object.values(spa.services).some(
            (s) =>
              s.isActive &&
              (s.name.toLowerCase().includes(normalizedQuery) ||
                s.category.toLowerCase().includes(normalizedQuery))
          );
          if (!matchesName && !matchesService) return false;
        }

        return true;
      })
    : [];

  const totalResults = filteredSalons.length + filteredSpas.length;

  return (
    <div className="min-h-screen bg-linen pt-24">
      
      {/* HEADER FILTER BAR */}
      <div className="bg-white border-b border-borderSoft sticky top-20 z-40 px-4 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-sm font-medium text-cocoa">
            Showing {totalResults} results in <span className="font-bold">{loc}</span>
          </p>
          <button className="flex items-center gap-2 text-sm font-bold text-cocoa border border-borderSoft px-4 py-2 rounded-lg hover:border-gold transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        
          {filteredSalons.map((salon) => (
            <SalonCard key={salon.id} kind="salon" item={salon} />
          ))}
          {filteredSpas.map((spa) => (
            <SalonCard key={spa.id} kind="spa" item={spa} />
          ))}
        </div>

        {totalResults === 0 && (
          <div className="text-center py-20">
            <p className="text-taupe text-lg">No results found matching your criteria.</p>
            <button
              onClick={() => (window.location.href = `/search?loc=${encodeURIComponent(loc)}`)}
              className="mt-4 text-goldDark underline font-medium"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
