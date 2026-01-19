'use client';

import { useState } from 'react';
import {
  Save,
  Plus,
  Store,
  Clock,
  CreditCard,
  Users,
  MapPin,
} from 'lucide-react';
import AddBranchForm from './addbranch';

/* ================= TYPES ================= */

type WorkingDay = {
  day: string;
  enabled: boolean;
  start: string;
  end: string;
};

type Branch = {
  id: number;
  name: string;
  address: string;
  phone: string;
  active: boolean;
};

/* ================= PAGE ================= */

export default function SettingsPage() {
  const [isAddBranchOpen, setAddBranchOpen] = useState(false);

  const [workingHours] = useState<WorkingDay[]>([
    { day: 'Monday', enabled: true, start: '09:00 AM', end: '08:00 PM' },
    { day: 'Tuesday', enabled: true, start: '09:00 AM', end: '08:00 PM' },
    { day: 'Wednesday', enabled: false, start: '09:00 AM', end: '08:00 PM' },
    { day: 'Thursday', enabled: false, start: '09:00 AM', end: '09:00 PM' },
    { day: 'Friday', enabled: false, start: '09:00 AM', end: '09:00 PM' },
    { day: 'Saturday', enabled: false, start: '10:00 AM', end: '06:00 PM' },
    { day: 'Sunday', enabled: false, start: '10:00 AM', end: '04:00 PM' },
  ]);

  const [branches] = useState<Branch[]>([
    {
      id: 1,
      name: 'Downtown Spa',
      address: 'MG Road, Suite 100, Bengaluru, Karnataka 560001',
      phone: '+91 98765 43210',
      active: true,
    },
    {
      id: 2,
      name: 'Westside Wellness',
      address: 'Linking Road, Bandra, Mumbai, Maharashtra 400050',
      phone: '+91 98765 43211',
      active: true,
    },
    {
      id: 3,
      name: 'Harbor View Spa',
      address: 'Connaught Place, New Delhi, Delhi 110001',
      phone: '+91 98765 43212',
      active: false,
    },
  ]);

  const inputClass =
    'w-full bg-linen border border-borderSoft rounded-xl px-4 py-2.5 text-sm text-cocoa focus:outline-none focus:ring-1 focus:ring-gold';

  return (
    <>
      <div className="space-y-10 text-cocoa">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-serif font-bold">Settings</h1>
        <p className="text-sm text-taupe mt-1">
          Configure your spa preferences and business settings
        </p>
      </div>

      {/* SALON PROFILE */}
      <section className="bg-pearl border border-borderSoft rounded-2xl shadow-card p-6">
        <div className="flex justify-between mb-6">
          <div className="flex gap-3">
            <Store className="text-gold mt-0.5" />
            <div>
              <h2 className="font-bold">Salon Profile</h2>
              <p className="text-sm text-taupe">
                Basic information about your spa business
              </p>
            </div>
          </div>
          <button className="bg-gold hover:bg-goldDark text-pearl px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-soft">
            <Save size={14} /> Save Changes
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <input className={inputClass} defaultValue="Cut Point" />
          <input className={inputClass} defaultValue="hello@cutpoint.in" />
          <input className={inputClass} defaultValue="+91 98765 43210" />
          <input className={inputClass} defaultValue="www.cutpoint.in" />
          <input
            className={`${inputClass} md:col-span-2`}
            defaultValue="MG Road, Suite 100, Bengaluru, Karnataka 560001"
          />
        </div>
      </section>

      {/* WORKING HOURS */}
      <section className="bg-pearl border border-borderSoft rounded-2xl shadow-card p-6">
        <div className="flex gap-3 mb-6">
          <Clock className="text-gold mt-0.5" />
          <div>
            <h2 className="font-bold">Working Hours</h2>
            <p className="text-sm text-taupe">Set your spa operating hours</p>
          </div>
        </div>

        <div className="space-y-3">
          {workingHours.map((d) => (
            <div
              key={d.day}
              className="flex justify-between items-center border border-borderSoft rounded-xl px-4 py-3 bg-linen/50"
            >
              <span className="font-medium text-sm">{d.day}</span>
              <span className="text-sm text-taupe">
                {d.start} to {d.end}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* PAYMENT + ROLES */}
      <div className="grid xl:grid-cols-2 gap-6">
        <section className="bg-pearl border border-borderSoft rounded-2xl shadow-card p-6">
          <div className="flex gap-3 mb-6">
            <CreditCard className="text-gold mt-0.5" />
            <div>
              <h2 className="font-bold">Payment Settings</h2>
              <p className="text-sm text-taupe">
                Configure payment methods and taxes
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-taupe">
            <p>Credit Cards: Visa, Mastercard, Amex</p>
            <p>Cash Payments</p>
            <p>Digital Wallets</p>
            <p>
              Sales Tax Rate:{' '}
              <span className="font-bold text-cocoa">8.875%</span>
            </p>
          </div>
        </section>

        <section className="bg-pearl border border-borderSoft rounded-2xl shadow-card p-6">
          <div className="flex gap-3 mb-6">
            <Users className="text-gold mt-0.5" />
            <div>
              <h2 className="font-bold">User Roles</h2>
              <p className="text-sm text-taupe">
                Manage access levels for your team
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            {[
              'Owner – Full access',
              'Manager – Appointments, Inventory',
              'Therapist – View appointments',
              'Receptionist – Clients & bookings',
            ].map((role) => (
              <div
                key={role}
                className="border border-borderSoft rounded-xl px-4 py-3 bg-linen/40"
              >
                {role}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* BRANCH MANAGEMENT */}
      <section className="bg-pearl border border-borderSoft rounded-2xl shadow-card p-6">
        <div className="flex justify-between mb-6">
          <div className="flex gap-3">
            <MapPin className="text-gold mt-0.5" />
            <div>
              <h2 className="font-bold">Branch Management</h2>
              <p className="text-sm text-taupe">Manage your spa locations</p>
            </div>
          </div>
          <button
            onClick={() => setAddBranchOpen(true)}
            className="bg-gold hover:bg-goldDark text-pearl px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-soft"
          >
            <Plus size={14} /> Add Branch
          </button>
        </div>

        <div className="grid xl:grid-cols-3 gap-4">
          {branches.map((b) => (
            <div
              key={b.id}
              className="border border-borderSoft rounded-2xl p-4 bg-linen/40"
            >
              <div className="flex justify-between mb-2">
                <b className="text-sm">{b.name}</b>
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                    b.active
                      ? 'bg-champagne text-cocoa'
                      : 'bg-rose text-taupe'
                  }`}
                >
                  {b.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-xs text-taupe">{b.address}</p>
              <p className="text-xs text-taupe">{b.phone}</p>
            </div>
          ))}
        </div>
      </section>

      <AddBranchForm
        isOpen={isAddBranchOpen}
        onClose={() => setAddBranchOpen(false)}
      />
      </div>
    </>
  );
}
