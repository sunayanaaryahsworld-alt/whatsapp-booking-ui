'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  TrendingUp,
  Users,
  Star,
  DollarSign,
  ChevronRight,
  MoreHorizontal,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingDown,
  ArrowUpRight,
  Download,
  Filter,
  Search,
  Bell,
  Phone,
  MapPin,
  Award
} from 'lucide-react';

/* ================= INDIAN SPA DATA ================= */
type TimeRange = 'Daily' | 'Weekly' | 'Monthly';

const REVENUE_DATA: Record<TimeRange, number[]> = {
  Daily: [4200, 5800, 4950, 6800, 6100, 8400, 7300],
  Weekly: [28000, 35000, 32000, 42000, 38000, 34000, 45000],
  Monthly: [125000, 145000, 168000, 182000, 195000, 188000, 215000]
};

const INDIAN_SERVICES = [
  { name: 'Ayurvedic Massage', count: 156, color: '#C1A187', sessions: '156 sessions' },
  { name: 'Kerala Massage', count: 134, color: '#E6D3CA', sessions: '134 sessions' },
  { name: 'Aromatherapy', count: 118, color: '#96A895', sessions: '118 sessions' },
  { name: 'Hot Stone Therapy', count: 95, color: '#DDB650', sessions: '95 sessions' },
  { name: 'Head Massage (Champi)', count: 78, color: '#E3C6AD', sessions: '78 sessions' }
];

const APPOINTMENTS = [
  { initials: 'PR', name: 'Priya Sharma', service: 'Ayurvedic Massage', time: '10:00 AM', duration: '90 min', status: 'Confirmed', phone: '+91 98765 43210' },
  { initials: 'AK', name: 'Arjun Kumar', service: 'Kerala Massage', time: '10:30 AM', duration: '60 min', status: 'Confirmed', phone: '+91 98765 43211' },
  { initials: 'SG', name: 'Sneha Gupta', service: 'Aromatherapy', time: '11:00 AM', duration: '75 min', status: 'Pending', phone: '+91 98765 43212' },
  { initials: 'RP', name: 'Rajesh Patel', service: 'Hot Stone Therapy', time: '11:30 AM', duration: '90 min', status: 'Confirmed', phone: '+91 98765 43213' }
];

const STAFF_DATA = [
  { name: 'Kavita Menon', role: 'Senior Therapist', rating: 4.9, revenue: '₹85,400', total: 32, done: 30, specialty: 'Ayurveda' },
  { name: 'Amit Singh', role: 'Massage Therapist', rating: 4.8, revenue: '₹72,800', total: 28, done: 26, specialty: 'Deep Tissue' },
  { name: 'Deepa Rao', role: 'Aromatherapist', rating: 4.7, revenue: '₹68,200', total: 25, done: 23, specialty: 'Aromatherapy' },
  { name: 'Vikram Desai', role: 'Wellness Expert', rating: 4.6, revenue: '₹61,500', total: 24, done: 21, specialty: 'Hot Stone' }
];

/* ================= ANIMATIONS ================= */
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

