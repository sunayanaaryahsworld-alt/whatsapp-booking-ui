'use client';

import { X } from 'lucide-react';

export default function AddBranchForm({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  const inputClass =
    'w-full bg-linen border border-borderSoft rounded-xl px-4 py-2.5 text-sm text-cocoa focus:outline-none focus:ring-1 focus:ring-gold';

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-cocoa/30">
      <div className="w-full max-w-md bg-pearl h-full shadow-float p-6">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold">Add New Branch</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="space-y-4">
          <input className={inputClass} placeholder="Branch Name" />
          <input className={inputClass} placeholder="Address" />
          <input className={inputClass} placeholder="Phone Number" />
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border border-borderSoft rounded-xl py-2 text-sm"
          >
            Cancel
          </button>
          <button className="flex-1 bg-gold hover:bg-goldDark text-pearl rounded-xl py-2 text-sm font-bold">
            Save Branch
          </button>
        </div>
      </div>
    </div>
  );
}
