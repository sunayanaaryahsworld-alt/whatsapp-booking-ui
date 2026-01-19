'use client';

import { BarChart3, PieChart, ArrowUp, Calendar } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-8">
      
      {/* --- Z-PATTERN STROKE 1: Header & Control --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-borderSoft pb-6">
        <div>
           <h1 className="text-3xl font-serif font-bold text-cocoa">Business Reports</h1>
           <p className="text-taupe mt-1 text-sm">Performance metrics for <strong>October 2024</strong>.</p>
        </div>
        <div className="relative">
          <select className="appearance-none bg-pearl border border-borderSoft text-cocoa pl-4 pr-10 py-2.5 rounded-xl text-sm font-bold focus:outline-none focus:border-gold shadow-sm cursor-pointer">
            <option>This Month</option>
            <option>Last Month</option>
            <option>Year to Date</option>
          </select>
          <Calendar className="w-4 h-4 text-taupe absolute right-3 top-3 pointer-events-none" />
        </div>
      </div>

      {/* --- Z-PATTERN STROKE 2: High Level Summary --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[ 
          { label: "Gross Revenue", value: "₹4,25,000", change: "+15%" },
          { label: "Net Profit", value: "₹1,80,000", change: "+8%" },
          { label: "Total Bookings", value: "340", change: "+12%" }
        ].map((stat, i) => (
          <div key={i} className="bg-cocoa text-sand p-6 rounded-2xl shadow-soft flex flex-col justify-between h-36 relative overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <BarChart3 className="w-20 h-20" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">{stat.label}</p>
              <h2 className="text-3xl font-serif font-bold">{stat.value}</h2>
            </div>
            <div className="flex items-center text-xs font-bold text-gold bg-pearl/10 w-fit px-2 py-1 rounded-lg backdrop-blur-sm">
              <ArrowUp className="w-3 h-3 mr-1" /> {stat.change} <span className="text-sand/60 ml-1 font-normal">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* --- Z-PATTERN BASE: Detailed Visuals --- */}
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Left Base: Revenue Chart */}
        <div className="bg-pearl border border-borderSoft p-6 rounded-2xl shadow-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-serif font-bold text-cocoa">Revenue Trend</h3>
            <span className="text-xs font-bold text-taupe uppercase tracking-wider">Weekly View</span>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-4 px-2">
            {[40, 70, 50, 90, 65, 85, 60].map((h, i) => (
              <div key={i} className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                 <div className="relative w-full bg-linen rounded-t-lg overflow-hidden h-full flex items-end">
                    <div 
                      className="w-full bg-gold group-hover:bg-goldDark transition-all duration-500 rounded-t-lg relative" 
                      style={{ height: `${h}%` }} 
                    >
                      {/* Tooltip on hover */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-cocoa text-pearl text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ₹{h * 1000}
                      </div>
                    </div>
                 </div>
                 <span className="text-[10px] font-bold text-taupe uppercase">W{i+1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Base: Category Split */}
        <div className="bg-pearl border border-borderSoft p-6 rounded-2xl shadow-card">
          <h3 className="text-lg font-serif font-bold text-cocoa mb-6">Service Category Split</h3>
          <div className="space-y-8 flex flex-col justify-center h-full pb-6">
            {[
              { label: "Hair Styling & Cut", val: 65, color: "bg-cocoa", revenue: "₹2.1L" },
              { label: "Spa Therapies", val: 25, color: "bg-gold", revenue: "₹1.2L" },
              { label: "Nail Art", val: 10, color: "bg-taupe", revenue: "₹0.9L" }
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <span className="block text-sm font-bold text-cocoa">{item.label}</span>
                    <span className="text-xs text-taupe">{item.revenue} Revenue</span>
                  </div>
                  <span className="text-sm font-bold text-cocoa">{item.val}%</span>
                </div>
                <div className="h-2 w-full bg-linen rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`} 
                    style={{ width: `${item.val}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
      </div>
    </div>
  );
}
