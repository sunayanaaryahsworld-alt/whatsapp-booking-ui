// "use client";

// import { useState, useEffect, useRef } from "react";
// import Link from "next/link";
// import { useRouter, usePathname } from "next/navigation";
// import {
//   ChevronDown,
//   LogOut,
//   Bell,
//   LayoutDashboard,
//   Settings,
//   Menu,
//   X,
//   Calendar,
//   CreditCard,
//   Users,
//   TrendingUp,
// } from "lucide-react";

// /* ================= BUSINESS LINKS ================= */
// const BUSINESS_LINKS = [
//   { label: "Hair Salons", href: "/businesses/hair-salon" },
//   { label: "Skincare Studios", href: "/businesses/Skincare-Studios" },
//   { label: "Med Spas", href: "/businesses/med-spa" },
//   { label: "IV Therapy", href: "/businesses/iv-therapy" },
//   { label: "Barbershops", href: "/businesses/barbershop" },
//   { label: "Nail Salons", href: "/businesses/nail-salon" },
//   { label: "Tattoo & Piercing", href: "/businesses/tattoo-piercing" },
//   { label: "Massage Studios", href: "/businesses/massage-studio" },
//   { label: "Wellness Centers", href: "/businesses/wellness-center" },
// ];

// /* ================= FEATURE LINKS ================= */
// const FEATURE_LINKS = {
//   Scheduling: [
//     { label: "Calendar", href: "/features/calendar" },
//     { label: "Online Booking", href: "/features/Online_Booking" },
//     { label: "Waitlists", href: "/features/waitlists" },
//   ],
//   Commerce: [
//     { label: "POS System", href: "/features/POS_system" },
//     { label: "Payments", href: "/features/payments" },
//     { label: "Gift Cards", href: "/features/gift_cards" },
//   ],
//   Clients: [
//     { label: "Profiles", href: "/features/profiles" },
//     { label: "Retention AI", href: "/features/retention_ai" },
//     { label: "Memberships", href: "/features/memberships" },
//   ],
//   Marketing: [
//     { label: "Campaigns", href: "/features/campaigns" },
//     { label: "Analytics", href: "/features/analytics" },
//     { label: "Automated Flows", href: "/features/automated_flows" },
//   ],
// };

// type UserType = {
//   name: string;
//   role?: "customer" | "admin" | "employee" | "super_admin";
// };

// export default function Header() {
//   const router = useRouter();
//   const pathname = usePathname();
//   const profileRef = useRef<HTMLDivElement>(null);

//   const [user, setUser] = useState<UserType | null>(null);
//   const [profileOpen, setProfileOpen] = useState(false);
//   const [businessOpen, setBusinessOpen] = useState(false);
//   const [featuresOpen, setFeaturesOpen] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [mobileBusinessOpen, setMobileBusinessOpen] = useState(false);
//   const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);

//   /* ================= AUTH SYNC ================= */
//   const syncUser = () => {
//     try {
//       const raw = localStorage.getItem("salon_user");
//       setUser(raw ? JSON.parse(raw) : null);
//     } catch {
//       localStorage.clear();
//       setUser(null);
//     }
//   };

//   useEffect(() => {
//     syncUser();
    
//     // Listen for storage events (cross-tab sync)
//     window.addEventListener("storage", syncUser);
    
//     // Listen for custom login event (same-tab sync)
//     const handleLoginEvent = () => {
//       syncUser();
//     };
//     window.addEventListener("user-login", handleLoginEvent);

//     const closeOnOutside = (e: MouseEvent) => {
//       if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
//         setProfileOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", closeOnOutside);

//     return () => {
//       window.removeEventListener("storage", syncUser);
//       window.removeEventListener("user-login", handleLoginEvent);
//       document.removeEventListener("mousedown", closeOnOutside);
//     };
//   }, []);

//   // Check for user on pathname change (route change detection)
//   useEffect(() => {
//     syncUser();
//   }, [pathname]);

//   useEffect(() => {
//     document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
//   }, [mobileMenuOpen]);

//   const handleLogout = () => {
//     localStorage.removeItem("salon_user");
//     localStorage.removeItem("salon_token");
//     syncUser();
//     router.push("/");
//   };

//   /* ================= RENDER ================= */
//   return (
//     <header className="sticky top-0 z-[100] bg-cocoa text-linen border-b border-white/5 h-16">
//       <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-full flex items-center justify-between">

