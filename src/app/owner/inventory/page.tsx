'use client';

import React, { useState } from 'react';
import {
  Package,
  AlertTriangle,
  IndianRupee,
  Truck,
  Search,
  Filter,
  Plus,
  MoreVertical,
} from 'lucide-react';

// Import the Modal Component we created previously
import AddProductModal from './AddProductModal'; 

type InventoryItem = {
  name: string;
  sku: string;
  category: string;
  stock: number;
  min: number;
  price: number;
  vendor: string;
};

const INVENTORY: InventoryItem[] = [
  {
    name: 'Lavender Essential Oil',
    sku: 'OIL-LAV-001',
    category: 'Oils',
    stock: 5,
    min: 10,
    price: 1799,
    vendor: 'Aroma Essentials India',
  },
  {
    name: 'Eucalyptus Essential Oil',
    sku: 'OIL-EUC-001',
    category: 'Oils',
    stock: 18,
    min: 15,
    price: 1649,
    vendor: 'Aroma Essentials India',
  },
  {
    name: 'Massage Lotion – Unscented',
    sku: 'LOT-UNS-001',
    category: 'Lotions',
    stock: 8,
    min: 20,
    price: 1325,
    vendor: 'Spa Essentials India',
  },
  {
    name: 'Hot Stones Set (12 pcs)',
    sku: 'EQP-HST-001',
    category: 'Equipment',
    stock: 4,
    min: 3,
    price: 6499,
    vendor: 'Wellness Tools India',
  },
  {
    name: 'Face Mask – Hydrating',
    sku: 'SKN-HYD-001',
    category: 'Skincare',
    stock: 25,
    min: 20,
    price: 2299,
    vendor: 'Beauty Pro India',
  },
  {
    name: 'Disposable Face Cradle Covers',
    sku: 'SUP-FCC-001',
    category: 'Supplies',
    stock: 150,
    min: 100,
    price: 18,
    vendor: 'Spa Essentials India',
  },
  {
    name: 'Tea Tree Oil',
    sku: 'OIL-TEA-001',
    category: 'Oils',
    stock: 3,
    min: 10,
    price: 1499,
    vendor: 'Aroma Essentials India',
  },
  {
    name: 'Warm Towel Cabinet',
    sku: 'EQP-TWC-001',
    category: 'Equipment',
    stock: 2,
    min: 2,
    price: 17999,
    vendor: 'Wellness Tools India',
  },
];

export default function InventoryPage() {
  // State to manage Modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-8\">
      
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-serif font-bold text-cocoa">
            Inventory
          </h1>
          <p className="text-sm text-taupe mt-1">
            Track products and manage stock levels
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-borderSoft text-cocoa text-sm font-bold hover:bg-sand transition">
            <Truck className="w-4 h-4 text-taupe" />
            Purchase Order
          </button>
          
          {/* CONNECTED BUTTON: Opens the Modal */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-pearl text-sm font-bold hover:bg-goldDark transition shadow-soft"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Package} label="Total Products" value="8" />
        <StatCard icon={AlertTriangle} label="Low Stock" value="3" warning />
        <StatCard icon={IndianRupee} label="Inventory Value" value="₹1,77,644" />
        <StatCard icon={Truck} label="Vendors" value="4" />
      </div>

      {/* ================= SEARCH ================= */}
      <div className="flex justify-between items-center">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-3 text-taupe" />
          <input
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-borderSoft bg-pearl text-sm focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-xl border border-borderSoft text-sm font-bold text-cocoa hover:bg-sand">
            <Filter className="w-4 h-4 inline mr-1" />
            Filters
          </button>
          <button className="px-4 py-2 rounded-xl border border-borderSoft text-sm font-bold text-cocoa hover:bg-sand">
            Export
          </button>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-pearl rounded-2xl border border-borderSoft shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-linen text-taupe">
            <tr>
              <th className="text-left px-6 py-3">Product</th>
              <th className="text-left px-4 py-3">SKU</th>
              <th className="text-left px-4 py-3">Category</th>
              <th className="text-left px-4 py-3">Stock Level</th>
              <th className="text-right px-4 py-3">Price</th>
              <th className="text-left px-4 py-3">Vendor</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {INVENTORY.map((item, i) => {
              const status =
                item.stock < item.min
                  ? 'Critical'
                  : item.stock === item.min
                  ? 'Low'
                  : 'Good';

              return (
                <tr
                  key={i}
                  className="border-t border-borderSoft hover:bg-sand/40 transition"
                >
                  <td className="px-6 py-4 font-bold text-cocoa">
                    {item.name}
                  </td>
                  <td className="px-4 py-4 text-taupe">{item.sku}</td>
                  <td className="px-4 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-sand text-cocoa">{item.category}</span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="text-xs font-bold text-cocoa mb-1">
                      {item.stock} / {item.min}
                    </div>
                    <div className="h-2 bg-linen rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          status === 'Good'
                            ? 'bg-gold'
                            : status === 'Low'
                            ? 'bg-gold'
                            : 'bg-rose'
                        }`} style={{ width: `${Math.min((item.stock / item.min) * 100, 100)}%` }} />
                    </div>
                  </td>

                  <td className="px-4 py-4 text-right font-bold text-cocoa">
                    ₹{item.price.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-4 text-taupe">{item.vendor}</td>
                  <td className="px-4 py-4 text-right">
                    <MoreVertical className="w-4 h-4 text-taupe cursor-pointer" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ================= MODAL ================= */}
      <AddProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </div>
  );
}

/* ================= STAT CARD ================= */
function StatCard({
  icon: Icon,
  label,
  value,
  warning,
}: {
  icon: any;
  label: string;
  value: string;
  warning?: boolean;
}) {
  return (
    <div className="bg-pearl border border-borderSoft rounded-2xl p-5 shadow-card">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs text-taupe font-bold">{label}</p>
          <p className="text-2xl font-bold text-cocoa">{value}</p>
        </div>
        <div className={`p-3 rounded-xl ${warning ? 'bg-rose/10 text-rose' : 'bg-sand text-cocoa'}`}>
          <Icon className="w-5 h-5 text-taupe" />
        </div>
      </div>
    </div>
  );
}