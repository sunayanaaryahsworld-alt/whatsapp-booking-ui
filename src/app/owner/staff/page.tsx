'use client';

import { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Clock, 
  Star, 
  MoreHorizontal, 
  Plus,
  Users,
  UserCheck,
  IndianRupee
} from 'lucide-react';
import StaffForm from './form';

/* ================= DATA (INDIAN CONTEXT) ================= */
const STAFF_DATA = [
  { 
    id: 1, 
    name: "Priya Sharma", 
    role: "Senior Therapist", 
    status: "Active", 
    email: "priya.s@cutpoint.in", 
    phone: "+91 98765 43210", 
    hours: "Mon-Fri, 10AM-7PM", 
    rating: 4.9, 
    reviews: 142, 
    appointmentsDone: 32, 
    appointmentsTotal: 35, 
    revenue: "₹45,250", 
    commission: "₹9,050",
    initials: "PS" 
  },
  { 
    id: 2, 
    name: "Rahul Verma", 
    role: "Hair Stylist", 
    status: "Active", 
    email: "rahul.v@cutpoint.in", 
    phone: "+91 98989 12345", 
    hours: "Tue-Sun, 11AM-8PM", 
    rating: 4.8, 
    reviews: 98, 
    appointmentsDone: 28, 
    appointmentsTotal: 30, 
    revenue: "₹38,600", 
    commission: "₹7,720",
    initials: "RV" 
  },
  { 
    id: 3, 
    name: "Ananya Gupta", 
    role: "Aesthetician", 
    status: "Active", 
    email: "ananya.g@cutpoint.in", 
    phone: "+91 91234 56789", 
    hours: "Mon-Sat, 9AM-6PM", 
    rating: 4.7, 
    reviews: 85, 
    appointmentsDone: 22, 
    appointmentsTotal: 25, 
    revenue: "₹32,100", 
    commission: "₹6,420",
    initials: "AG" 
  },
  { 
    id: 4, 
    name: "Vikram Singh", 
    role: "Massage Therapist", 
    status: "On Leave", 
    email: "vikram.s@cutpoint.in", 
    phone: "+91 99887 77665", 
    hours: "Wed-Sun, 12PM-9PM", 
    rating: 4.6, 
    reviews: 72, 
    appointmentsDone: 18, 
    appointmentsTotal: 28, 
    revenue: "₹28,500", 
    commission: "₹5,700",
    initials: "VS" 
  },
];

/* ================= PAGE COMPONENT ================= */
export default function StaffPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="space-y-8 font-sans text-cocoa">
      
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-serif text-cocoa">Staff Management</h1>
          <p className="text-sm text-taupe mt-1">Manage your team and track performance</p>
        </div>
        
        {/* BUTTON GROUP */}
        <div className="flex gap-3">
            {/* Add Staff Button */}
            <button 
              onClick={() => setIsFormOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gold text-pearl rounded-xl font-bold text-sm shadow-soft hover:bg-goldDark transition-all active:scale-95 hover:-translate-y-0.5"
            >
              <Plus className="w-4 h-4" /> Add Staff Member
            </button>
        </div>
      </div>

      {/* KPI GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <KpiCard title="Total Staff" value="12" icon={Users} />
        <KpiCard title="Active Today" value="8" icon={UserCheck} iconColor="text-green-600" bgIcon="bg-green-50" />
        <KpiCard title="Avg Rating" value="4.8" icon={Star} iconColor="text-gold" bgIcon="bg-yellow-50" />
        <KpiCard title="Total Commission" value="₹42.5k" icon={IndianRupee} iconColor="text-cocoa" bgIcon="bg-sand" />
      </div>

      {/* STAFF LIST */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-10">
        {STAFF_DATA.map((staff) => (
          <StaffCard key={staff.id} staff={staff} />
        ))}
      </div>

      {/* SLIDE-OUT FORMS */}
      <StaffForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
      />

    </div>
  );
}

