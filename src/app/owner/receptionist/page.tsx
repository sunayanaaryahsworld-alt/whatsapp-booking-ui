'use client';

import { useState } from 'react';
import {
    Search,
    Plus,
    MapPin,
    Phone,
    Mail,
    Clock,
    MoreVertical,
    CheckCircle2,
    XCircle,
    Filter,
    User
} from 'lucide-react';
import ReceptionistForm from './form';

/* ================= DATA ================= */
const RECEPTIONISTS = [
    {
        id: 1,
        name: 'Aditi Rao',
        branch: 'Downtown Spa',
        status: 'On Shift',
        shift: 'Morning (9AM - 5PM)',
        contact: { email: 'aditi.r@cutpoint.in', phone: '+91 98765 43210' },
        checkIn: '08:55 AM',
        performance: '98%',
        avatarColor: 'bg-gold',
    },
    {
        id: 2,
        name: 'Sneha Patel',
        branch: 'Westside Wellness',
        status: 'Off Duty',
        shift: 'Evening (2PM - 10PM)',
        contact: { email: 'sneha.p@cutpoint.in', phone: '+91 91234 56780' },
        checkIn: '--:--',
        performance: '95%',
        avatarColor: 'bg-rose',
    },
    {
        id: 3,
        name: 'Pooja Singh',
        branch: 'Downtown Spa',
        status: 'On Break',
        shift: 'Full Day (9AM - 9PM)',
        contact: { email: 'pooja.s@cutpoint.in', phone: '+91 99887 76655' },
        checkIn: '09:00 AM',
        performance: '92%',
        avatarColor: 'bg-taupe',
    },
];

/* ================= PAGE COMPONENT ================= */
export default function ReceptionistPage() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Filter logic
    const filteredList = RECEPTIONISTS.filter(
        (r) =>
            r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.branch.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
          <div className="space-y-8 font-sans text-cocoa">

            {/* HEADER SECTION */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-cocoa">Reception Desk</h1>
                    <p className="text-sm text-taupe mt-1">Manage front desk staff, shifts, and access.</p>
                </div>

                <button
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 px-5 py-3 bg-gold text-pearl rounded-xl font-bold text-sm shadow-soft hover:bg-goldDark transition-all active:scale-95 hover:-translate-y-0.5"
                >
                    <Plus className="w-4 h-4" /> Add Receptionist
                </button>
            </div>

            {/* FILTERS & SEARCH */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1 flex items-center gap-2 bg-pearl border border-borderSoft rounded-xl px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-gold/20 transition-all">
                    <Search className="w-4 h-4 text-taupe" />
                    <input
                        type="text"
                        placeholder="Search by name or branch..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent outline-none text-sm w-full placeholder:text-taupe/40 text-cocoa font-medium"
                    />
                </div>

                <div className="flex gap-2">
                    <button className="px-4 py-3 bg-pearl border border-borderSoft rounded-xl text-xs font-bold text-cocoa hover:bg-linen transition-colors flex items-center gap-2 shadow-sm">
                        <Filter className="w-3.5 h-3.5" /> All Branches
                    </button>
                    <button className="px-4 py-3 bg-pearl border border-borderSoft rounded-xl text-xs font-bold text-cocoa hover:bg-linen transition-colors flex items-center gap-2 shadow-sm">
                        <Clock className="w-3.5 h-3.5" /> Active Shifts
                    </button>
                </div>
            </div>

            {/* DETAILED LIST VIEW (Alternative to Grid) */}
            <div className="bg-pearl border border-borderSoft rounded-3xl shadow-card overflow-hidden">

                {/* List Header */}
                <div className="grid grid-cols-12 gap-4 p-5 bg-linen/50 border-b border-borderSoft text-[10px] font-black uppercase tracking-widest text-taupe">
                    <div className="col-span-4 md:col-span-3">Profile</div>
                    <div className="col-span-3 md:col-span-2 hidden md:block">Branch</div>
                    <div className="col-span-4 md:col-span-3">Shift Info</div>
                    <div className="col-span-3 md:col-span-2 hidden lg:block">Status</div>
                    <div className="col-span-4 md:col-span-2 text-right">Actions</div>
                </div>

                {/* List Body */}
                <div className="divide-y divide-borderSoft">
                    {filteredList.map((staff) => (
                        <div
                            key={staff.id}
                            className="grid grid-cols-12 gap-4 p-5 items-center hover:bg-sand/20 transition-colors group"
                        >

                            {/* Profile Col */}
                            <div className="col-span-4 md:col-span-3 flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl ${staff.avatarColor} text-pearl flex items-center justify-center font-serif font-bold text-lg shadow-sm group-hover:scale-105 transition-transform`}>
                                    {staff.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-cocoa">{staff.name}</h3>
                                    <div className="flex items-center gap-2 text-[10px] text-taupe mt-1">
                                        <Mail className="w-3 h-3 opacity-60" /> {staff.contact.email}
                                    </div>
                                </div>
                            </div>

                            {/* Branch Col */}
                            <div className="col-span-3 md:col-span-2 hidden md:flex items-center gap-2 text-xs font-medium text-cocoa">
                                <div className="p-1.5 bg-linen rounded-lg text-taupe">
                                    <MapPin className="w-3.5 h-3.5" />
                                </div>
                                {staff.branch}
                            </div>

                            {/* Shift Col */}
                            <div className="col-span-4 md:col-span-3">
                                <div className="flex items-center gap-2 text-xs font-bold text-cocoa mb-1">
                                    <Clock className="w-3.5 h-3.5 text-gold" /> {staff.shift}
                                </div>
                                <p className="text-[10px] text-taupe pl-5.5">Check-in: <span className="font-mono">{staff.checkIn}</span></p>
                            </div>

                            {/* Status Col */}
                            <div className="col-span-3 md:col-span-2 hidden lg:flex items-center">
                                <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1.5 ${staff.status === 'On Shift'
                                        ? 'bg-[#E9F5EB] text-[#4A7A55] border-[#D1E6D5]'
                                        : staff.status === 'On Break'
                                            ? 'bg-[#FFF8E7] text-[#B0893F] border-[#FFE0B2]'
                                            : 'bg-linen text-taupe border-borderSoft'
                                    }`}>
                                    {staff.status === 'On Shift' ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-2 h-2 rounded-full bg-current" />}
                                    {staff.status}
                                </span>
                            </div>

                            {/* Actions Col */}
                            <div className="col-span-4 md:col-span-2 flex justify-end gap-2">
                                <button className="p-2 text-taupe hover:text-gold hover:bg-gold/10 rounded-lg transition-colors" title="Call">
                                    <Phone className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-taupe hover:text-cocoa hover:bg-linen rounded-lg transition-colors" title="Settings">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>

                        </div>
                    ))}

                    {filteredList.length === 0 && (
                        <div className="p-12 text-center text-taupe">
                            <User className="w-12 h-12 mx-auto opacity-20 mb-4" />
                            <p className="text-sm font-medium">No receptionists found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* FORM MODAL */}
            <ReceptionistForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
            />

          </div>
        </div>
    );
}