//         {/* LOGO */}
//         <Link href="/" className="flex flex-col z-10">
//           <span className="text-xl font-serif tracking-[0.2em] uppercase text-gold">
//             Cut Point
//           </span>
//           <span className="text-[7px] uppercase tracking-[0.4em] text-champagne/60">
//             Luxury Studios
//           </span>
//         </Link>

//         {/* DESKTOP NAV */}
//         <nav className="hidden lg:flex items-center gap-10 h-full">

//           <NavLink href="/" label="Home" active={pathname === "/"} />

//           {/* BUSINESSES DROPDOWN */}
//           <div
//             className="h-full"
//             onMouseEnter={() => setBusinessOpen(true)}
//             onMouseLeave={() => setBusinessOpen(false)}
//           >
//             <button className={`flex items-center gap-1.5 text-[11px] uppercase tracking-widest h-full ${businessOpen ? "text-gold" : "text-linen/80 hover:text-gold"}`}>
//               Businesses <ChevronDown size={12} />
//             </button>

//             {businessOpen && (
//               <div className="absolute top-16 left-0 w-full bg-linen/95 text-cocoa shadow-2xl">
//                 <div className="max-w-7xl mx-auto p-12 grid grid-cols-4 gap-8">
//                   <div className="col-span-3">
//                     <p className="text-[9px] uppercase tracking-[0.3em] opacity-60 mb-6">
//                       Global Solutions
//                     </p>
//                     <div className="grid grid-cols-3 gap-y-4">
//                       {BUSINESS_LINKS.map((item) => (
//                         <Link key={item.href} href={item.href} className="text-sm hover:text-gold">
//                           {item.label}
//                         </Link>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="bg-sand p-8 border border-borderSoft">
//                     <p className="font-serif italic text-lg mb-4">
//                       Elevate your studio's standard.
//                     </p>
//                     <Link href="/businesses" className="text-[9px] uppercase tracking-widest text-gold border-b border-gold">
//                       Book a Consult
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* FEATURES DROPDOWN */}
//           <div
//             className="h-full"
//             onMouseEnter={() => setFeaturesOpen(true)}
//             onMouseLeave={() => setFeaturesOpen(false)}
//           >
//             <button className={`flex items-center gap-1.5 text-[11px] uppercase tracking-widest h-full ${featuresOpen ? "text-gold" : "text-linen/80 hover:text-gold"}`}>
//               Features <ChevronDown size={12} />
//             </button>

//             {featuresOpen && (
//               <div className="absolute top-16 left-0 w-full bg-linen/95 text-cocoa shadow-2xl">
//                 <div className="max-w-7xl mx-auto p-12 grid grid-cols-4 gap-8">
//                   <FeatureColumn 
//                     title="Scheduling" 
//                     icon={<Calendar size={14} />} 
//                     items={FEATURE_LINKS.Scheduling} 
//                   />
//                   <FeatureColumn 
//                     title="Commerce" 
//                     icon={<CreditCard size={14} />} 
//                     items={FEATURE_LINKS.Commerce} 
//                   />
//                   <FeatureColumn 
//                     title="Clients" 
//                     icon={<Users size={14} />} 
//                     items={FEATURE_LINKS.Clients} 
//                   />
//                   <FeatureColumn 
//                     title="Marketing" 
//                     icon={<TrendingUp size={14} />} 
//                     items={FEATURE_LINKS.Marketing} 
//                   />
//                 </div>
//               </div>
//             )}
//           </div>

//           <NavLink href="/pricing" label="Plans & Pricing" active={pathname === "/pricing"} />
//         </nav>

//         {/* RIGHT DESKTOP */}
//         <div className="hidden lg:flex items-center gap-6">
//           {user ? (
//             <div className="flex items-center gap-4">

//               <button className="relative text-champagne/60 hover:text-gold">
//                 <Bell size={20} />
//                 <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold rounded-full" />
//               </button>

//               <div ref={profileRef} className="relative">
//                 <button
//                   onClick={() => setProfileOpen(!profileOpen)}
//                   className="flex items-center gap-3 bg-white/5 p-1 pr-3 rounded-full"
//                 >
//                   <div className="w-8 h-8 bg-gold text-cocoa rounded-full flex items-center justify-center text-xs font-bold">
//                     {user.name[0].toUpperCase()}
//                   </div>
//                   <span className="text-xs italic">{user.name}</span>
//                   <ChevronDown size={12} />
//                 </button>

