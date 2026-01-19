'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Plus, Filter, Download, Printer, 
  X, Check, IndianRupee, Scissors, CreditCard, 
  Banknote, Smartphone, AlertCircle, Clock, CreditCard as CardIcon
} from 'lucide-react';

interface Invoice {
  id: string;
  client: string;
  date: string;
  amount: number;
  method: string;
  status: 'Paid' | 'Pending';
  services: string;
}

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'Pending' | 'Paid'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [selectedMethods, setSelectedMethods] = useState<string[]>(['UPI', 'Card', 'Cash']);

  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: 'INV-2026-001', client: 'Ananya Sharma', date: 'Jan 10, 2026', amount: 2450, method: 'Card', status: 'Paid', services: 'Haircut, Spa' },
    { id: 'INV-2026-002', client: 'Rohan Malhotra', date: 'Jan 10, 2026', amount: 850, method: 'Cash', status: 'Paid', services: 'Beard Trim' },
    { id: 'INV-2026-003', client: 'Priya Deshmukh', date: 'Jan 10, 2026', amount: 3200, method: 'UPI', status: 'Pending', services: 'Facial, Waxing' },
  ]);

  const [newInv, setNewInv] = useState({
    client: '',
    services: '',
    subtotal: '',
    method: 'UPI' as 'UPI' | 'Card' | 'Cash',
    status: 'Paid' as 'Paid' | 'Pending'
  });

  const handlePrint = (inv: Invoice) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head><title>Print Invoice ${inv.id}</title></head>
          <body style="font-family: sans-serif; padding: 40px;">
            <h1>INVOICE: ${inv.id}</h1><hr/>
            <p><strong>Client:</strong> ${inv.client}</p>
            <p><strong>Date:</strong> ${inv.date}</p>
            <p><strong>Services:</strong> ${inv.services}</p>
            <p><strong>Method:</strong> ${inv.method}</p>
            <p><strong>Status:</strong> ${inv.status}</p>
            <h2 style="color: #4A1D1F;">Total Amount: ₹${inv.amount.toLocaleString('en-IN')}</h2>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleDownload = (inv: Invoice) => {
    const content = `INVOICE: ${inv.id}\nClient: ${inv.client}\nAmount: INR ${inv.amount.toLocaleString('en-IN')}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${inv.id}.txt`;
    link.click();
  };

  const togglePaidStatus = (id: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === id ? { ...inv, status: inv.status === 'Paid' ? 'Pending' : 'Paid' } : inv
    ));
  };

  const handleAddInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const sub = Number(newInv.subtotal);
    const total = sub * 1.18;
    const entry: Invoice = {
      id: `INV-2026-0${invoices.length + 1}`,
      client: newInv.client,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      amount: total,
      method: newInv.method,
      status: newInv.status,
      services: newInv.services
    };
    setInvoices([entry, ...invoices]);
    setIsModalOpen(false);
    setNewInv({ client: '', services: '', subtotal: '', method: 'UPI', status: 'Paid' });
  };

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      const matchesSearch = inv.client.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            inv.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === 'All' ? true : inv.status === activeTab;
      const matchesMethod = selectedMethods.includes(inv.method);
      return matchesSearch && matchesTab && matchesMethod;
    });
  }, [searchQuery, activeTab, selectedMethods, invoices]);

  const toggleMethod = (method: string) => {
    setSelectedMethods(prev => 
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  return (
    <div className="relative min-h-screen bg-[#F5EBE0]/30 space-y-6 md:space-y-8 p-4 md:p-8 pb-20 overflow-x-hidden">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#2D1B1C]">Billing & GST</h2>
          <p className="text-[#2D1B1C]/60 text-sm">Revenue: ₹{invoices.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString('en-IN')}</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full md:w-auto bg-[#4A1D1F] text-white px-6 md:px-8 py-4 rounded-2xl flex items-center justify-center space-x-2 font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all active:scale-95"
        >
          <Plus size={18} /> <span>New Invoice</span>
        </button>
      </header>

      {/* Toolbar - Now White */}
      <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-4 md:p-6 shadow-sm border border-[#2D1B1C]/5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex bg-[#F5EBE0]/50 p-1 rounded-2xl w-full lg:w-fit overflow-x-auto no-scrollbar">
            {['All', 'Pending', 'Paid'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`flex-1 lg:flex-none px-6 md:px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeTab === tab ? 'bg-[#4A1D1F] text-white shadow-lg' : 'text-[#2D1B1C]/40 hover:text-[#4A1D1F]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2D1B1C]/30" size={16} />
              <input 
                type="text" 
                placeholder="Search Client or ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F5EBE0]/30 border-none rounded-2xl py-3.5 pl-12 pr-6 text-xs outline-none focus:ring-2 ring-[#4A1D1F]/20" 
              />
            </div>
            <button 
              onClick={() => setIsFilterSidebarOpen(true)}
              className={`p-3.5 rounded-2xl transition-all ${
                isFilterSidebarOpen ? 'bg-[#4A1D1F] text-white' : 'bg-[#F5EBE0]/30 text-[#2D1B1C]/60 hover:bg-[#4A1D1F] hover:text-white'
              }`}
            >
              <Filter size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Table - Now White */}
      <div className="bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-sm border border-[#2D1B1C]/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="text-[10px] font-black text-[#2D1B1C]/40 uppercase tracking-widest bg-[#F5EBE0]/20">
                <th className="px-8 py-5">Invoice Details</th>
                <th className="px-8 py-5">Services</th>
                <th className="px-8 py-5 text-right">Amount (Incl. GST)</th>
                <th className="px-8 py-5 text-center">Method</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2D1B1C]/5">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#F5EBE0]/10 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="text-xs font-black text-[#4A1D1F]">{inv.id}</div>
                    <div className="text-sm font-bold text-[#2D1B1C] mt-0.5">{inv.client}</div>
                    <div className="text-[10px] text-[#2D1B1C]/40 mt-1">{inv.date}</div>
                  </td>
                  <td className="px-8 py-6 text-xs text-[#2D1B1C]/60 italic font-medium">{inv.services}</td>
                  <td className="px-8 py-6 text-sm font-black text-[#2D1B1C] text-right">₹{inv.amount.toLocaleString('en-IN')}</td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-[10px] font-bold text-[#2D1B1C]/60 bg-[#F5EBE0]/30 px-3 py-1 rounded-lg border border-[#2D1B1C]/5">{inv.method}</span>
                  </td>
                  <td className="px-8 py-6">
                    <button 
                      onClick={() => togglePaidStatus(inv.id)}
                      className={`text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter transition-all hover:scale-105 active:scale-95 ${
                        inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {inv.status}
                    </button>
                  </td>
                  <td className="px-8 py-6 text-center space-x-4 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all">
                    <button onClick={() => handlePrint(inv)} className="text-[#2D1B1C]/30 hover:text-[#4A1D1F] transition-colors"><Printer size={16} /></button>
                    <button onClick={() => handleDownload(inv)} className="text-[#2D1B1C]/30 hover:text-[#4A1D1F] transition-colors"><Download size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Filter Sidebar */}
      <AnimatePresence>
        {isFilterSidebarOpen && (
          <div className="fixed inset-0 z-[200] flex justify-end">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#2D1B1C]/40 backdrop-blur-sm" onClick={() => setIsFilterSidebarOpen(false)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="relative bg-white w-full max-w-[320px] h-full shadow-2xl p-8 overflow-y-auto">
                <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-serif font-bold text-[#2D1B1C]">Refine Search</h3>
                <button onClick={() => setIsFilterSidebarOpen(false)} className="p-2 hover:bg-[#4A1D1F]/5 rounded-full"><X /></button>
              </div>
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#4A1D1F] mb-4">Payment Method</p>
                  <div className="space-y-3">
                    {['UPI', 'Card', 'Cash'].map(method => (
                      <label key={method} className="flex items-center space-x-3 cursor-pointer group">
                        <div onClick={() => toggleMethod(method)} className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${selectedMethods.includes(method) ? 'bg-[#4A1D1F] border-[#4A1D1F]' : 'border-[#2D1B1C]/20'}`}>
                          {selectedMethods.includes(method) && <Check size={12} className="text-white" />}
                        </div>
                        <span className="text-sm font-bold text-[#2D1B1C]/70 group-hover:text-[#4A1D1F]">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button onClick={() => {setSelectedMethods(['UPI', 'Card', 'Cash']); setActiveTab('All'); setSearchQuery('');}} className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-[#4A1D1F]/40 hover:text-[#4A1D1F] transition-all border-t border-[#2D1B1C]/5 mt-10">Reset All Filters</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Create Invoice Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#2D1B1C]/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
            <motion.form 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              onSubmit={handleAddInvoice} 
              className="relative bg-white w-full max-w-xl rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl max-h-[95vh] overflow-y-auto"
            >
              <div className="bg-[#4A1D1F] p-6 md:p-8 text-white flex justify-between items-center sticky top-0 z-10">
                <div>
                  <h3 className="text-xl md:text-2xl font-serif font-bold">Create Tax Invoice</h3>
                  <p className="text-white/50 text-[10px] uppercase tracking-widest mt-1">Serial: INV-2026-00{invoices.length + 1}</p>
                </div>
                <button type="button" onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-all"><X size={20} /></button>
              </div>
              <div className="p-6 md:p-8 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest">Client Name</label>
                    <input required type="text" placeholder="e.g. Ananya S." className="w-full bg-[#F5EBE0]/30 border-2 border-transparent rounded-2xl py-4 px-6 text-sm outline-none focus:border-[#4A1D1F]/20 text-[#2D1B1C]" value={newInv.client} onChange={(e)=>setNewInv({...newInv, client: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest">Services</label>
                    <input required type="text" placeholder="Hair, Facial, etc." className="w-full bg-[#F5EBE0]/30 border-2 border-transparent rounded-2xl py-4 px-6 text-sm outline-none focus:border-[#4A1D1F]/20 text-[#2D1B1C]" value={newInv.services} onChange={(e)=>setNewInv({...newInv, services: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest">Base Amount (₹)</label>
                    <input required type="number" placeholder="0.00" className="w-full bg-[#F5EBE0]/30 border-2 border-transparent rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:border-[#4A1D1F]/20 text-[#2D1B1C]" value={newInv.subtotal} onChange={(e)=>setNewInv({...newInv, subtotal: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest">Payment Method</label>
                    <select className="w-full bg-[#F5EBE0]/30 border-2 border-transparent rounded-2xl py-4 px-6 text-sm outline-none focus:border-[#4A1D1F]/20 text-[#2D1B1C] appearance-none" value={newInv.method} onChange={(e)=>setNewInv({...newInv, method: e.target.value as any})}>
                      <option value="UPI">UPI Transfer</option>
                      <option value="Card">Credit/Debit Card</option>
                      <option value="Cash">Cash Payment</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-[#4A1D1F] uppercase tracking-widest">Invoice Status</label>
                  <div className="flex p-1.5 bg-[#2D1B1C]/5 rounded-2xl space-x-2">
                    <button type="button" onClick={() => setNewInv({...newInv, status: 'Paid'})} className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${newInv.status === 'Paid' ? 'bg-green-600 text-white shadow-lg' : 'text-[#2D1B1C]/40 hover:bg-[#F5EBE0]/50'}`}>
                      <Check size={14} /> <span className="hidden xs:inline">Mark as Paid</span>
                    </button>
                    <button type="button" onClick={() => setNewInv({...newInv, status: 'Pending'})} className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${newInv.status === 'Pending' ? 'bg-orange-500 text-white shadow-lg' : 'text-[#2D1B1C]/40 hover:bg-[#F5EBE0]/50'}`}>
                      <AlertCircle size={14} /> <span className="hidden xs:inline">Keep Pending</span>
                    </button>
                  </div>
                </div>
                <div className="pt-6 border-t border-[#2D1B1C]/5 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left">
                    <p className="text-[10px] font-black text-[#4A1D1F]/40 uppercase tracking-widest leading-none">Total (Incl. 18% GST)</p>
                    <p className="text-3xl font-serif font-bold text-[#2D1B1C] mt-1">₹{(Number(newInv.subtotal) * 1.18).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                  </div>
                  <button type="submit" className="w-full md:w-auto bg-[#4A1D1F] text-white px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-2xl hover:bg-[#3D181A] transition-all flex items-center justify-center space-x-2 active:scale-95">
                    <Check size={20} /> <span>Save Invoice</span>
                  </button>
                </div>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}