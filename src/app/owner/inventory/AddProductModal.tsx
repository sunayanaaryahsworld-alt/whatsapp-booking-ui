'use client';

import React from 'react';
import { X, Upload, DollarSign, Hash, Layers, Package, Truck, Tag } from 'lucide-react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddProductModal({ isOpen, onClose }: AddProductModalProps) {
  if (!isOpen) return null;

  return (
    // Overlay
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4 z-50">
      <div 
        className="absolute inset-0 bg-cocoa/20 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-pearl rounded-2xl shadow-float transform transition-all animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-borderSoft shrink-0">
          <div>
            <h2 className="text-xl font-serif font-bold text-cocoa">Add New Product</h2>
            <p className="text-sm text-taupe mt-1">Enter product details for inventory tracking</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-taupe hover:text-cocoa hover:bg-linen rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          <form className="space-y-6">
            
            {/* Image Upload Section */}
            <div className="w-full">
              <label className="block text-sm font-bold text-cocoa mb-2">Product Image</label>
              <div className="border-2 border-dashed border-borderSoft rounded-xl bg-linen/50 p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-gold/50 transition-colors group">
                <div className="p-3 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                  <Upload className="w-6 h-6 text-gold" />
                </div>
                <p className="text-sm font-medium text-cocoa">Click to upload image</p>
                <p className="text-xs text-taupe mt-1">SVG, PNG, JPG or GIF (max. 800x800px)</p>
              </div>
            </div>

            {/* General Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputGroup label="Product Name" icon={Tag} placeholder="e.g. Lavender Oil" />
              <InputGroup label="SKU" icon={Hash} placeholder="e.g. OIL-LAV-001" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
               {/* Category Select */}
               <div className="space-y-2">
                <label className="text-sm font-bold text-cocoa">Category</label>
                <div className="relative">
                  <Layers className="absolute left-3 top-1/2 -translate-y-1/2 text-taupe w-4 h-4" />
                  <select className="w-full bg-linen border border-borderSoft rounded-xl py-2.5 pl-10 pr-4 text-cocoa focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold appearance-none cursor-pointer">
                    <option>Select Category</option>
                    <option>Oils</option>
                    <option>Lotions</option>
                    <option>Skincare</option>
                    <option>Equipment</option>
                  </select>
                </div>
              </div>
              <InputGroup label="Vendor" icon={Truck} placeholder="e.g. AromaSupply Co." />
            </div>

            {/* Pricing & Inventory */}
            <div className="p-4 bg-linen/30 rounded-xl border border-borderSoft space-y-4">
              <h3 className="text-sm font-bold text-cocoa uppercase tracking-wider">Inventory & Pricing</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputGroup label="Price" icon={DollarSign} placeholder="0.00" type="number" />
                <InputGroup label="Current Stock" icon={Package} placeholder="0" type="number" />
                
                {/* Low Stock Threshold */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-cocoa flex items-center gap-1">
                    Min Level 
                    <span className="text-xs font-normal text-taupe">(Alert)</span>
                  </label>
                  <input 
                    type="number" 
                    placeholder="10"
                    className="w-full bg-linen border border-borderSoft rounded-xl py-2.5 px-4 text-cocoa focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  />
                </div>
              </div>
            </div>

          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-borderSoft bg-linen/20 shrink-0 rounded-b-2xl">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-bold text-taupe hover:text-cocoa transition-colors"
          >
            Cancel
          </button>
          <button 
            className="bg-gold hover:bg-goldDark text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-soft hover:shadow-lg transition-all transform active:scale-95 flex items-center gap-2"
          >
            <Package size={16} />
            Save Product
          </button>
        </div>

      </div>
    </div>
  );
}

// Reusable Input Component to keep code clean
const InputGroup = ({ label, icon: Icon, placeholder, type = "text" }: any) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-cocoa">{label}</label>
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-taupe w-4 h-4" />
      <input 
        type={type}
        placeholder={placeholder}
        className="w-full bg-linen border border-borderSoft rounded-xl py-2.5 pl-10 pr-4 text-cocoa focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all placeholder:text-taupe/50"
      />
    </div>
  </div>
);