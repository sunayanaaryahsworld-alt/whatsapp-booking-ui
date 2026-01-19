'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings, LogOut, LayoutDashboard, Calendar, Users, Scissors, UserCog, BarChart3, Package, Tag, Star, Bell, Menu, X } from 'lucide-react';

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Navigation Items with Icons for a richer sidebar 
  const navItems = [
    { label: 'Dashboard', href: '/owner/dashboard', icon: LayoutDashboard },
    { label: 'Appointments', href: '/owner/appointments', icon: Calendar },
    { label: 'Clients', href: '/owner/clients', icon: Users },
    { label: 'Services', href: '/owner/services', icon: Scissors },
    { label: 'Staff', href: '/owner/staff', icon: UserCog },
    { label: 'Receptionist', href: '/owner/receptionist', icon: UserCog },
    { label: 'Revenue & Reports', href: '/owner/reports', icon: BarChart3 },
    { label: 'Inventory', href: '/owner/inventory', icon: Package },
    { label: 'Offers & Memberships', href: '/owner/offers', icon: Tag },
    { label: 'Reviews', href: '/owner/reviews', icon: Star },
    { label: 'Notifications', href: '/owner/notifications', icon: Bell },
  ];

  return (
    <div className="flex min-h-screen bg-sand font-sans text-cocoa">

      {/* ================= COLLAPSIBLE SIDEBAR (HOVER EFFECT - PRODUCTION READY) ================= */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen md:h-screen bg-pearl border-r border-borderSoft hidden md:flex flex-col transition-all duration-300 ease-in-out ${
        sidebarOpen ? 'w-64' : 'w-20'
      } group hover:w-64 rounded-0 shadow-sm z-50`}>
        
        {/* HEADER SPACE MATCHING */}
        <div className="h-16 flex items-center px-6 border-b border-borderSoft/50 flex-shrink-0">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-taupe whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Owner Panel
          </span>
        </div>

        {/* NAVIGATION LIST - WITH SCROLLBAR */}
        <nav className="flex-1 overflow-y-auto overscroll-contain py-4 px-3 space-y-1 scroll-smooth scrollbar-thin scrollbar-thumb-taupe/30 scrollbar-track-transparent hover:scrollbar-thumb-taupe/50">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group/item whitespace-nowrap overflow-hidden ${
                  isActive
                    ? 'bg-cocoa text-pearl font-bold shadow-md'
                    : 'text-taupe hover:bg-linen hover:text-cocoa'
                }`}
                title={item.label}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 transition-colors ${isActive ? 'text-gold' : 'text-taupe group-hover/item:text-gold'}`} />
                <span className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* FOOTER ACTIONS - FIXED AT BOTTOM */}
        <div className="p-4 border-t border-borderSoft space-y-1 bg-pearl flex-shrink-0">
          <Link 
            href="/owner/setting" 
            className="flex items-center px-4 py-2.5 text-xs font-bold text-taupe hover:text-cocoa hover:bg-linen rounded-lg transition-colors uppercase tracking-wider whitespace-nowrap overflow-hidden" 
            title="Settings"
          >
            <Settings className="w-4 h-4 mr-3 flex-shrink-0" />
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Settings</span>
          </Link>
          <button 
            className="flex items-center w-full px-4 py-2.5 text-xs font-bold text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors uppercase tracking-wider whitespace-nowrap overflow-hidden" 
            title="Logout"
          >
            <LogOut className="w-4 h-4 mr-3 flex-shrink-0" />
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Logout</span>
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT WRAPPER ================= */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* MAIN CONTENT - NO BREAKING HEADER */}
        <main className="flex-1 overflow-y-auto overscroll-contain p-6 lg:p-8">
          {children}
        </main>
      </div>

    </div>
  );
}