/* ================= DASHBOARD COMPONENT ================= */
export default function OwnerDashboard() {
  const [timeRange, setTimeRange] = useState<TimeRange>('Daily');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-8 font-sans text-cocoa">
      
      {/* LIVE NOTIFICATION BANNER */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-6 bg-gradient-to-r from-gold/20 to-champagne/20 border border-gold/30 rounded-2xl p-4 flex items-center justify-between backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-2 h-2 bg-gold rounded-full"
              />
              <Bell className="text-gold" size={18} />
              <p className="text-sm font-bold text-cocoa">
                New booking from <span className="text-gold">Mumbai</span> - Ayurvedic Massage at 2:30 PM
              </p>
            </div>
            <button 
              onClick={() => setShowNotification(false)}
              className="text-taupe hover:text-cocoa transition-colors"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4"
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <motion.h1 
              initial={{ x: -20 }}
              animate={{ x: 0 }}
              className="text-4xl font-bold font-serif tracking-tight text-cocoa"
            >
              Welcome, Priya!
            </motion.h1>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1 }}
            >
            </motion.div>
          </div>
          <p className="text-taupe font-medium flex items-center gap-2">
            <MapPin size={14} className="text-gold" />
            Serenity Spa - Bandra, Mumbai
          </p>
          <p className="text-sm text-taupe mt-1">
            {currentTime.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            <span className="mx-2">•</span>
            <span className="font-mono">{currentTime.toLocaleTimeString('en-IN')}</span>
          </p>
        </div>
        
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2.5 bg-white hover:bg-sand rounded-xl text-sm font-bold text-taupe transition-all shadow-soft border border-borderSoft flex items-center gap-2"
          >
            <Filter size={16} />
            Filter
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 bg-gradient-to-r from-gold to-goldDark text-white rounded-xl text-sm font-bold shadow-soft hover:shadow-card transition-all flex items-center gap-2"
          >
            <Download size={16} />
            Generate Report
          </motion.button>
        </div>
      </motion.div>

      {/* KPI SECTION */}
      <motion.section 
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8"
      >
        <KpiCard 
          title="Today's Appointments" 
          value="32" 
          change="+18%" 
          trend="up" 
          icon={Calendar} 
          iconBg="bg-gradient-to-br from-linen to-sand"
          iconColor="text-cocoa"
          subtitle="4 pending confirmations"
        />
        <KpiCard 
          title="Today's Revenue" 
          value="₹48,750" 
          change="+12%" 
          trend="up" 
          icon={DollarSign} 
          iconBg="bg-gradient-to-br from-[#FFF8E7] to-[#FFE4B5]"
          iconColor="text-gold"
          subtitle="₹15,200 from walk-ins"
        />
        <KpiCard 
          title="Monthly Revenue" 
          value="₹12,85,400" 
          change="+22%" 
          trend="up" 
          icon={TrendingUp} 
          iconBg="bg-gradient-to-br from-[#E9F5EB] to-[#C8E6C9]"
          iconColor="text-[#5F8D68]"
          subtitle="Target: ₹15L (85%)"
        />
        <KpiCard 
          title="Total Clients" 
          value="2,847" 
          change="+8%" 
          trend="up" 
          icon={Users} 
          iconBg="bg-gradient-to-br from-[#FBEBEB] to-[#FFCDD2]"
          iconColor="text-[#C76A6A]"
          subtitle="342 this month"
        />
      </motion.section>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        
        {/* REVENUE CHART */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="xl:col-span-2 bg-white rounded-3xl p-6 lg:p-8 border border-borderSoft shadow-card hover:shadow-float transition-shadow duration-300"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold font-serif text-cocoa flex items-center gap-2">
                Revenue Trend
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <TrendingUp className="text-gold" size={20} />
                </motion.div>
              </h2>
              <p className="text-xs text-taupe mt-1">Track your earnings over time</p>
            </div>
            <div className="flex bg-sand rounded-xl p-1 shadow-inner">
              {(['Daily', 'Weekly', 'Monthly'] as TimeRange[]).map((range) => (
                <motion.button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                    timeRange === range 
                      ? 'bg-white shadow-soft text-cocoa' 
                      : 'text-taupe hover:text-cocoa'
                  }`}
                >
                  {range}
                </motion.button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 min-h-[280px] w-full">
            <RevenueAreaChart data={REVENUE_DATA[timeRange]} range={timeRange} />
          </div>
        </motion.div>

        {/* POPULAR SERVICES */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-6 lg:p-8 border border-borderSoft shadow-card hover:shadow-float transition-shadow duration-300"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-bold font-serif text-cocoa">Popular Services</h2>
              <p className="text-xs text-taupe mt-1">This month's top performers</p>
            </div>
            <motion.button 
              whileHover={{ rotate: 90 }}
              className="text-taupe hover:text-cocoa transition-colors"
            >
              <MoreHorizontal size={20} />
            </motion.button>
          </div>
          <div className="space-y-6">
            {INDIAN_SERVICES.map((service, index) => (
              <ServiceBar key={service.name} {...service} delay={index * 0.1} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* LISTS ROW */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* APPOINTMENTS */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl p-6 lg:p-8 border border-borderSoft shadow-card hover:shadow-float transition-shadow duration-300"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold font-serif text-cocoa flex items-center gap-2">
                Upcoming Appointments
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-2 h-2 bg-gold rounded-full"
                />
              </h2>
              <p className="text-xs text-taupe mt-1">Next 2 hours • 4 appointments</p>
            </div>
            <motion.button 
              whileHover={{ x: 5 }}
              className="text-sm font-bold text-gold hover:text-goldDark transition-colors flex items-center gap-1"
            >
              View All <ChevronRight size={16} />
            </motion.button>
          </div>
          <div className="flex flex-col gap-3">
            {APPOINTMENTS.map((apt, index) => (
              <AppointmentRow key={index} {...apt} delay={index * 0.1} />
            ))}
          </div>
        </motion.div>

        {/* STAFF */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-3xl p-6 lg:p-8 border border-borderSoft shadow-card hover:shadow-float transition-shadow duration-300"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold font-serif text-cocoa">Staff Performance</h2>
              <p className="text-xs text-taupe mt-1">Top performers this month</p>
            </div>
            <Award className="text-gold" size={20} />
          </div>
          <div className="flex flex-col gap-6">
            {STAFF_DATA.map((staff, index) => (
              <StaffRow key={index} {...staff} delay={index * 0.1} />
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}

/* ================= COMPONENT: KPI CARD ================= */
function KpiCard({ title, value, change, trend, icon: Icon, iconBg, iconColor, subtitle }: any) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      variants={fadeInUp}
      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(62,43,36,0.15)' }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white p-6 rounded-3xl border border-borderSoft shadow-card transition-all duration-300 cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col gap-2 flex-1">
          <p className="text-sm font-bold text-taupe uppercase tracking-wider">{title}</p>
          <motion.h3 
            animate={{ scale: isHovered ? 1.05 : 1 }}
            className="text-4xl font-bold text-cocoa tracking-tight"
          >
            {value}
          </motion.h3>
        </div>
        <motion.div 
          animate={{ rotate: isHovered ? 360 : 0 }}
          transition={{ duration: 0.5 }}
          className={`p-3.5 rounded-2xl ${iconBg} ${iconColor} shadow-soft`}
        >
          <Icon size={24} strokeWidth={2.5} />
        </motion.div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.span 
            animate={{ scale: isHovered ? 1.1 : 1 }}
            className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 ${
              trend === 'up' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}
          >
            {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {change}
          </motion.span>
          <span className="text-xs font-medium text-taupe">vs last week</span>
        </div>
      </div>
      {subtitle && (
        <p className="text-xs text-taupe mt-3 pt-3 border-t border-borderSoft">{subtitle}</p>
      )}
    </motion.div>
  );
}

/* ================= COMPONENT: REVENUE CHART ================= */
function RevenueAreaChart({ data, range }: { data: number[]; range: string }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const width = 800;
  const height = 220;
  const spacing = width / (data.length - 1);
  const maxVal = Math.max(...data) * 1.15;

  const points = data.map((val, i) => {
    const x = i * spacing;
    const y = height - (val / maxVal) * height;
    return { x, y, value: val };
  });

  const pathPoints = points.map(p => `${p.x},${p.y}`).join(' ');
  const areaPath = `M0,${height} L${pathPoints.split(' ')[0]} L${pathPoints} L${width},${height} Z`;
  const linePath = `M${pathPoints.split(' ').join(' L')}`;

  const labels = range === 'Daily' 
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : range === 'Weekly'
    ? ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

  return (
    <div className="w-full h-full relative group">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C9A24D" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C9A24D" stopOpacity="0.05" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Grid Lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => (
          <motion.line 
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: i * 0.1 }}
            x1="0" y1={height * pct} x2={width} y2={height * pct} 
            stroke="#EADFD8" strokeDasharray="5 5" strokeWidth="1" 
          />
        ))}

        <motion.path
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: 1, pathLength: 1 }}
          fill="url(#fillGradient)"
          d={areaPath}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          fill="none"
          stroke="#C9A24D"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
          d={linePath}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        {points.map((point, i) => (
          <g key={i}>
            <circle cx={point.x} cy={point.y} r="25" fill="transparent" 
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
            <motion.circle
              cx={point.x} cy={point.y}
              initial={{ r: 0, opacity: 0 }}
              animate={{ 
                r: hoveredIndex === i ? 7 : 5,
                opacity: 1,
                scale: hoveredIndex === i ? 1.2 : 1
              }}
              className="fill-white stroke-gold stroke-2 pointer-events-none shadow-soft"
            />
          </g>
        ))}
      </svg>
      
      <AnimatePresence>
        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bg-gradient-to-r from-cocoa to-taupe text-white text-sm font-bold px-4 py-2 rounded-xl shadow-xl pointer-events-none"
            style={{ 
              left: `${(hoveredIndex * spacing / width) * 100}%`, 
              top: `${(height - (data[hoveredIndex] / maxVal) * height) - 60}px`,
              transform: 'translateX(-50%)'
            }}
          >
            <div className="text-center">
              <div className="text-gold text-xs mb-1">{labels[hoveredIndex]}</div>
              <div>₹{data[hoveredIndex].toLocaleString('en-IN')}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between mt-4 text-xs font-bold text-taupe/70 uppercase tracking-widest px-2">
        {labels.map((label, i) => (
          <span key={i}>{label}</span>
        ))}
      </div>
    </div>
  );
}

/* ================= COMPONENT: SERVICE BAR ================= */
function ServiceBar({ name, count, color, sessions, delay }: any) {
  const [isHovered, setIsHovered] = useState(false);
  const maxCount = 160;
  const widthPercentage = (count / maxCount) * 100;
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="cursor-pointer"
    >
      <div className="flex justify-between text-sm font-bold text-cocoa mb-2">
        <span>{name}</span>
        <motion.span 
          animate={{ scale: isHovered ? 1.1 : 1 }}
          className="text-gold"
        >
          {count}
        </motion.span>
      </div>
      <div className="h-10 bg-gradient-to-r from-sand to-linen rounded-2xl relative overflow-hidden shadow-inner">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${widthPercentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut", delay: delay + 0.2 }}
          whileHover={{ opacity: 0.9 }}
          className="h-full absolute left-0 top-0 rounded-2xl shadow-soft"
          style={{ backgroundColor: color }}
        />
      </div>
      <motion.div 
        animate={{ opacity: isHovered ? 1 : 0.6 }}
        className="text-right text-xs font-medium text-taupe mt-2"
      >
        {sessions}
      </motion.div>
    </motion.div>
  );
}

/* ================= COMPONENT: APPOINTMENT ROW ================= */
function AppointmentRow({ initials, name, service, time, duration, status, phone, delay }: any) {
  const isConfirmed = status === 'Confirmed';
  const [showActions, setShowActions] = useState(false);
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      onHoverStart={() => setShowActions(true)}
      onHoverEnd={() => setShowActions(false)}
      whileHover={{ x: 5 }}
      className="flex items-center justify-between p-4 bg-gradient-to-r from-white to-sand/30 border border-transparent hover:border-gold/20 hover:shadow-card rounded-2xl transition-all cursor-pointer group"
    >
      <div className="flex gap-4 items-center flex-1">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-base shadow-soft ${
            isConfirmed ? 'bg-gradient-to-br from-gold to-champagne text-white' : 'bg-gradient-to-br from-linen to-sand text-cocoa'
          }`}
        >
          {initials}
        </motion.div>
        <div className="flex flex-col flex-1">
          <span className="text-base font-bold text-cocoa group-hover:text-gold transition-colors">{name}</span>
          <span className="text-sm text-taupe">{service}</span>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="text-xs text-taupe font-medium flex items-center gap-1">
              <Clock size={12} /> {time}
            </span>
            <span className="text-xs text-taupe">•</span>
            <span className="text-xs text-taupe">{duration}</span>
            <AnimatePresence>
              {showActions && (
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  whileHover={{ scale: 1.1 }}
                  className="text-gold hover:text-goldDark ml-2"
                >
                  <Phone size={12} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-soft ${
          isConfirmed 
            ? 'bg-gradient-to-r from-green-100 to-green-50 text-green-700' 
            : 'bg-gradient-to-r from-yellow-100 to-yellow-50 text-yellow-700'
        }`}
      >
        {isConfirmed ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
        {status}
      </motion.div>
    </motion.div>
  );
}

/* ================= COMPONENT: STAFF ROW ================= */
function StaffRow({ name, role, rating, revenue, total, done, specialty, delay }: any) {
  const progress = (parseInt(done) / parseInt(total)) * 100;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex gap-3 items-center">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: -5 }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-champagne/40 to-gold/20 text-cocoa flex items-center justify-center font-bold text-sm border-2 border-gold/30 shadow-soft"
          >
            {name.charAt(0)}
          </motion.div>
          <div>
            <h4 className="text-base font-bold text-cocoa group-hover:text-gold transition-colors">{name}</h4>
            <p className="text-xs font-medium text-taupe uppercase tracking-wider">{role}</p>
            <span className="text-xs text-gold font-bold mt-0.5 inline-block">⚡ {specialty}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 justify-end mb-1">
            <motion.span 
              animate={{ scale: isHovered ? 1.1 : 1 }}
              className="text-base font-bold text-cocoa"
            >
              {rating}
            </motion.span>
            <Star size={14} fill="#C9A24D" className="text-gold" />
          </div>
          <p className="text-xs font-bold text-taupe">{done}/{total} appointments</p>
        </div>
      </div>
      
      <div className="w-full bg-sand h-2.5 rounded-full overflow-hidden mb-2 shadow-inner">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${progress}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: delay + 0.2 }}
          className="h-full bg-gradient-to-r from-gold to-champagne shadow-soft"
        />
      </div>
      <div className="flex justify-between items-center">
        <span className="text-xs font-medium text-taupe">Performance: {Math.round(progress)}%</span>
        <div className="text-xs font-bold tracking-wider">
          <span className="text-taupe">REVENUE: </span>
          <motion.span 
            animate={{ scale: isHovered ? 1.1 : 1 }}
            className="text-cocoa"
          >
            {revenue}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}