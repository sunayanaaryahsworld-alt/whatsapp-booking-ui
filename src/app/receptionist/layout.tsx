'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, LayoutDashboard, Calendar, Users, Scissors, UserCog, 
  BarChart3, Package, Tag, Menu, ChevronLeft, ChevronRight, X,
  ReceiptText, UserPlus, Settings 
} from 'lucide-react';
import LogoFile from './logo.png';

const springTransition = { type: 'spring', stiffness: 200, damping: 22 };

const SerenityLogo = ({ className }: { className?: string }) => (
  <div className={`${className} relative`}>
    <Image 
      src={LogoFile}
      alt="Serenity Logo"
      fill
      className="object-contain"
      priority
    />
  </div>
);

export default function ReceptionistLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => { setIsMobileOpen(false); }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('auth_token'); 
    sessionStorage.clear();
    router.push('/login'); 
  };

  const navItems = [
    { label: 'Dashboard', href: '/receptionist/dashboard', icon: LayoutDashboard },
    { label: 'Quick Walk-in', href: '/receptionist/walk-in', icon: UserPlus },
    { label: 'Appointments', href: '/receptionist/appointments', icon: Calendar },
    { label: 'Billing & POS', href: '/receptionist/billing', icon: ReceiptText },
    { label: 'Clients', href: '/receptionist/clients', icon: Users },
    { label: 'Services', href: '/receptionist/services', icon: Scissors },
    { label: 'Staff', href: '/receptionist/staff', icon: UserCog },
    { label: 'Inventory', href: '/receptionist/inventory', icon: Package },
    { label: 'Revenue & Reports', href: '/receptionist/reports', icon: BarChart3 },
    { label: 'Offers & Memberships', href: '/receptionist/offers', icon: Tag },
    { label: 'Settings', href: '/receptionist/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#F4EDDB] font-sans overflow-hidden flex-col lg:flex-row text-[#4A3F35]"> 
      
      {/* MOBILE HEADER - Using the Muted Gold from the dashboard */}
      <header className="lg:hidden h-20 bg-[#D1B04B] flex items-center justify-between px-6 z-[100] shadow-lg shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center overflow-hidden p-1">
             <SerenityLogo className="w-full h-full" />
          </div>
          <h1 className="text-white font-bold text-lg tracking-tight">Serenity</h1>
        </div>
        <button 
          onClick={() => setIsMobileOpen(true)} 
          className="p-2 text-white hover:bg-black/10 rounded-xl transition-colors"
        >
          <Menu size={28} />
        </button>
      </header>

      {/* MOBILE SIDEBAR OVERLAY */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
              onClick={() => setIsMobileOpen(false)} 
              className="fixed inset-0 bg-[#4A3F35]/40 backdrop-blur-sm z-[150] lg:hidden" 
            />
            <motion.aside 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} 
              transition={springTransition} 
              className="fixed inset-y-0 left-0 w-[280px] bg-white z-[200] flex flex-col lg:hidden shadow-2xl"
            >
              <div className="p-6 flex justify-between items-center border-b border-[#F4EDDB]">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#D1B04B]">Menu</span>
                <button onClick={() => setIsMobileOpen(false)} className="p-2 text-[#4A3F35] hover:bg-[#F4EDDB] rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto bg-white">
                <SidebarContent navItems={navItems} pathname={pathname} isCollapsed={false} handleLogout={handleLogout} />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* DESKTOP SIDEBAR - Matches the lighter side panel feel */}
      <motion.aside 
        animate={{ width: isCollapsed ? '100px' : '280px' }}
        transition={springTransition}
        className="hidden lg:flex flex-col bg-white h-full z-50 overflow-hidden border-r border-[#E8DCC4] shrink-0"
      >
        <SidebarContent 
          navItems={navItems} 
          pathname={pathname} 
          isCollapsed={isCollapsed} 
          setIsCollapsed={setIsCollapsed} 
          handleLogout={handleLogout} 
        />
      </motion.aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 relative overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-[#F4EDDB]">
          <motion.div 
            key={pathname} 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="p-5 md:p-8 lg:p-10 max-w-[1400px] mx-auto w-full"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ navItems, pathname, isCollapsed, setIsCollapsed, handleLogout }: any) {
  return (
    <div className="flex flex-col h-full py-8">
      {/* BRAND HEADER - Logo box matches the Dashboard Gold theme */}
      <div className={`hidden lg:block mb-8 px-6 ${isCollapsed ? 'flex justify-center' : ''}`}>
        <div className={`bg-[#D1B04B] rounded-2xl p-4 flex items-center transition-all ${isCollapsed ? 'w-16 h-16 justify-center' : 'w-full space-x-3 shadow-md'}`}>
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-1">
             <SerenityLogo className="w-full h-full" />
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden whitespace-nowrap text-white">
              <h2 className="font-bold text-lg leading-tight">Serenity</h2>
              <p className="text-white/80 text-[10px] font-bold uppercase tracking-tighter">Wellness Studio</p>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 space-y-1 no-scrollbar">
        {navItems.map((item: any) => (
          <NavItem key={item.href} item={item} pathname={pathname} isCollapsed={isCollapsed} />
        ))}
      </nav>

      {/* FOOTER ACTIONS */}
      <div className="px-4 mt-6 space-y-2">
        <button 
          onClick={handleLogout} 
          className={`group flex items-center w-full rounded-xl transition-all duration-300 ${isCollapsed ? 'justify-center p-4 bg-red-50 text-red-600 hover:bg-red-500 hover:text-white' : 'px-5 py-3 text-xs font-bold text-[#4A3F35] hover:bg-[#F4EDDB]'}`}
        >
          <LogOut size={18} className="shrink-0" />
          {!isCollapsed && <span className="ml-3 uppercase tracking-wider">Sign Out</span>}
        </button>

        {setIsCollapsed && (
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="hidden lg:flex w-full items-center justify-center p-3 rounded-xl bg-[#F4EDDB]/50 text-[#4A3F35] hover:bg-[#E8DCC4] border border-[#E8DCC4] transition-colors"
          >
            {isCollapsed ? <ChevronRight size={18} /> : <div className="flex items-center text-[9px] font-black uppercase tracking-tight"><ChevronLeft size={16} className="mr-1"/> <span>Collapse</span> </div>}
          </button>
        )}
      </div>
    </div>
  );
}

function NavItem({ item, pathname, isCollapsed }: { item: any, pathname: string, isCollapsed: boolean }) {
  const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
  const Icon = item.icon;

  return (
    <Link href={item.href} className="block group outline-none">
      <div className={`flex items-center rounded-xl transition-all duration-200 relative 
        ${isActive ? 'bg-[#D1B04B] text-white shadow-md' : 'hover:bg-[#F4EDDB] text-[#8E8477]'} 
        ${isCollapsed ? 'justify-center p-4' : 'px-5 py-3'}
      `}>
        <Icon className={`transition-colors duration-200 ${isCollapsed ? 'w-6 h-6' : 'w-5 h-5 mr-3'} shrink-0 
          ${isActive ? 'text-white' : 'text-[#D1B04B] opacity-70 group-hover:opacity-100'}
        `} />
        {!isCollapsed && (
          <span className={`text-[13px] font-bold tracking-tight
            ${isActive ? 'text-white' : 'text-[#4A3F35]'}
          `}>
            {item.label}
          </span>
        )}
      </div>
    </Link>
  );
}