'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Download, Calendar, Users, BarChart3, PieChart, 
  TrendingUp, TrendingDown, Loader2, CheckCircle2, X 
} from 'lucide-react';

// --- TYPES ---
interface ReportContent {
  revenue: string;
  appointments: string;
  clients: string;
  completion: string;
  chartHeights: number[];
  distribution: { label: string; value: number; color: string }[];
}

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  trendingDown?: boolean;
  onViewDetails: () => void;
}

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>('Weekly');
  const [isExporting, setIsExporting] = useState(false);
  const [showExportSuccess, setShowExportSuccess] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeMetric, setActiveMetric] = useState<string | null>(null);

  useEffect(() => {
    setIsLoaded(false);
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, [selectedPeriod]);

  const reportData = useMemo(() => {
    const mockDatabase: Record<string, ReportContent> = {
      'Daily': { 
        revenue: "₹4.2k", 
        appointments: "12", 
        clients: "8",
        completion: "100%",
        chartHeights: [20, 50, 80, 40, 30, 60, 90],
        distribution: [{ label: 'Hair', value: 60, color: '#4A1D1F' }, { label: 'Spa', value: 25, color: '#8B5E61' }, { label: 'Nails', value: 15, color: '#D4B5B7' }]
      },
      'Weekly': { 
        revenue: "₹23.6k", 
        appointments: "156", 
        clients: "112",
        completion: "94%",
        chartHeights: [40, 30, 45, 80, 70, 90, 60],
        distribution: [{ label: 'Hair', value: 45, color: '#4A1D1F' }, { label: 'Spa', value: 35, color: '#8B5E61' }, { label: 'Nails', value: 20, color: '#D4B5B7' }]
      },
      'Monthly': { 
        revenue: "₹92.4k", 
        appointments: "642", 
        clients: "480",
        completion: "88%",
        chartHeights: [70, 85, 90, 75, 95, 80, 100],
        distribution: [{ label: 'Hair', value: 50, color: '#4A1D1F' }, { label: 'Spa', value: 30, color: '#8B5E61' }, { label: 'Nails', value: 20, color: '#D4B5B7' }]
      },
    };
    return mockDatabase[selectedPeriod];
  }, [selectedPeriod]);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setShowExportSuccess(true);
      setTimeout(() => setShowExportSuccess(false), 3000);
    }, 1500);
  };

  const graphPoints = useMemo(() => {
    const width = 800;
    const height = 200;
    const step = width / (reportData.chartHeights.length - 1);
    return reportData.chartHeights.map((h, i) => ({
        x: i * step,
        y: height - (h / 100) * height
    }));
  }, [reportData.chartHeights]);

  const polylinePoints = graphPoints.map(p => `${p.x},${p.y}`).join(' ');
  const areaPath = `M 0 200 L ${polylinePoints} L 800 200 Z`;

  return (
    <div className="min-h-screen bg-[#F5EBE0]/30 p-4 md:p-8 lg:p-10 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-700">
      
      {/* HEADER - TEXT COLOR BURGUNDY */}
      <header className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#4A1D1F]">Business Intelligence</h2>
          <p className="text-[#4A1D1F]/70 text-xs md:text-sm font-medium uppercase tracking-widest">Performance insights for {selectedPeriod.toLowerCase()} operations</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full xl:w-auto">
          <div className="flex bg-[#E5DACE] p-1.5 rounded-2xl shadow-inner border border-[#4A1D1F]/5 overflow-x-auto no-scrollbar">
            {['Daily', 'Weekly', 'Monthly'].map((p) => (
              <button 
                key={p} 
                onClick={() => setSelectedPeriod(p)}
                className={`flex-1 px-4 md:px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  selectedPeriod === p ? 'bg-[#4A1D1F] text-white shadow-lg' : 'text-[#4A1D1F]/40 hover:text-[#4A1D1F]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button 
            disabled={isExporting} 
            onClick={handleExport}
            className="flex items-center justify-center space-x-2 bg-white text-[#4A1D1F] border-2 border-[#D4AF37] px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm active:scale-95 disabled:opacity-50 transition-all sm:min-w-[160px]"
          >
            {isExporting ? <Loader2 size={16} className="animate-spin text-[#D4AF37]" /> : <Download size={16} className="text-[#D4AF37]" />}
            <span className="text-[#4A1D1F]">{isExporting ? 'Generating' : 'Export PDF'}</span>
          </button>
        </div>
      </header>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard label="Total Revenue" value={reportData.revenue} trend="+12.5%" icon="₹" onViewDetails={() => setActiveMetric('Total Revenue')} />
        <StatCard label="Appointments" value={reportData.appointments} trend="+8.3%" icon={<Calendar size={18} />} onViewDetails={() => setActiveMetric('Appointments')} />
        <StatCard label="Unique Clients" value={reportData.clients} trend="+15" icon={<Users size={18} />} onViewDetails={() => setActiveMetric('Unique Clients')} />
        <StatCard label="Comp. Rate" value={reportData.completion} trend="-2.1%" trendingDown icon={<BarChart3 size={18} />} onViewDetails={() => setActiveMetric('Completion Rate')} />
      </div>
      
      {/* CHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* REVENUE FLOW GRAPH (BURGUNDY TITLES) */}
        <div className="lg:col-span-2 bg-white p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] shadow-sm border-2 border-[#F1E5AC] flex flex-col min-h-[400px] md:h-[500px]">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-serif font-bold text-xl md:text-2xl text-[#4A1D1F]">Revenue Flow</h4>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-[9px] font-black uppercase text-[#4A1D1F]/60 tracking-widest">Live Performance</span>
            </div>
          </div>
          
          <div className="flex-1 bg-[#FDFBF7]/50 rounded-[2rem] relative flex flex-col justify-end p-4 border border-[#F1E5AC]/30">
            <svg viewBox="0 0 800 200" className="w-full h-full overflow-visible">
               <defs>
                  <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                  </linearGradient>
               </defs>
               <path d={areaPath} fill="url(#goldGradient)" className={`transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} />
               <polyline fill="none" stroke="#D4AF37" strokeWidth="4" strokeLinecap="round" points={polylinePoints} style={{ strokeDasharray: 2000, strokeDashoffset: isLoaded ? 0 : 2000, transition: 'all 1.5s ease-in-out' }} />
               {graphPoints.map((p, i) => (
                 <circle key={i} cx={p.x} cy={p.y} r="6" fill="white" stroke="#4A1D1F" strokeWidth="3" className="transition-all" style={{ opacity: isLoaded ? 1 : 0, transitionDelay: `${i * 100}ms` }} />
               ))}
            </svg>
          </div>
        </div>
        
        {/* DONUT CHART */}
        <div className="bg-white p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] shadow-sm border-2 border-[#F1E5AC] flex flex-col min-h-[450px] md:h-[500px]">
          <h4 className="font-serif font-bold text-xl md:text-2xl text-[#4A1D1F] mb-8">Revenue Split</h4>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative w-40 h-40 md:w-48 md:h-48 mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="40%" fill="transparent" stroke="#F5EBE0" strokeWidth="12%" />
                {reportData.distribution.map((item, idx) => {
                  const offset = reportData.distribution.slice(0, idx).reduce((sum, i) => sum + i.value, 0);
                  return (
                    <circle key={idx} cx="50%" cy="50%" r="40%" fill="transparent" stroke={item.color} strokeWidth="12%" strokeDasharray={`${item.value * 2.51} 251`} strokeDashoffset={-(offset * 2.51)} className="transition-all duration-1000" />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-[10px] font-black text-[#4A1D1F]/40 uppercase">Top Service</p>
                <p className="text-lg font-serif font-bold text-[#4A1D1F]">{reportData.distribution[0].label}</p>
              </div>
            </div>
            <div className="w-full space-y-2">
              {reportData.distribution.map((item, i) => (
                <div key={i} className="flex items-center justify-between bg-[#F5EBE0]/40 p-3 rounded-xl border border-[#4A1D1F]/10">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[9px] font-black uppercase text-[#4A1D1F] tracking-widest">{item.label}</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#4A1D1F]">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* METRIC MODAL (BURGUNDY THEME) */}
      {activeMetric && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#4A1D1F]/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] border-2 border-[#D4AF37] p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-serif font-bold text-2xl text-[#4A1D1F]">{activeMetric} Analysis</h3>
              <button onClick={() => setActiveMetric(null)} className="p-2 text-[#4A1D1F] hover:bg-gray-100 rounded-full transition-colors"><X size={20} /></button>
            </div>
            <div className="p-6 bg-[#FDFBF7] rounded-2xl border border-[#F1E5AC] mb-6 text-center">
              <p className="text-[10px] font-black uppercase text-[#4A1D1F]/40 tracking-widest mb-1">Audit Status</p>
              <p className="text-lg font-bold text-[#4A1D1F]">Performance is stable</p>
            </div>
            <button onClick={() => setActiveMetric(null)} className="w-full py-4 bg-[#4A1D1F] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-all">Close</button>
          </div>
        </div>
      )}

      {showExportSuccess && (
        <div className="fixed bottom-6 right-4 sm:right-10 w-80 flex items-center gap-3 bg-[#4A1D1F] text-white px-6 py-4 rounded-2xl shadow-2xl animate-in slide-in-from-bottom-10 z-[100] border border-[#D4AF37]">
          <CheckCircle2 size={18} className="text-green-400 shrink-0" />
          <p className="text-[10px] font-black uppercase tracking-widest">Report Ready for Download</p>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, trend, icon, trendingDown = false, onViewDetails }: StatCardProps) {
  return (
    <div className="bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] shadow-sm border-2 border-[#F1E5AC] hover:border-[#D4AF37] transition-all duration-500 group">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white border border-[#D4AF37]/20 shadow-sm flex items-center justify-center text-[#D4AF37] text-lg transition-transform group-hover:rotate-12">
          {icon}
        </div>
        <div className={`flex items-center px-2 py-1 rounded-full text-[8px] font-black ${
          trendingDown ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'
        }`}>
          {trend}
        </div>
      </div>
      <p className="text-[9px] font-black text-[#4A1D1F]/50 uppercase tracking-[0.2em]">{label}</p>
      <p className="text-2xl md:text-3xl font-serif font-bold text-[#4A1D1F] mt-1 tracking-tighter">{value}</p>
      
      <button 
        onClick={onViewDetails}
        className="w-full mt-6 py-3 rounded-xl border-2 border-[#D4AF37] bg-white text-[#4A1D1F] text-[9px] font-black uppercase tracking-widest hover:bg-[#D4AF37] hover:text-white transition-all shadow-sm active:scale-95"
      >
        View Metrics
      </button>
    </div>
  );
}