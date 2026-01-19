'use client';

import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Filter } from 'lucide-react';
import AddServiceForm from './add-service-form';

const MOCK_SERVICES = [
  { id: 1, name: "Signature Haircut", cat: "Hair", price: 800, duration: "45m", active: true },
  { id: 2, name: "Keratin Treatment", cat: "Hair", price: 4500, duration: "120m", active: true },
  { id: 3, name: "Deep Tissue Massage", cat: "Spa", price: 2200, duration: "60m", active: false },
  { id: 4, name: "Gel Manicure", cat: "Nails", price: 1200, duration: "50m", active: true },
];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="space-y-8">
      <div className="space-y-8">
      
      {/* --- F-PATTERN STROKE 1: Header & Primary Action --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-cocoa">Service Menu</h1>
          <p className="text-taupe mt-1 text-sm">Configure services, pricing, and duration.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-gold hover:bg-goldDark text-pearl px-6 py-3 rounded-xl font-bold shadow-soft transition-all text-sm uppercase tracking-wide">
          <Plus className="w-5 h-5" /> Add New Service
        </button>
      </div>

      {/* --- F-PATTERN STROKE 2: Filters & Search --- */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        {/* Filters (Left Aligned for scanning) */}
        <div className="bg-pearl p-1.5 rounded-xl border border-borderSoft shadow-sm flex overflow-x-auto flex-1 max-w-2xl">
          {['All', 'Hair', 'Spa', 'Nails', 'Facial'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? 'bg-cocoa text-pearl shadow-md' 
                  : 'text-taupe hover:bg-linen hover:text-cocoa' 
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {/* Search (Right Aligned Context) */}
        <div className="relative w-full lg:w-64">
          <input 
            type="text" placeholder="Search service..." 
            className="w-full pl-10 pr-4 py-3 bg-pearl border border-borderSoft rounded-xl text-sm text-cocoa focus:outline-none focus:border-gold shadow-sm"
          />
          <Search className="w-4 h-4 text-taupe absolute left-3 top-3.5" />
        </div>
      </div>

      {/* --- F-PATTERN VERTICAL SPINE: The List --- */}
      <div className="bg-pearl border border-borderSoft rounded-2xl shadow-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-linen border-b border-borderSoft">
            <tr>
              <th className="p-5 pl-6 text-xs font-bold text-taupe uppercase tracking-wider w-1/3">Service Name</th>
              <th className="p-5 text-xs font-bold text-taupe uppercase tracking-wider">Category</th>
              <th className="p-5 text-xs font-bold text-taupe uppercase tracking-wider">Price</th>
              <th className="p-5 text-xs font-bold text-taupe uppercase tracking-wider">Duration</th>
              <th className="p-5 text-xs font-bold text-taupe uppercase tracking-wider">Status</th>
              <th className="p-5 pr-6 text-xs font-bold text-taupe uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderSoft">
            {MOCK_SERVICES.map((service) => (
              <tr key={service.id} className="hover:bg-sand/30 transition-colors group">
                {/* Primary Scan Point: Name */}
                <td className="p-5 pl-6 font-bold text-cocoa text-base">{service.name}</td>
                
                {/* Secondary details follow horizontally */}
                <td className="p-5">
                  <span className="px-3 py-1 rounded-full bg-linen border border-borderSoft text-[10px] font-bold text-taupe uppercase tracking-wider">
                    {service.cat}
                  </span>
                </td>
                <td className="p-5 font-serif text-goldDark font-bold text-lg">₹{service.price}</td>
                <td className="p-5 text-sm text-taupe font-medium">{service.duration}</td>
                <td className="p-5">
                  <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${service.active ? 'text-gold' : 'text-taupe'}`}>
                    <div className={`w-2 h-2 rounded-full ${service.active ? 'bg-gold' : 'bg-linen'}`} />
                    {service.active ? 'Active' : 'Hidden'}
                  </div>
                </td>
                <td className="p-5 pr-6 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-taupe hover:text-cocoa hover:bg-linen rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-rose hover:text-rose hover:bg-rose/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>

      {showAddForm && <AddServiceForm isOpen={showAddForm} onClose={() => setShowAddForm(false)} />}
    </div>
  );
}
