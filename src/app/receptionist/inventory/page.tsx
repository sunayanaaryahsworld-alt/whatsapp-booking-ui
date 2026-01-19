'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Plus, Package, RefreshCcw, MoreVertical, X, 
  CheckCircle2, Loader2, Edit3, Trash2, ArrowUpCircle
} from 'lucide-react';

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
  exit: { x: -50, opacity: 0, transition: { duration: 0.2 } }
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: 'spring', damping: 25, stiffness: 300 } 
  },
  exit: { opacity: 0, scale: 0.9, y: 20 }
};

interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  threshold: number;
  price: string;
  supplier: string;
}

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const [inventoryItems, setInventoryItems] = useState<Product[]>([
    { id: "1", name: "Luxury Shampoo", category: "Hair Care", stock: 45, threshold: 20, price: "₹2,400", supplier: "Beauty Pro" },
    { id: "2", name: "Deep Conditioner", category: "Hair Care", stock: 12, threshold: 15, price: "₹2,950", supplier: "Beauty Pro" },
    { id: "3", name: "Massage Oil", category: "Spa", stock: 30, threshold: 10, price: "₹1,850", supplier: "Wellness Supplies" },
    { id: "4", name: "Facial Cleanser", category: "Skin Care", stock: 5, threshold: 10, price: "₹3,500", supplier: "Derma Solutions" },
    { id: "5", name: "Nail Polish Set", category: "Nails", stock: 60, threshold: 25, price: "₹1,500", supplier: "Nail Art Co." },
  ]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredItems = useMemo(() => {
    return inventoryItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, inventoryItems]);

  const triggerSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  const handleSaveProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const productData = {
      name: formData.get('name') as string,
      category: formData.get('category') as string || (editingProduct?.category || 'Hair Care'),
      stock: parseInt(formData.get('stock') as string),
      price: formData.get('price') as string,
      threshold: editingProduct?.threshold || 10,
      supplier: editingProduct?.supplier || "Direct Vendor",
    };

    if (editingProduct) {
      setInventoryItems(prev => prev.map(item => item.id === editingProduct.id ? { ...item, ...productData } : item));
    } else {
      setInventoryItems(prev => [{ ...productData, id: Math.random().toString(36).substr(2, 9) } as Product, ...prev]);
    }
    setIsModalOpen(false);
    triggerSuccess();
  };

  return (
    <div className="min-h-screen bg-[#F5EBE0]/30 p-4 md:p-8 lg:p-10 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-700">
      
      {/* SUCCESS TOAST */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed bottom-10 right-4 md:right-10 bg-[#4A1D1F] text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 z-[100] border border-[#D4AF37]"
          >
            <CheckCircle2 size={18} className="text-green-400" />
            <span className="text-[10px] font-black uppercase tracking-widest">Inventory Updated</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER */}
      <header className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#4A1D1F]">Inventory Control</h2>
          <p className="text-[#4A1D1F]/70 text-xs md:text-sm font-medium uppercase tracking-widest">Real-time stock management audit</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full xl:w-auto">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => { setIsUpdating(true); setTimeout(() => { setIsUpdating(false); triggerSuccess(); }, 1000); }}
            className="flex-1 sm:flex-none bg-white text-[#4A1D1F] border-2 border-[#D4AF37] px-8 py-4 rounded-2xl flex items-center justify-center space-x-2 font-black uppercase text-[10px] tracking-widest shadow-sm"
          >
            {isUpdating ? <Loader2 size={16} className="animate-spin text-[#D4AF37]" /> : <RefreshCcw size={16} className="text-[#D4AF37]" />}
            <span>Sync</span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
            className="flex-1 sm:flex-none bg-[#4A1D1F] text-white px-8 py-4 rounded-2xl flex items-center justify-center space-x-2 font-black uppercase text-[10px] tracking-widest shadow-lg"
          >
            <Plus size={16} className="text-[#D4AF37]" />
            <span>Add Product</span>
          </motion.button>
        </div>
      </header>

      {/* SEARCH/FILTERS */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#D4AF37] w-5 h-5 transition-colors group-focus-within:text-[#4A1D1F]" />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search catalog..." 
            className="w-full bg-white border-2 border-[#F1E5AC] rounded-[1.5rem] py-5 pl-16 pr-8 text-sm focus:border-[#D4AF37] focus:ring-0 transition-all placeholder:text-[#4A1D1F]/30 text-[#4A1D1F]" 
          />
        </div>
        <div className="flex bg-[#E5DACE] p-1.5 rounded-[1.5rem] overflow-x-auto no-scrollbar shadow-inner border border-[#4A1D1F]/5">
          {['All', 'Hair Care', 'Spa', 'Skin Care', 'Nails'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                selectedCategory === cat ? 'bg-[#4A1D1F] text-white shadow-md' : 'text-[#4A1D1F]/40 hover:text-[#4A1D1F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* INVENTORY TABLE - RESPONCIVE CONTAINER */}
      <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border-2 border-[#F1E5AC] shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-[#FDFBF7] border-b border-[#F1E5AC]">
                <th className="px-10 py-8 text-[10px] font-black text-[#4A1D1F]/50 uppercase tracking-[0.2em]">Product Details</th>
                <th className="px-10 py-8 text-center text-[10px] font-black text-[#4A1D1F]/50 uppercase tracking-[0.2em]">Stock Levels</th>
                <th className="px-10 py-8 text-center text-[10px] font-black text-[#4A1D1F]/50 uppercase tracking-[0.2em]">Status</th>
                <th className="px-10 py-8 text-right text-[10px] font-black text-[#4A1D1F]/50 uppercase tracking-[0.2em]">Action</th>
              </tr>
            </thead>
            <motion.tbody variants={containerVariants} initial="hidden" animate="visible" className="divide-y divide-[#F1E5AC]/50">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => {
                  const isLow = item.stock <= item.threshold;
                  return (
                    <motion.tr key={item.id} layout variants={itemVariants} exit="exit" className="hover:bg-[#FDFBF7] transition-colors group">
                      <td className="px-10 py-7">
                        <div className="flex items-center space-x-5">
                          <div className="w-14 h-14 rounded-2xl bg-white border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shadow-sm group-hover:bg-[#4A1D1F] group-hover:text-white transition-all">
                            <Package size={24} />
                          </div>
                          <div>
                            <p className="text-base font-serif font-bold text-[#4A1D1F]">{item.name}</p>
                            <p className="text-[9px] font-black text-[#D4AF37] uppercase tracking-widest">{item.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-7 text-center">
                        <p className={`text-2xl font-serif font-bold ${isLow ? 'text-red-500' : 'text-[#4A1D1F]'}`}>{item.stock}</p>
                        <p className="text-[9px] font-bold text-[#4A1D1F]/30 uppercase tracking-tighter">Value: {item.price}</p>
                      </td>
                      <td className="px-10 py-7 text-center">
                        <span className={`text-[8px] font-black px-4 py-2 rounded-xl uppercase tracking-widest border ${
                          isLow ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-700 border-green-100'
                        }`}>
                          {isLow ? 'Low Stock Alert' : 'Healthy Stock'}
                        </span>
                      </td>
                      <td className="px-10 py-7 text-right relative">
                        <button 
                          onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)}
                          className={`p-3 rounded-xl transition-all ${activeMenu === item.id ? 'bg-[#4A1D1F] text-white shadow-lg' : 'text-[#4A1D1F]/20 hover:text-[#4A1D1F] hover:bg-[#F1E5AC]/20'}`}
                        >
                          <MoreVertical size={20} />
                        </button>

                        <AnimatePresence>
                          {activeMenu === item.id && (
                            <motion.div ref={menuRef} initial={{ opacity: 0, scale: 0.9, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                              className="absolute right-10 top-16 w-52 bg-white rounded-[1.5rem] shadow-2xl border-2 border-[#D4AF37] z-[999] overflow-hidden"
                            >
                              <button onClick={() => {
                                setInventoryItems(prev => prev.map(i => i.id === item.id ? {...i, stock: i.stock + 10} : i));
                                setActiveMenu(null); triggerSuccess();
                              }} className="w-full flex items-center space-x-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[#4A1D1F]/60 hover:bg-[#FDFBF7] transition-colors">
                                <ArrowUpCircle size={16} className="text-[#D4AF37]" /> <span>Restock (+10)</span>
                              </button>
                              <button onClick={() => { setEditingProduct(item); setIsModalOpen(true); setActiveMenu(null); }} className="w-full flex items-center space-x-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[#4A1D1F]/60 hover:bg-[#FDFBF7] transition-colors border-t border-[#F1E5AC]/30">
                                <Edit3 size={16} className="text-[#D4AF37]" /> <span>Edit Item</span>
                              </button>
                              <button onClick={() => {
                                setInventoryItems(prev => prev.filter(i => i.id !== item.id));
                                setActiveMenu(null); triggerSuccess();
                              }} className="w-full flex items-center space-x-3 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 transition-colors border-t border-[#F1E5AC]/30">
                                <Trash2 size={16} /> <span>Remove</span>
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </motion.tbody> 
          </table>
        </div>
      </div>

      {/* MODAL (BURGUNDY & GOLD) */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-[#4A1D1F]/40 backdrop-blur-sm flex items-center justify-center z-[200] p-4">
            <motion.div variants={modalVariants} initial="hidden" animate="visible" exit="exit" className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative border-2 border-[#D4AF37]">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 p-2 text-[#4A1D1F] hover:bg-[#F5EBE0] rounded-full transition-colors">
                <X size={24} />
              </button>
              
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#4A1D1F] mb-8">
                {editingProduct ? 'Update Stock' : 'Add to Catalog'}
              </h3>

              <form onSubmit={handleSaveProduct} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#4A1D1F]/40 ml-2">Product Name</label>
                  <input name="name" defaultValue={editingProduct?.name || ''} required className="w-full bg-[#FDFBF7] border-2 border-[#F1E5AC] rounded-2xl py-4 px-6 focus:border-[#D4AF37] focus:ring-0 text-[#4A1D1F] font-bold" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4A1D1F]/40 ml-2">Current Stock</label>
                    <input name="stock" type="number" defaultValue={editingProduct?.stock || 0} required className="w-full bg-[#FDFBF7] border-2 border-[#F1E5AC] rounded-2xl py-4 px-6 text-[#4A1D1F] font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4A1D1F]/40 ml-2">Unit Price (₹)</label>
                    <input name="price" defaultValue={editingProduct?.price || '₹'} required className="w-full bg-[#FDFBF7] border-2 border-[#F1E5AC] rounded-2xl py-4 px-6 text-[#4A1D1F] font-bold" />
                  </div>
                </div>
                <motion.button whileHover={{ opacity: 0.9 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-[#4A1D1F] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl transition-all border border-[#D4AF37]">
                  Authorize & Save
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}