'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Search, Clock, Star, Scissors, Sparkles, Trash2, Edit3 
} from 'lucide-react';
import AddServiceModal from './AddServiceModal'; 

// --- Animation Configurations ---

// Staggered entry for the entire page
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { 
      staggerChildren: 0.08, 
      delayChildren: 0.1 
    }
  }
};

// "Hard" Spring effect for individual items
const itemVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { 
      type: 'spring', 
      stiffness: 450, 
      damping: 25 
    } 
  },
  exit: { 
    opacity: 0, 
    scale: 0.9, 
    transition: { duration: 0.2 } 
  }
};

export default function ServicesPage() {
  // --- State Management ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  const [services, setServices] = useState([
    { id: '1', name: 'Signature Haircut', category: 'Hair', desc: 'Expert styling and precision cut tailored to your face shape.', time: '60 min', price: 1200, popular: true },
    { id: '2', name: 'Hydra Facial', category: 'Skin Care', desc: 'Deep cleansing and intense hydration for a radiant glow.', time: '90 min', price: 3500, popular: true },
    { id: '3', name: 'Gel Manicure', category: 'Nails', desc: 'Long-lasting high-shine finish with precision cuticle work.', time: '60 min', price: 1500, popular: false },
  ]);

  // --- Brand Palette ---
  const goldBrand = "#D4AF37"; 
  const burgundyBrand = "#4A1D1F"; 
  const pageBg = "#F9F3ED"; 
  const espresso = "#531C22";  
  const mutedTaupe = "#AC9185"; 

  const categories = ['All', 'Hair', 'Skin Care', 'Nails', 'Massage'];
  
  // --- Filtering Logic ---
  const filteredServices = useMemo(() => {
    return services.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [services, searchQuery, activeCategory]);

  // --- Handlers ---
  const handleAddOrUpdate = (formData: any) => {
    if (editData) {
      setServices(services.map(s => s.id === editData.id ? { ...formData, id: editData.id } : s));
    } else {
      const newService = { ...formData, id: Math.random().toString(36).substr(2, 9) };
      setServices([...services, newService]);
    }
    setIsModalOpen(false);
  };

  const deleteService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen p-4 sm:p-6 md:p-8 lg:p-12 max-w-[1600px] mx-auto overflow-x-hidden" 
      style={{ backgroundColor: pageBg, color: espresso }}
    >
      
      {/* HEADER SECTION */}
      <motion.header variants={itemVariants} className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
        <div className="text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-center md:justify-start gap-2 mb-2"
          >
            <Sparkles size={16} style={{ color: goldBrand }} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]" style={{ color: mutedTaupe }}>Catalogue</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight">Service Menu</h2>
        </div>
        
        <motion.button 
          whileHover={{ scale: 1.05, boxShadow: "0 15px 30px -10px rgba(74, 29, 31, 0.25)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { setEditData(null); setIsModalOpen(true); }}
          className="group flex items-center gap-4 px-10 py-5 rounded-2xl bg-white border-2 border-[#4A1D1F] text-[#4A1D1F] font-black text-[11px] uppercase tracking-[0.2em] hover:bg-[#4A1D1F] hover:text-white transition-all duration-300 shadow-sm"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          Add New Service
        </motion.button>
      </motion.header>

      {/* FILTERS & SEARCH SECTION */}
      <motion.div variants={itemVariants} className="flex flex-col xl:flex-row gap-6 mb-12">
        <div className="relative flex-1 group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-[#D4AF37]" size={20} style={{ color: mutedTaupe }} />
          <input 
            type="text"
            placeholder="Search rituals..."
            className="w-full pl-14 pr-6 py-5 bg-white border-2 border-[#E7D8CA] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/10 focus:border-[#D4AF37] transition-all text-base placeholder:text-stone-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 xl:pb-0">
          {categories.map(cat => (
            <motion.button
              key={cat}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all whitespace-nowrap shadow-sm ${
                activeCategory === cat 
                ? 'bg-[#D4AF37] text-white border-transparent' 
                : 'bg-white text-[#AC9185] border-[#E7D8CA] hover:border-[#D4AF37]/50'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* SERVICE GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3 gap-6 md:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => (
            <motion.div 
              layout
              key={service.id} 
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(83, 28, 34, 0.12)" }}
              className="bg-white rounded-[3rem] p-8 border border-[#F1E9E2] flex flex-col justify-between group relative overflow-hidden h-full"
            >
              {/* Decorative Background Element */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#F9F3ED] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

              <div>
                <div className="flex justify-between items-start mb-8">
                  <motion.div 
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className="w-16 h-16 shrink-0 bg-[#FDFCFB] rounded-[1.5rem] border border-[#F1E9E2] flex items-center justify-center text-[#D4AF37] shadow-inner"
                  >
                    <Scissors size={28} />
                  </motion.div>
                  
                  {service.popular && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-[#D4AF37] text-white text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest flex items-center gap-2 shadow-lg z-10"
                    >
                      <Star size={12} fill="white" /> Popular
                    </motion.div>
                  )}
                </div>

                <div className="relative z-10">
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] opacity-40" style={{ color: mutedTaupe }}>{service.category}</span>
                  <h4 className="text-2xl lg:text-3xl font-serif font-bold mt-2 leading-tight group-hover:text-[#4A1D1F] transition-colors">{service.name}</h4>
                  <p className="text-sm mt-4 line-clamp-2 leading-relaxed opacity-70 italic" style={{ color: mutedTaupe }}>{service.desc}</p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-[#F1E9E2] flex items-center justify-between relative z-10">
                <div>
                  <div className="flex items-center text-[10px] font-black uppercase tracking-[0.2em] opacity-50 mb-1">
                    <Clock size={14} className="mr-2" style={{ color: goldBrand }} /> {service.time}
                  </div>
                  <div className="text-3xl font-serif font-bold text-[#531C22]">
                    ₹{service.price.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button 
                    whileHover={{ scale: 1.1, backgroundColor: burgundyBrand, color: '#fff' }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => { setEditData(service); setIsModalOpen(true); }}
                    className="p-4 rounded-2xl border-2 border-[#4A1D1F] text-[#4A1D1F] bg-transparent transition-all shadow-sm"
                  >
                    <Edit3 size={18} />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.1, backgroundColor: '#EF4444', borderColor: '#EF4444', color: '#fff' }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => deleteService(service.id)}
                    className="p-4 rounded-2xl border-2 border-red-50 text-red-300 bg-white transition-all shadow-sm"
                  >
                    <Trash2 size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* MODAL COMPONENT */}
      <AddServiceModal 
        key={editData ? editData.id : 'new-service'} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddOrUpdate} 
        editData={editData} 
      />

      {/* EMPTY STATE */}
      {filteredServices.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-24 bg-white/50 rounded-[3rem] border-2 border-dashed border-stone-200 mt-12"
        >
          <div className="bg-stone-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search size={32} className="text-stone-300" />
          </div>
          <h3 className="text-xl font-serif font-bold text-stone-400">No rituals found matching your search</h3>
          <button 
            onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
            className="mt-4 text-[10px] font-black uppercase tracking-widest text-[#D4AF37] hover:underline"
          >
            Clear all filters
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}