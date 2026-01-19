'use client';

import React, { useState } from 'react';
import { 
  X, Check, IndianRupee, Clock, FileText, 
  Scissors, Sparkles, Waves, HandMetal, AlignLeft 
} from 'lucide-react';

interface AddServiceFormProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newService: any) => void;
  editData?: any;
}

export default function AddServiceModal({ isOpen, onClose, onAdd, editData }: AddServiceFormProps) {
  const [formData, setFormData] = useState({
    name: editData?.name || '',
    category: editData?.category || 'Hair',
    desc: editData?.desc || '',
    time: editData?.time || '60 min',
    price: editData?.price?.toString() || '',
    popular: editData?.popular || false
  });

  if (!isOpen) return null;

  const categories = [
    { label: 'Hair', icon: Scissors },
    { label: 'Skin Care', icon: Sparkles },
    { label: 'Spa', icon: Waves },
    { label: 'Nails', icon: HandMetal },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price) return;

    onAdd({
      ...formData,
      price: Number(formData.price)
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#2D1B1C]/60 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />
      
      {/* Modal Container */}
      <div className="relative bg-[#F5EBE0] w-full max-w-xl max-h-[95vh] md:max-h-[90vh] rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        
        {/* Header - Fixed at top */}
        <div className="bg-[#4A1D1F] p-5 md:p-8 text-white flex justify-between items-center shrink-0">
          <div>
            <h3 className="text-xl md:text-2xl font-serif font-bold">
              {editData ? 'Edit Service' : 'New Service'}
            </h3>
            <p className="text-white/60 text-[9px] md:text-[10px] uppercase tracking-widest mt-1">
               {editData ? 'Update catalog item' : 'Add to Salon Menu'}
            </p>
          </div>
          <button 
            type="button"
            onClick={onClose} 
            className="p-2 hover:bg-white/10 rounded-full transition-all"
          >
            <X size={20} className="md:w-6 md:h-6" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-5 md:p-8 space-y-5 md:space-y-6 overflow-y-auto custom-scrollbar">
          
          {/* Service Title */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest flex items-center">
              <FileText size={12} className="mr-2" /> Service Title
            </label>
            <input 
              required 
              type="text" 
              placeholder="e.g. Signature Haircut"
              className="w-full bg-white/50 border-2 border-transparent rounded-xl md:rounded-2xl py-3 md:py-4 px-5 md:px-6 text-sm outline-none focus:border-[#4A1D1F]/20 transition-all text-[#2D1B1C] placeholder:text-[#2D1B1C]/30" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
            />
          </div>

          {/* Category Selection */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest">Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3">
              {categories.map((cat) => (
                <button 
                  key={cat.label} 
                  type="button" 
                  onClick={() => setFormData({...formData, category: cat.label})} 
                  className={`flex flex-col items-center p-3 rounded-xl md:rounded-2xl border-2 transition-all ${
                    formData.category === cat.label 
                      ? 'bg-[#4A1D1F] border-[#4A1D1F] text-white shadow-lg' 
                      : 'bg-white/40 border-transparent text-[#2D1B1C]/40 hover:bg-white/60'
                  }`}
                >
                  <cat.icon size={18} className="mb-1" />
                  <span className="text-[8px] font-black uppercase">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest flex items-center">
                <IndianRupee size={12} className="mr-2" /> Price
              </label>
              <input 
                required 
                type="number" 
                className="w-full bg-white/50 border-2 border-transparent rounded-xl md:rounded-2xl py-3 md:py-4 px-5 md:px-6 text-sm outline-none focus:border-[#4A1D1F]/20 text-[#2D1B1C]" 
                value={formData.price} 
                onChange={(e) => setFormData({...formData, price: e.target.value})} 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest flex items-center">
                <Clock size={12} className="mr-2" /> Duration
              </label>
              <div className="relative">
                <select 
                  className="w-full bg-white/50 border-2 border-transparent rounded-xl md:rounded-2xl py-3 md:py-4 px-5 md:px-6 text-sm outline-none focus:border-[#4A1D1F]/20 text-[#2D1B1C] appearance-none" 
                  value={formData.time} 
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                >
                  {['15 min', '30 min', '45 min', '60 min', '90 min', '120 min', '180 min'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#2D1B1C]/40">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest flex items-center">
              <AlignLeft size={12} className="mr-2" /> Description
            </label>
            <textarea 
              rows={2} 
              placeholder="Briefly describe the service..."
              className="w-full bg-white/50 border-2 border-transparent rounded-xl md:rounded-2xl py-3 md:py-4 px-5 md:px-6 text-sm outline-none focus:border-[#4A1D1F]/20 transition-all text-[#2D1B1C] resize-none placeholder:text-[#2D1B1C]/30" 
              value={formData.desc} 
              onChange={(e) => setFormData({...formData, desc: e.target.value})} 
            />
          </div>

          {/* Popular Toggle */}
          <div className="flex items-center justify-between bg-white/30 p-4 rounded-xl md:rounded-2xl border border-white/20">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-[#2D1B1C]">Best Seller Tag</span>
              <span className="text-[8px] uppercase text-[#2D1B1C]/40 font-black tracking-tighter">Feature this on the menu</span>
            </div>
            <button 
              type="button" 
              onClick={() => setFormData({...formData, popular: !formData.popular})} 
              className={`w-10 h-5 md:w-12 md:h-6 rounded-full transition-all relative ${
                formData.popular ? 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.4)]' : 'bg-[#2D1B1C]/20'
              }`}
            >
              <div className={`absolute top-0.5 md:top-1 bg-white w-4 h-4 rounded-full transition-all shadow-sm ${
                formData.popular ? 'left-5 md:left-7' : 'left-1'
              }`} />
            </button>
          </div>

          {/* Action Buttons - Stack on very small screens, row on others */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4 shrink-0">
            <button 
              type="button" 
              onClick={onClose} 
              className="order-2 sm:order-1 flex-1 bg-white hover:bg-white/80 text-[#2D1B1C]/40 py-3 md:py-4 rounded-xl md:rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all"
            >
              Discard
            </button>
            <button 
              type="submit" 
              className="order-1 sm:order-2 flex-1 bg-[#4A1D1F] hover:bg-[#3d181a] text-white py-3 md:py-4 rounded-xl md:rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center justify-center space-x-2 transition-all active:scale-95"
            >
              <Check size={16} /> 
              <span>{editData ? 'Save Changes' : 'Confirm & Add'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}