'use client';

import React, { useState, ElementType } from 'react';
import {
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  Star,
  MoreVertical,
  Crown,
  Gift,
  UserPlus,
  Calendar,
} from 'lucide-react';
import AddClientForm from '@/app/owner/clients/AddClientForm';

/* ================= TYPES ================= */
type Client = {
  initials: string;
  name: string;
  note?: string;
  email: string;
  phone: string;
  visits: number;
  spent: number;
  lastVisit: string;
  membership?: 'Gold' | 'Silver' | 'Platinum';
  rating: number;
};

type StatCardProps = {
  title: string;
  value: string;
  icon: ElementType;
};

/* ================= DATA ================= */
const clients: Client[] = [
  { initials: 'PS', name: 'Priya Sharma', note: 'Prefers lavender oil, sensitive skin', email: 'priya.sharma@email.com', phone: '+91 98765 43210', visits: 24, spent: 38400, lastVisit: 'Jan 5', membership: 'Gold', rating: 4.9 },
  { initials: 'AK', name: 'Arjun Kumar', note: 'Deep pressure preferred', email: 'arjun.k@email.com', phone: '+91 98765 43211', visits: 18, spent: 26500, lastVisit: 'Jan 3', membership: 'Silver', rating: 4.8 },
  { initials: 'RD', name: 'Rekha Desai', note: 'VIP client, always books experienced therapist', email: 'rekha.d@email.com', phone: '+91 98765 43212', visits: 32, spent: 51200, lastVisit: 'Jan 6', membership: 'Platinum', rating: 5.0 },
  { initials: 'RG', name: 'Rajesh Gupta', email: 'rajesh.g@email.com', phone: '+91 98765 43213', visits: 8, spent: 12800, lastVisit: 'Dec 28', rating: 4.5 },
  { initials: 'MS', name: 'Meera Singh', note: 'Allergic to eucalyptus', email: 'meera.s@email.com', phone: '+91 98765 43214', visits: 15, spent: 21800, lastVisit: 'Jan 4', membership: 'Silver', rating: 4.7 },
  { initials: 'VP', name: 'Vikram Patel', note: 'Birthday VIP, loves hot stone', email: 'vikram.p@email.com', phone: '+91 98765 43215', visits: 42, spent: 68500, lastVisit: 'Jan 6', membership: 'Platinum', rating: 4.9 },
];

