'use client';

import React, { useState, useMemo } from 'react';
import { 
  Plus, Ticket, X, Check, Search, Trash2, Edit3, Save, Star, Sparkles
} from 'lucide-react';

export default function OffersPage() {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState<'offers' | 'memberships'>('offers');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals & Sidebars
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isConfigSidebarOpen, setIsConfigSidebarOpen] = useState(false);
  
  // Selected Item for Editing
  const [editingOffer, setEditingOffer] = useState<any>(null);
  const [editingPlan, setEditingPlan] = useState<any>(null);

  // --- DATA STATE ---
  const [promotions, setPromotions] = useState([
    { id: 1, title: "New Year Special", desc: "20% off all spa services", value: "20%", expiry: "2026-01-31", status: "Active" },
    { id: 2, title: "Refer a Friend", desc: "Get ₹500 credit on next visit", value: "₹500", expiry: "2026-12-31", status: "Active" },
  ]);

  const [memberships, setMemberships] = useState([
    { id: 1, tier: "Gold", price: "1999", benefits: "4 Haircuts + 1 Facial", color: "border-[#D4AF37] text-[#D4AF37]" },
    { id: 2, tier: "Elite", price: "9999", benefits: "Personal Groomer + All Access", color: "border-[#4A1D1F] bg-[#4A1D1F] text-white" },
    { id: 3, tier: "Silver", price: "999", benefits: "2 Haircuts + 10% Off Retail", color: "border-slate-400 text-slate-500" }
  ]);

  // --- LOGIC ---
  const filteredPromotions = useMemo(() => {
    return promotions.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery, promotions]);

  const handleSaveOffer = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const offerData = {
      title: formData.get('title') as string,
      value: formData.get('value') as string,
      desc: formData.get('desc') as string,
      expiry: formData.get('expiry') as string,
    };

    if (editingOffer) {
      setPromotions(prev => prev.map(p => p.id === editingOffer.id ? { ...p, ...offerData } : p));
    } else {
      setPromotions(prev => [...prev, { id: Date.now(), ...offerData, status: "Active" }]);
    }
    setIsOfferModalOpen(false);
    setEditingOffer(null);
  };

  const handleUpdatePlan = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updatedPlan = {
      price: formData.get('price') as string,
      benefits: formData.get('benefits') as string,
    };

    setMemberships(prev => prev.map(m => m.id === editingPlan.id ? { ...m, ...updatedPlan } : m));
    setIsConfigSidebarOpen(false);
    setEditingPlan(null);
  };

  const deleteOffer = (id: number) => {
    if(confirm("Remove this offer?")) setPromotions(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F9F3ED] space-y-8 animate-in fade-in duration-500 pb-20 px-4 md:px-8 lg:px-12">
      
      {/* HEADER - Updated to match Salon Concierge Branding */}
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pt-10 max-w-7xl mx-auto">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2 text-[#D4AF37]">
            <Sparkles size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Rewards Program</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#531C22]">Offers & <span className="italic font-light">Loyalty</span></h2>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-80 group">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]" />
            <input 
              type="text" 
              placeholder="Search rituals..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E7D8CA] rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all text-[#531C22]"
            />
          </div>
          <button 
            onClick={() => { setEditingOffer(null); setIsOfferModalOpen(true); }}
            className="bg-[#531C22] text-white px-8 py-4 rounded-2xl flex items-center justify-center space-x-3 font-black text-[10px] uppercase tracking-widest shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <Plus size={16} /> <span>Create Offer</span>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto">
        <div className="flex bg-white/50 w-full sm:w-fit p-1.5 rounded-2xl border border-[#E7D8CA] backdrop-blur-sm">
          {(['offers', 'memberships'] as const).map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-none px-8 md:px-12 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-[#531C22] text-white shadow-md' : 'text-[#531C22]/40 hover:text-[#531C22]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* --- TAB CONTENT --- */}
      <div className="max-w-7xl mx-auto min-h-[400px]">
        {activeTab === 'offers' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4">
            {filteredPromotions.map((offer) => (
              <div key={offer.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm relative group border border-[#F1E9E2] flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1">
                    <div className="w-10 h-10 rounded-xl bg-[#FDFCFB] border border-[#F1E9E2] flex items-center justify-center text-[#D4AF37] mb-4">
                        <Ticket size={20} />
                    </div>
                    <h4 className="text-xl font-serif font-bold text-[#531C22]">{offer.title}</h4>
                    <p className="text-xs text-[#531C22]/60 font-medium mt-1 leading-relaxed">{offer.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-[#531C22]">{offer.value}</p>
                    <span className="text-[8px] font-black text-[#D4AF37] uppercase tracking-tighter">Value</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-[#F9F3ED] mt-4">
                   <div className="flex flex-col">
                        <span className="text-[9px] font-black text-[#531C22]/40 uppercase tracking-widest">Valid Until</span>
                        <span className="text-xs font-bold text-[#531C22]">{offer.expiry}</span>
                   </div>
                   <div className="flex space-x-2">
                      <button onClick={() => { setEditingOffer(offer); setIsOfferModalOpen(true); }} className="p-3 bg-[#FDFCFB] text-[#531C22] border border-[#F1E9E2] rounded-xl hover:bg-[#531C22] hover:text-white transition-all">
                        <Edit3 size={16} />
                      </button>
                      <button onClick={() => deleteOffer(offer.id)} className="p-3 bg-red-50 text-red-400 border border-red-100 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                        <Trash2 size={16} />
                      </button>
                   </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in slide-in-from-bottom-4">
            {memberships.map((plan) => (
              <div key={plan.id} className="bg-white p-10 rounded-[3rem] text-center space-y-6 border border-[#F1E9E2] hover:border-[#D4AF37]/50 transition-all duration-500 shadow-sm relative overflow-hidden flex flex-col group">
                <div className={`mx-auto px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border-2 ${plan.color}`}>
                  {plan.tier} Ritual
                </div>
                <h3 className="text-5xl font-serif font-bold text-[#531C22]">₹{plan.price}</h3>
                <div className="flex-1 py-4">
                    <div className="space-y-3">
                        {plan.benefits.split('+').map((b, i) => (
                            <div key={i} className="flex items-center justify-center gap-2 text-sm text-[#531C22]/70 font-medium italic">
                                <Star size={12} className="text-[#D4AF37]" />
                                {b.trim()}
                            </div>
                        ))}
                    </div>
                </div>
                <button 
                  onClick={() => { setEditingPlan(plan); setIsConfigSidebarOpen(true); }}
                  className="w-full py-5 rounded-2xl bg-[#FDFCFB] text-[#531C22] text-[10px] font-black uppercase tracking-widest border border-[#E7D8CA] hover:bg-[#531C22] hover:text-white transition-all shadow-sm active:scale-95"
                >
                  Configure Tier
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* --- MODAL (Responsive Width) --- */}
      {isOfferModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#531C22]/40 backdrop-blur-md animate-in fade-in" onClick={() => setIsOfferModalOpen(false)} />
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 border border-[#E7D8CA]">
            <div className="bg-[#531C22] p-8 text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-serif font-bold">{editingOffer ? 'Edit Offer' : 'New Offer'}</h3>
                <p className="text-[#D4AF37] text-[10px] uppercase font-black tracking-widest">Campaign Details</p>
              </div>
              <button onClick={() => setIsOfferModalOpen(false)} className="hover:rotate-90 transition-transform"><X /></button>
            </div>
            <form className="p-8 space-y-6" onSubmit={handleSaveOffer}>
              <div className="space-y-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#531C22]/60 ml-2">Offer Title</label>
                    <input name="title" required defaultValue={editingOffer?.title} className="w-full bg-[#FDFCFB] border border-[#F1E9E2] rounded-2xl p-4 text-[#531C22] font-bold outline-none focus:border-[#D4AF37]" placeholder="e.g. Mani-Pedi Monday" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#531C22]/60 ml-2">Value</label>
                        <input name="value" required defaultValue={editingOffer?.value} className="w-full bg-[#FDFCFB] border border-[#F1E9E2] rounded-2xl p-4 text-[#531C22] font-bold outline-none focus:border-[#D4AF37]" placeholder="e.g. 25% OFF" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-[#531C22]/60 ml-2">Expiry Date</label>
                        <input name="expiry" type="date" required defaultValue={editingOffer?.expiry || '2026-01-31'} className="w-full bg-[#FDFCFB] border border-[#F1E9E2] rounded-2xl p-4 text-[#531C22] font-bold outline-none focus:border-[#D4AF37]" />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#531C22]/60 ml-2">Description</label>
                    <textarea name="desc" rows={2} required defaultValue={editingOffer?.desc} className="w-full bg-[#FDFCFB] border border-[#F1E9E2] rounded-2xl p-4 text-[#531C22] outline-none focus:border-[#D4AF37]" placeholder="Describe the offer..." />
                </div>
              </div>
              <button type="submit" className="w-full bg-[#531C22] text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center justify-center space-x-2 hover:opacity-95 transition-all">
                <Save size={18} className="text-[#D4AF37]" /> <span>{editingOffer ? 'Update Ritual' : 'Launch Campaign'}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- SIDEBAR (Responsive Width) --- */}
      {isConfigSidebarOpen && (
        <div className="fixed inset-0 z-[120] flex justify-end">
          <div className="absolute inset-0 bg-[#531C22]/30 backdrop-blur-sm animate-in fade-in" onClick={() => setIsConfigSidebarOpen(false)} />
          <div className="relative bg-white w-full max-w-md h-full shadow-2xl p-6 md:p-10 animate-in slide-in-from-right duration-300 flex flex-col border-l border-[#E7D8CA]">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-3xl font-serif font-bold text-[#531C22]">Configure {editingPlan?.tier}</h3>
                <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-tighter">Membership Ritual Settings</p>
              </div>
              <button onClick={() => setIsConfigSidebarOpen(false)} className="p-3 hover:bg-[#FDFCFB] rounded-full transition-all text-[#531C22]"><X /></button>
            </div>
            
            <form className="space-y-8 flex-1" onSubmit={handleUpdatePlan}>
               <div className="space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#531C22]/40">Subscription Price (₹)</p>
                  <input name="price" type="number" required defaultValue={editingPlan?.price} className="w-full bg-transparent border-b-2 border-[#D4AF37]/20 p-2 text-4xl font-serif font-bold text-[#531C22] outline-none focus:border-[#D4AF37] transition-all" />
               </div>

               <div className="space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#531C22]/40">Tier Benefits</p>
                  <textarea name="benefits" required rows={8} defaultValue={editingPlan?.benefits} className="w-full bg-[#FDFCFB] border border-[#F1E9E2] rounded-2xl p-5 text-sm font-medium text-[#531C22] outline-none resize-none focus:border-[#D4AF37]" />
                  <p className="text-[9px] text-[#531C22]/40 italic bg-[#FDFCFB] p-3 rounded-lg border border-[#F1E9E2]">Use '+' to separate benefits. Example: "2 Haircuts + 10% Off Retail"</p>
               </div>

               <div className="mt-auto pt-10 space-y-4">
                 <button type="submit" className="w-full bg-[#531C22] text-white py-6 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95">
                   <Check size={18} className="text-[#D4AF37]" /> Save Ritual Changes
                 </button>
                 <button type="button" onClick={() => setIsConfigSidebarOpen(false)} className="w-full py-5 text-[10px] font-black uppercase tracking-widest text-red-400 hover:text-red-600 transition-all">
                    Deactivate Tier
                 </button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}