//                 {profileOpen && (
//                   <div className="absolute right-0 mt-3 w-56 bg-linen shadow-xl border border-borderSoft">
//                     <Link href="/owner/dashboard" className="flex gap-3 px-5 py-3 text-xs hover:bg-sand">
//                       <LayoutDashboard size={14} /> Dashboard
//                     </Link>
//                     <Link href="/settings" className="flex gap-3 px-5 py-3 text-xs hover:bg-sand">
//                       <Settings size={14} /> Settings
//                     </Link>
//                     <button onClick={handleLogout} className="flex gap-3 px-5 py-3 text-xs text-red-600 hover:bg-red-50 w-full">
//                       <LogOut size={14} /> Logout
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           ) : (
//             <>
//               <Link href="/auth/login" className="text-xs uppercase hover:text-gold">Log in</Link>
//               <Link href="/auth/register" className="border border-gold px-6 py-2 text-xs uppercase hover:bg-gold hover:text-cocoa">
//                 Sign up
//               </Link>
//             </>
//           )}
//         </div>

//         {/* MOBILE TOGGLE */}
//         <button className="lg:hidden text-gold z-10" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//           {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>

//       {/* MOBILE MENU */}
//       {mobileMenuOpen && (
//         <div className="lg:hidden fixed inset-0 top-16 bg-[#2D1B15] p-6 overflow-y-auto">
//           <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block py-4 text-linen/80 hover:text-gold">
//             Home
//           </Link>

//           {/* MOBILE BUSINESSES ACCORDION */}
//           <div className="border-b border-white/5">
//             <button 
//               onClick={() => setMobileBusinessOpen(!mobileBusinessOpen)} 
//               className="flex justify-between w-full py-4 text-linen/80"
//             >
//               Businesses 
//               <ChevronDown size={14} className={`transition-transform ${mobileBusinessOpen ? 'rotate-180' : ''}`} />
//             </button>

//             {mobileBusinessOpen && (
//               <div className="pb-4 space-y-2">
//                 {BUSINESS_LINKS.map((item) => (
//                   <Link 
//                     key={item.href} 
//                     href={item.href} 
//                     onClick={() => setMobileMenuOpen(false)} 
//                     className="block pl-4 py-2 text-sm text-champagne/60 hover:text-gold"
//                   >
//                     {item.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* MOBILE FEATURES ACCORDION */}
//           <div className="border-b border-white/5">
//             <button 
//               onClick={() => setMobileFeaturesOpen(!mobileFeaturesOpen)} 
//               className="flex justify-between w-full py-4 text-linen/80"
//             >
//               Features 
//               <ChevronDown size={14} className={`transition-transform ${mobileFeaturesOpen ? 'rotate-180' : ''}`} />
//             </button>

//             {mobileFeaturesOpen && (
//               <div className="pb-4 space-y-4 pl-4">
//                 {Object.entries(FEATURE_LINKS).map(([title, links]) => (
//                   <div key={title}>
//                     <p className="text-[10px] uppercase tracking-widest text-gold/60 font-bold mb-2">
//                       {title}
//                     </p>
//                     <div className="space-y-2">
//                       {links.map((link) => (
//                         <Link
//                           key={`mobile-${title}-${link.label}`}
//                           href={link.href}
//                           onClick={() => setMobileMenuOpen(false)}
//                           className="block text-xs text-champagne/60 hover:text-gold"
//                         >
//                           {link.label}
//                         </Link>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="block py-4 text-linen/80 hover:text-gold">
//             Plans & Pricing
//           </Link>

//           {/* MOBILE AUTH BUTTONS */}
//           {!user && (
//             <div className="mt-6 space-y-3">
//               <Link
//                 href="/auth/login"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block py-3 text-center border border-gold/30 text-gold hover:bg-gold/10 text-xs uppercase tracking-widest rounded-sm"
//               >
//                 Log in
//               </Link>
//               <Link
//                 href="/auth/register"
//                 onClick={() => setMobileMenuOpen(false)}
//                 className="block py-3 text-center bg-gold text-cocoa hover:bg-gold/90 text-xs uppercase tracking-widest rounded-sm"
//               >
//                 Sign up
//               </Link>
//             </div>
//           )}

//           {/* MOBILE USER PROFILE */}
//           {user && (
//             <div className="mt-6 pt-6 border-t border-white/10">
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-10 h-10 bg-gold text-cocoa rounded-full flex items-center justify-center font-bold">
//                   {user.name[0].toUpperCase()}
//                 </div>
//                 <div>
//                   <p className="text-sm font-medium text-linen">{user.name}</p>
//                   <p className="text-xs text-champagne/60">{user.role || 'User'}</p>
//                 </div>
//               </div>
//               <button
//                 onClick={handleLogout}
//                 className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300"
//               >
//                 <LogOut size={14} /> Log Out
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//     </header>
//   );
// }

// /* ================= SUB COMPONENTS ================= */

// function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
//   return (
//     <Link
//       href={href}
//       className={`text-[13px] uppercase tracking-widest ${active ? "text-gold" : "text-linen/80 hover:text-gold"}`}
//     >
//       {label}
//     </Link>
//   );
// }

// function FeatureColumn({ 
//   title, 
//   icon, 
//   items 
// }: { 
//   title: string; 
//   icon?: React.ReactNode; 
//   items: { label: string; href: string }[] 
// }) {
//   return (
//     <div>
//       <h3 className="text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
//         {icon} {title}
//       </h3>
//       {items.map((item) => (
//         <Link key={`${title}-${item.label}`} href={item.href} className="block text-sm hover:text-gold mb-2">
//           {item.label}
//         </Link>
//       ))}
//     </div>
//   );
// }


"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  ChevronDown,
  LogOut,
  Bell,
  LayoutDashboard,
  Settings,
  Menu,
  X,
  Calendar,
  CreditCard,
  Users,
  TrendingUp,
} from "lucide-react";