/* ================= PAGE ================= */
export default function ClientsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-serif font-bold text-cocoa">Clients</h1>
          <p className="text-sm text-taupe">Manage your client relationships and profiles</p>
        </div>

        <button 
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-pearl text-sm font-bold hover:brightness-110 shadow-soft transition-all active:scale-95"
        >
          <UserPlus className="w-4 h-4" />
          Add Client
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="Total Clients" value="1,284" icon={Crown} />
        <StatCard title="VIP Members" value="248" icon={Star} />
        <StatCard title="New This Month" value="45" icon={Calendar} />
        <StatCard title="Birthdays" value="12" icon={Gift} />
      </div>

      {/* SEARCH & FILTERS */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 flex items-center gap-2 bg-white border border-borderSoft rounded-xl px-4 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-gold/20 transition-all">
          <Search className="w-4 h-4 text-taupe" />
          <input
            placeholder="Search clients by name, email or phone..."
            className="bg-transparent outline-none text-sm w-full placeholder:text-taupe/40"
          />
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-borderSoft rounded-xl text-sm font-medium text-cocoa hover:bg-linen/50 transition-colors">
            <Filter className="w-4 h-4 text-taupe" />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-borderSoft rounded-xl text-sm font-medium text-cocoa hover:bg-linen/50 transition-colors">
            <Download className="w-4 h-4 text-taupe" />
            Export
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-pearl border border-borderSoft rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-taupe/30 scrollbar-track-transparent">
          <table className="w-full text-sm text-left border-collapse min-w-max md:min-w-0">
            <thead className="bg-linen/50 text-[10px] font-black uppercase tracking-widest text-taupe border-b border-borderSoft sticky top-0">
              <tr>
                <th className="px-4 md:px-6 py-4">Client</th>
                <th className="px-4 md:px-6 py-4">Contact</th>
                <th className="px-4 md:px-6 py-4 text-center">Visits</th>
                <th className="px-4 md:px-6 py-4">Total Spent</th>
                <th className="px-4 md:px-6 py-4 hidden lg:table-cell">Last Visit</th>
                <th className="px-4 md:px-6 py-4 hidden xl:table-cell">Membership</th>
                <th className="px-4 md:px-6 py-4">Rating</th>
                <th className="px-4 md:px-6 py-4 w-10"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-borderSoft">
              {clients.map((c, i) => (
                <tr key={i} className="hover:bg-linen/20 transition-colors group">
                  <td className="px-4 md:px-6 py-4">
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-champagne flex items-center justify-center font-bold text-xs text-cocoa border border-borderSoft shadow-sm flex-shrink-0">
                        {c.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-cocoa group-hover:text-gold transition-colors text-sm md:text-base truncate">{c.name}</p>
                        {c.note && (<p className="text-[11px] text-taupe italic line-clamp-1 hidden sm:block">{c.note}</p>)}
                      </div>
                    </div>
                  </td>

                  <td className="px-4 md:px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-taupe truncate">
                        <Mail className="w-3 h-3 opacity-60 flex-shrink-0" /> <span className="hidden md:inline">{c.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-taupe">
                        <Phone className="w-3 h-3 opacity-60 flex-shrink-0" /> {c.phone.slice(-4)}
                      </div>
                    </div>
                  </td>

                  <td className="px-4 md:px-6 py-4 text-center font-medium text-cocoa">
                    {c.visits}
                  </td>

                  <td className="px-4 md:px-6 py-4">
                    <span className="font-bold text-cocoa text-sm md:text-base">
                      ₹{(c.spent / 100).toLocaleString('en-IN')}
                    </span>
                  </td>

                  <td className="px-4 md:px-6 py-4 text-taupe font-medium hidden lg:table-cell">
                    {c.lastVisit}
                  </td>

                  <td className="px-4 md:px-6 py-4 hidden xl:table-cell">
                    {c.membership ? (
                      <span className={`px-2 md:px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm inline-block ${
                        c.membership === 'Gold'
                          ? 'bg-gold text-pearl'
                          : c.membership === 'Silver'
                          ? 'bg-taupe text-pearl'
                          : 'bg-cocoa text-pearl'
                      }`}>
                        {c.membership}
                      </span>
                    ) : (
                      <span className="text-taupe opacity-30">—</span>
                    )}
                  </td>

                  <td className="px-4 md:px-6 py-4">
                    <div className="flex items-center gap-1 font-bold text-cocoa">
                      <Star className="w-3.5 h-3.5 text-gold fill-current" />
                      <span className="hidden sm:inline">{c.rating.toFixed(1)}</span>
                    </div>
                  </td>

                  <td className="px-2 md:px-4">
                    <button className="p-2 hover:bg-linen rounded-lg transition-colors text-taupe">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FOOTER PAGINATION (Responsive) */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-2">
        <p className="text-xs text-taupe">Showing 6 of 1,284 clients</p>
        <div className="flex gap-1 md:gap-2 overflow-x-auto">
           <button className="px-2 md:px-3 py-1 border border-borderSoft rounded-lg text-xs disabled:opacity-50">Prev</button>
           <button className="px-2 md:px-3 py-1 bg-gold text-pearl rounded-lg text-xs font-bold">1</button>
           <button className="px-2 md:px-3 py-1 border border-borderSoft rounded-lg text-xs">2</button>
           <button className="px-2 md:px-3 py-1 border border-borderSoft rounded-lg text-xs">Next</button>
        </div>
      </div>

      {/* THE SIDE-DRAWER FORM */}
      <AddClientForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
      />
    </div>
  );
}

/* ================= STAT CARD ================= */
function StatCard({ title, value, icon: Icon }: StatCardProps) {
  return (
    <div className="bg-pearl border border-borderSoft rounded-2xl p-5 shadow-card hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-linen/50">
          <Icon className="w-5 h-5 text-gold" />
        </div>
        <div>
          <p className="text-2xl font-bold text-cocoa tracking-tight">{value}</p>
          <p className="text-[10px] font-black uppercase tracking-widest text-taupe mt-0.5">{title}</p>
        </div>
      </div>
    </div>
  );
}