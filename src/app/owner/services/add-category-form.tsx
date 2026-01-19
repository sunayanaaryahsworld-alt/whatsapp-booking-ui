'use client';

import React from 'react';
import { X, Tag, Image as ImageIcon, LayoutGrid } from 'lucide-react';

interface AddCategoryFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddCategoryForm({ isOpen, onClose }: AddCategoryFormProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1050] flex justify-end">

      {/* BACKDROP */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-cocoa/40 backdrop-blur-sm transition-opacity"
      />

      {/* SLIDE-OUT PANEL */}
      <div className="relative h-full w-full max-w-md bg-pearl shadow-2xl animate-in slide-in-from-right duration-300 border-l border-borderSoft flex flex-col">

        {/* === HEADER (Z-Pattern: Top Left to Top Right) === */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-borderSoft bg-linen/50 backdrop-blur-md z-10">
          <div>
            <h2 className="text-xl font-bold font-serif text-cocoa">Add Category</h2>
            <p className="text-xs text-taupe mt-1">Group your services (e.g., Hair, Spa, Nails)</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white rounded-full transition-colors text-taupe hover:text-cocoa"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* === BODY (F-Pattern: Vertical Scanning) === */}
        <form className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-pearl">

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-gold border-b border-gold/20 pb-2 flex items-center gap-2">
              <LayoutGrid className="w-3 h-3" /> Category Details
            </label>

            <div className="group">
              <label className="text-xs font-bold text-cocoa mb-1.5 block">Category Name</label>
              <input
                type="text"
                placeholder="e.g. Massage Therapy"
                className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>

            <div className="group">
              <label className="text-xs font-bold text-cocoa mb-1.5 block">Description <span className="font-normal text-taupe opacity-60">(Optional)</span></label>
              <textarea
                rows={3}
                placeholder="Brief description of this category..."
                className="w-full p-3 bg-white border border-borderSoft rounded-xl text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all resize-none"
              />
            </div>

            <div className="group">
              <label className="text-xs font-bold text-cocoa mb-1.5 block">Cover Image</label>
              <div className="border-2 border-dashed border-borderSoft rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-linen/30 transition-colors cursor-pointer">
                <div className="p-3 bg-linen rounded-full mb-2 text-gold">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <p className="text-xs text-taupe font-medium">Click to upload image</p>
                <p className="text-[10px] text-taupe/60 mt-1">SVG, PNG, JPG (Max 2MB)</p>
              </div>
            </div>
          </div>

        </form>

        {/* === FOOTER (Z-Pattern: Bottom Action Flow) === */}
        <div className="p-6 border-t border-borderSoft bg-linen/30 flex gap-3 z-10">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3.5 border border-borderSoft rounded-xl text-xs font-bold uppercase tracking-wider text-taupe hover:bg-white hover:text-cocoa transition-all"
          >
            Cancel
          </button>
          <button
            className="flex-1 px-4 py-3.5 bg-gold text-pearl rounded-xl text-xs font-bold uppercase tracking-wider shadow-soft hover:bg-goldDark hover:shadow-lg transition-all transform active:scale-[0.98]"
          >
            Create Category
          </button>
        </div>

      </div>
    </div>
  );
}