/* ================= THEME CONSTANTS ================= */
// Background: #332D26 (Deep Espresso)
// Accent/Gold: #D1B04B 
// Text/Linen: #EDE3D2
// Branch/Pill: #453E35

const BUSINESS_LINKS = [
  { label: "Hair Salons", href: "/businesses/hair-salon" },
  { label: "Skincare Studios", href: "/businesses/Skincare-Studios" },
  { label: "Med Spas", href: "/businesses/med-spa" },
  { label: "IV Therapy", href: "/businesses/iv-therapy" },
  { label: "Barbershops", href: "/businesses/barbershop" },
  { label: "Nail Salons", href: "/businesses/nail-salon" },
  { label: "Tattoo & Piercing", href: "/businesses/tattoo-piercing" },
  { label: "Massage Studios", href: "/businesses/massage-studio" },
  { label: "Wellness Centers", href: "/businesses/wellness-center" },
];

const FEATURE_LINKS = {
  Scheduling: [
    { label: "Calendar", href: "/features/calendar" },
    { label: "Online Booking", href: "/features/Online_Booking" },
    { label: "Waitlists", href: "/features/waitlists" },
  ],
  Commerce: [
    { label: "POS System", href: "/features/POS_system" },
    { label: "Payments", href: "/features/payments" },
    { label: "Gift Cards", href: "/features/gift_cards" },
  ],
  Clients: [
    { label: "Profiles", href: "/features/profiles" },
    { label: "Retention AI", href: "/features/retention_ai" },
    { label: "Memberships", href: "/features/memberships" },
  ],
  Marketing: [
    { label: "Campaigns", href: "/features/campaigns" },
    { label: "Analytics", href: "/features/analytics" },
    { label: "Automated Flows", href: "/features/automated_flows" },
  ],
};

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const profileRef = useRef<HTMLDivElement>(null);

  const [user, setUser] = useState<{ name: string; role?: string } | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const syncUser = () => {
    try {
      const raw = localStorage.getItem("salon_user");
      setUser(raw ? JSON.parse(raw) : null);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    syncUser();
    window.addEventListener("storage", syncUser);
    const closeOnOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutside);
    return () => {
      window.removeEventListener("storage", syncUser);
      document.removeEventListener("mousedown", closeOnOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("salon_user");
    syncUser();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-[100] bg-[#332D26] text-[#EDE3D2] border-b border-white/10 h-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-full flex items-center justify-between">
        
        {/* LOGO SECTION */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#EDE3D2] rounded-md flex items-center justify-center">
             <span className="text-[#332D26] font-black text-sm">GB</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-[0.15em] uppercase text-[#D1B04B]">
              Glow Biz
            </span>
            <span className="text-[8px] uppercase tracking-[0.2em] text-[#EDE3D2]/50 leading-tight">
              Management Studio
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-7 h-full">
          <NavLink href="/" label="Home" active={pathname === "/"} />
          
          <div className="h-full relative" onMouseEnter={() => setBusinessOpen(true)} onMouseLeave={() => setBusinessOpen(false)}>
            <button className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest h-full transition-colors ${businessOpen ? "text-[#D1B04B]" : "text-[#EDE3D2]/70 hover:text-[#D1B04B]"}`}>
              Businesses <ChevronDown size={12} className="opacity-50" />
            </button>
            {businessOpen && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[600px] bg-[#EDE3D2] text-[#332D26] shadow-2xl rounded-b-xl p-8 grid grid-cols-2 gap-4 border-t-2 border-[#D1B04B]">
                {BUSINESS_LINKS.map((item) => (
                  <Link key={item.href} href={item.href} className="text-xs font-semibold hover:text-[#D1B04B] py-1">
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="h-full relative" onMouseEnter={() => setFeaturesOpen(true)} onMouseLeave={() => setFeaturesOpen(false)}>
            <button className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest h-full transition-colors ${featuresOpen ? "text-[#D1B04B]" : "text-[#EDE3D2]/70 hover:text-[#D1B04B]"}`}>
              Features <ChevronDown size={12} className="opacity-50" />
            </button>
            {featuresOpen && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[800px] bg-[#EDE3D2] text-[#332D26] shadow-2xl rounded-b-xl p-8 grid grid-cols-4 gap-8 border-t-2 border-[#D1B04B]">
                {Object.entries(FEATURE_LINKS).map(([title, links]) => (
                  <div key={title}>
                    <h4 className="text-[10px] font-black uppercase text-[#D1B04B] mb-3">{title}</h4>
                    {links.map((link) => (
                      <Link key={link.label} href={link.href} className="block text-xs font-semibold mb-2 hover:text-[#D1B04B] transition-colors">{link.label}</Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <NavLink href="/pricing" label="Plans & Pricing" active={pathname === "/pricing"} />
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4">
          {/* Branch Pill - Matching image style */}
          <div className="hidden md:flex items-center bg-[#453E35] px-3 py-1.5 rounded-lg border border-white/5 gap-2 cursor-pointer hover:bg-[#4d453b] transition-colors">
             <div className="w-4 h-4 bg-[#D1B04B]/20 rounded flex items-center justify-center">
                <LayoutDashboard size={10} className="text-[#D1B04B]" />
             </div>
             <div className="flex flex-col">
                <span className="text-[7px] text-[#EDE3D2]/40 font-bold uppercase leading-none">Branch</span>
                <span className="text-[10px] text-[#EDE3D2] font-bold leading-none">Glow Downtown</span>
             </div>
             <ChevronDown size={10} className="text-[#EDE3D2]/40" />
          </div>

          <button className="relative p-2 text-[#EDE3D2]/60 hover:text-[#D1B04B] transition-colors">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#D1B04B] rounded-full border-2 border-[#332D26]" />
          </button>

          {user ? (
            <div ref={profileRef} className="relative">
              <button 
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2.5 bg-[#453E35] p-1 pr-3 rounded-full border border-white/10 hover:border-[#D1B04B]/30 transition-all"
              >
                <div className="w-7 h-7 bg-[#D1B04B] text-[#332D26] rounded-full flex items-center justify-center text-[10px] font-black">
                  {user.name[0].toUpperCase()}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-[10px] font-bold leading-none">{user.name}</p>
                  <p className="text-[8px] text-[#D1B04B] font-bold mt-0.5">Admin</p>
                </div>
                <ChevronDown size={12} className="text-[#EDE3D2]/30" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-[#EDE3D2] text-[#332D26] shadow-2xl rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <Link href="/owner/dashboard" className="flex items-center gap-3 px-4 py-3 text-xs font-bold hover:bg-[#F4EFE6] transition-colors">
                    <LayoutDashboard size={14} className="text-[#D1B04B]" /> Dashboard
                  </Link>
                  <Link href="/settings" className="flex items-center gap-3 px-4 py-3 text-xs font-bold hover:bg-[#F4EFE6] transition-colors">
                    <Settings size={14} className="text-[#D1B04B]" /> Settings
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-xs font-bold text-red-600 hover:bg-red-50 w-full border-t border-black/5">
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/auth/login" className="bg-[#D1B04B] text-[#332D26] px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-black/20">
              Login
            </Link>
          )}

          <button className="lg:hidden text-[#D1B04B]" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${active ? "text-[#D1B04B]" : "text-[#EDE3D2]/60 hover:text-[#D1B04B]"}`}
    >
      {label}
    </Link>
  );
}