/* ================= SUB-COMPONENTS ================= */

function KpiCard({ title, value, icon: Icon, iconColor = "text-taupe", bgIcon = "bg-linen" }: any) {
  return (
    <div className="bg-pearl rounded-xl p-6 border border-borderSoft shadow-sm hover:shadow-card transition-shadow flex items-start justify-between">
      <div>
        <p className="text-[10px] font-bold text-taupe uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-cocoa">{value}</h3>
      </div>
      <div className={`p-2.5 rounded-lg ${bgIcon} ${iconColor}`}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
  );
}

function StaffCard({ staff }: { staff: typeof STAFF_DATA[0] }) {
  const progressPercent = (staff.appointmentsDone / staff.appointmentsTotal) * 100;
  const isActive = staff.status === "Active";

  return (
    <div className="bg-pearl border border-borderSoft rounded-2xl p-6 shadow-card hover:shadow-soft transition-all group relative">
      
      {/* Menu Button */}
      <button className="absolute top-6 right-6 text-taupe hover:text-cocoa transition-colors">
        <MoreHorizontal className="w-5 h-5" />
      </button>

      {/* Card Header */}
      <div className="flex gap-5 mb-6">
        <div className="w-14 h-14 rounded-full bg-sand border border-borderSoft flex items-center justify-center text-sm font-bold text-cocoa shadow-inner">
          {staff.initials}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-cocoa text-lg">{staff.name}</h3>
            <span className={`px-2 py-[2px] rounded text-[9px] font-bold uppercase tracking-wider border ${
              isActive 
                ? 'bg-[#E9F5EB] text-[#4A7A55] border-[#D1E6D5]' 
                : 'bg-[#FFF4E5] text-[#B07428] border-[#FFE0B2]'
            }`}>
              {staff.status}
            </span>
          </div>
          <p className="text-xs text-taupe font-medium">{staff.role}</p>
        </div>
      </div>

      {/* Details */}
      <div className="grid gap-2 mb-6 pb-6 border-b border-borderSoft/60">
        <div className="flex items-center gap-3 text-xs text-taupe hover:text-cocoa transition-colors cursor-pointer">
          <Mail className="w-3.5 h-3.5 opacity-70" /> {staff.email}
        </div>
        <div className="flex items-center gap-3 text-xs text-taupe hover:text-cocoa transition-colors cursor-pointer">
          <Phone className="w-3.5 h-3.5 opacity-70" /> {staff.phone}
        </div>
        <div className="flex items-center gap-3 text-xs text-taupe">
          <Clock className="w-3.5 h-3.5 opacity-70" /> {staff.hours}
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-4">
        <div className="flex items-center gap-1.5">
          <Star className="w-4 h-4 text-gold fill-current" />
          <span className="font-bold text-cocoa text-sm">{staff.rating}</span>
          <span className="text-xs text-taupe opacity-80">({staff.reviews} reviews)</span>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-[11px] mb-2">
            <span className="text-taupe font-bold tracking-wide">APPOINTMENTS: {staff.appointmentsDone}/{staff.appointmentsTotal}</span>
            <span className="font-bold text-cocoa">{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-1.5 w-full bg-linen rounded-full overflow-hidden border border-borderSoft/50">
            <div 
              className="h-full bg-goldDark rounded-full transition-all duration-1000" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Financials (Indian Rupee) */}
        <div className="flex justify-between items-end pt-2">
          <div>
            <p className="text-[9px] font-bold uppercase text-taupe tracking-widest mb-0.5">Revenue</p>
            <p className="text-sm font-bold text-cocoa">{staff.revenue}</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-bold uppercase text-taupe tracking-widest mb-0.5">Commission</p>
            <p className="text-sm font-bold text-[#5F8D68]">{staff.commission}</p>
          </div>
        </div>

      </div>
    </div>
  );
}