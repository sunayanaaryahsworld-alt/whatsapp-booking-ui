'use client';

import React, { ElementType, JSX } from 'react';
import {
  Gift,
  Crown,
  TrendingUp,
  Ticket,
  Sparkles,
  Copy,
} from 'lucide-react';

/* ================= TYPES ================= */
type Stat = {
  title: string;
  value: string;
  icon: ElementType;
};

type Plan = {
  name: string;
  price: string;
  perks: string[];
  members: number;
  highlight?: boolean;
};

type Offer = {
  title: string;
  description: string;
  code: string;
  usage: number;
  total: number;
  expiry: string;
  status: 'Active' | 'Expired';
};

/* ================= DATA ================= */
const stats: Stat[] = [
  { title: 'Active Offers', value: '3', icon: Ticket },
  { title: 'Members', value: '279', icon: Crown },
  { title: 'Revenue', value: '₹99,450', icon: TrendingUp },
  { title: 'Redeemed', value: '262', icon: Gift },
];

const plans: Plan[] = [
  {
    name: 'Silver',
    price: '₹3,999',
    perks: [
      '10% off all services',
      'Priority booking',
      '1 free drink per visit',
    ],
    members: 156,
  },
  {
    name: 'Gold',
    price: '₹7,999',
    perks: [
      '15% off all services',
      'Priority booking',
      '1 free service monthly',
      '+1 more',
    ],
    members: 89,
    highlight: true,
  },
  {
    name: 'Platinum',
    price: '₹15,999',
    perks: [
      '20% off all services',
      'VIP booking',
      '2 free services monthly',
      '+2 more',
    ],
    members: 34,
  },
];

const offers: Offer[] = [
  {
    title: 'New Year Special',
    description: '20% off all massage services',
    code: 'NEWYEAR24',
    usage: 45,
    total: 100,
    expiry: '1/31/2024',
    status: 'Active',
  },
  {
    title: 'First Visit Discount',
    description: '$15 off your first appointment',
    code: 'WELCOME15',
    usage: 0,
    total: 100,
    expiry: '—',
    status: 'Active',
  },
  {
    title: 'Couples Package Deal',
    description: 'Book couples massage, get 30% off',
    code: 'COUPLES30',
    usage: 22,
    total: 50,
    expiry: '2/14/2024',
    status: 'Active',
  },
  {
    title: 'Holiday Bonus',
    description: 'Free hot stone upgrade',
    code: 'HOLIDAYFREE',
    usage: 67,
    total: 100,
    expiry: '1/15/2024',
    status: 'Expired',
  },
];

/* ================= PAGE ================= */
export default function OffersPage(): JSX.Element {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-serif font-bold text-cocoa">Offers & Memberships</h1>
          <p className="text-sm text-taupe">Manage promotions and loyalty programs</p>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-lg bg-champagne text-cocoa text-sm font-semibold">New Membership</button>
          <button className="px-4 py-2 rounded-lg bg-gold text-pearl text-sm font-semibold">Create Offer</button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* MEMBERSHIP PLANS */}
      <section>
        <h2 className="font-serif font-bold text-lg text-cocoa mb-4">Membership Plans</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div key={i} className={`rounded-2xl border p-6 bg-linen ${p.highlight ? 'border-gold bg-linen/80' : 'border-borderSoft'}`}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-cocoa">{p.name}</h3>
                {p.highlight && <Sparkles className="w-4 h-4 text-gold" />}
              </div>

              <p className="text-2xl font-bold text-cocoa">{p.price}<span className="text-sm text-taupe"> /month</span></p>

              <ul className="mt-4 space-y-2 text-sm text-taupe">{p.perks.map((perk, idx) => (<li key={idx}>• {perk}</li>))}</ul>

              <div className="mt-4 text-xs text-taupe">{p.members} active members</div>

              <button className="mt-4 w-full py-2 rounded-lg border border-borderSoft text-sm font-semibold hover:bg-linen">Edit Plan</button>
            </div>
          ))}
        </div>
      </section>

      {/* PROMOTIONAL OFFERS */}
      <section>
        <h2 className="font-serif font-bold text-lg text-cocoa mb-4">Promotional Offers</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {offers.map((o, i) => {
            const percent =
              o.total > 0 ? Math.round((o.usage / o.total) * 100) : 0;

            return (
              <div key={i} className="bg-pearl border border-borderSoft rounded-2xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-cocoa">{o.title}{' '}
                      <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${o.status === 'Active' ? 'bg-gold text-pearl' : 'bg-linen text-taupe'}`}>{o.status}</span>
                    </h3>
                    <p className="text-sm text-taupe">{o.description}</p>
                  </div>

                  <Ticket className="w-5 h-5 text-gold" />
                </div>

                <div className="mt-4 flex items-center justify-between bg-linen rounded-lg px-4 py-2 text-sm font-mono">
                  {o.code}
                  <Copy className="w-4 h-4 cursor-pointer text-taupe" />
                </div>

                {o.total > 0 && (
                  <>
                    <div className="mt-4 text-xs text-taupe flex justify-between"><span>Usage: {o.usage}/{o.total}</span><span>{percent}%</span></div>

                    <div className="mt-2 h-2 rounded-full bg-linen">
                      <div className="h-full rounded-full bg-gold" style={{ width: `${percent}%` }} />
                    </div>
                  </>
                )}

                <div className="mt-3 text-xs text-taupe">Expires: {o.expiry}</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ================= STAT CARD ================= */
function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: ElementType;
}): JSX.Element {
  return (
    <div className="bg-pearl border border-borderSoft rounded-xl p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-linen">
          <Icon className="w-4 h-4 text-taupe" />
        </div>
        <div>
          <p className="text-lg font-bold text-cocoa">{value}</p>
          <p className="text-xs text-taupe">{title}</p>
        </div>
      </div>
    </div>
  );
}
