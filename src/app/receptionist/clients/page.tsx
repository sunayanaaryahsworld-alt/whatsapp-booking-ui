'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Plus, Filter, MoreVertical, 
  Star, User, Mail, Phone, History, Wallet, CheckCircle2, ChevronDown
} from 'lucide-react';
import AppointmentFormDrawer from '@/app/receptionist/appointments/AppointmentFormDrawer'; 
import RegisterClientModal from './RegisterClientModal'; 
import ClientPortfolio from './ClientPortfolio';

// Animation configurations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 260, damping: 20 } 
  }
};

// Main Component
export default function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClientId, setSelectedClientId] = useState<string | null>("v.sharma@email.com");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [filterTier, setFilterTier] = useState<string>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'portfolio'>('list');

  const [clients, setClients] = useState([
    { id: "1", name: "Vihaan Sharma", email: "v.sharma@email.com", phone: "+91 98765 43210", tier: "Platinum", visits: 42, spent: 84200, initials: "VS", tierColor: "bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]", address: "Sector 44, Gurgaon", medicalNotes: "Allergic to specific hair dyes." },
    { id: "2", name: "Ananya Iyer", email: "ananya.i@email.com", phone: "+91 91234 56789", tier: "Gold", visits: 18, spent: 32500, initials: "AI", tierColor: "bg-[#FFFBEB] text-[#D97706] border-[#FEF3C7]" },
    { id: "3", name: "Arjun Malhotra", email: "arjun.m@email.com", phone: "+91 88776 55443", tier: "Silver", visits: 12, spent: 14000, initials: "AM", tierColor: "bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]" },
    { id: "4", name: "Sanya Gupta", email: "sanya.g@email.com", phone: "+91 77665 44332", tier: null, visits: 5, spent: 6200, initials: "SG", tierColor: "bg-gray-50 text-gray-500 border-gray-100" },
    { id: "5", name: "Rohan Deshmukh", email: "rohan.d@email.com", phone: "+91 99001 12233", tier: "Gold", visits: 15, spent: 28900, initials: "RD", tierColor: "bg-[#FFFBEB] text-[#D97706] border-[#FEF3C7]" },
    { id: "6", name: "Priya Nair", email: "p.nair@email.com", phone: "+91 95550 12345", tier: "Platinum", visits: 28, spent: 55000, initials: "PN", tierColor: "bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]" },
  ]);

  const handleSaveNewClient = (fullFormData: any) => {
    const initials = fullFormData.name.split(' ').map((n: string) => n[0]).join('').toUpperCase();
    const tierColors: Record<string, string> = {
      'Platinum': 'bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]',
      'Gold': 'bg-[#FFFBEB] text-[#D97706] border-[#FEF3C7]',
      'Silver': 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]',
      'Standard': 'bg-gray-50 text-gray-400 border-gray-100'
    };

    const clientEntry = {
      id: Date.now().toString(),
      ...fullFormData, 
      initials: initials || '??',
      tierColor: tierColors[fullFormData.tier] || tierColors['Standard']
    };
    setClients([clientEntry, ...clients]);
    setIsRegisterModalOpen(false);
  };

  const filteredClients = useMemo(() => {
    return clients.filter(client => {
      const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            client.phone.includes(searchTerm);
      const matchesFilter = filterTier === 'All' || (client.tier || 'Standard') === filterTier;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filterTier, clients]);

  const selectedClient = useMemo(() => 
    clients.find(c => c.email === selectedClientId), 
  [selectedClientId, clients]);

  if (viewMode === 'portfolio' && selectedClient) {
    return <ClientPortfolio client={selectedClient} onBack={() => setViewMode('list')} />;
  }

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={containerVariants}
      className="min-h-screen bg-[#F9F3ED] p-4 md:p-8 lg:p-10 space-y-6"
    >
      <AppointmentFormDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      
      <RegisterClientModal 
        isOpen={isRegisterModalOpen} 
        onClose={() => setIsRegisterModalOpen(false)} 
        onSave={handleSaveNewClient}
      />

      {/* Header Section */}
      <motion.header variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#531C22]">Client Directory</h2>
          <p className="text-[#AC9185] text-sm italic">Managing {clients.length} registered Indian clients</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsRegisterModalOpen(true)}
          className="bg-white border-2 border-[#D4AF37] text-[#531C22] px-6 py-4 rounded-[2rem] flex items-center space-x-2 font-black text-xs uppercase tracking-widest shadow-sm hover:shadow-lg transition-all"
        >
          <Plus size={18} className="text-[#D4AF37]" />
          <span>Register New Client</span>
        </motion.button>
      </motion.header>

      {/* Search and Filters */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#D4AF37] w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by name, email, or mobile..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#E7D8CA] rounded-2xl py-4 pl-14 pr-6 text-sm focus:ring-2 ring-[#D4AF37]/20 outline-none transition-all placeholder:text-[#AC9185]/40 text-[#531C22]" 
          />
        </div>

        <div className="relative">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`w-full lg:w-auto px-8 py-4 rounded-2xl flex items-center justify-center space-x-3 font-bold transition-all border-2 ${
              filterTier !== 'All' ? 'bg-[#D4AF37] text-white border-[#D4AF37]' : 'bg-white text-[#AC9185] border-[#E7D8CA]'
            }`}
          >
            <Filter size={18} />
            <span className="uppercase text-[11px] tracking-widest">{filterTier === 'All' ? 'Filter by Tier' : filterTier}</span>
            <ChevronDown size={14} className={`transition-transform duration-300 ${isFilterOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isFilterOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-full lg:w-48 bg-white rounded-2xl shadow-2xl z-50 p-2 border border-[#E7D8CA]"
              >
                {['All', 'Platinum', 'Gold', 'Silver', 'Standard'].map((tier) => (
                  <button
                    key={tier}
                    onClick={() => { setFilterTier(tier); setIsFilterOpen(false); }}
                    className="w-full text-left px-4 py-3 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#F9F3ED] transition-colors"
                  >
                    {tier}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Client List */}
        <motion.div variants={itemVariants} className="lg:col-span-7 xl:col-span-8 space-y-4">
          <div className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] overflow-hidden shadow-sm border border-white">
            {filteredClients.map((client) => (
              <div 
                key={client.email} 
                onClick={() => setSelectedClientId(client.email)}
                className={`flex items-center justify-between p-6 hover:bg-[#F9F3ED]/50 transition-all cursor-pointer ${
                  selectedClientId === client.email ? 'bg-[#F9F3ED]' : ''
                } border-b border-[#E7D8CA]/30 last:border-0`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold border-2 ${
                    selectedClientId === client.email ? 'bg-[#531C22] text-[#D4AF37] border-[#D4AF37]' : 'bg-white text-[#AC9185] border-[#E7D8CA]/30'
                  }`}>
                    {client.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-serif font-bold text-[#531C22]">{client.name}</p>
                      {client.tier && (
                        <span className={`text-[8px] font-black px-2 py-0.5 rounded-lg border uppercase ${client.tierColor}`}>
                          {client.tier}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#AC9185]">{client.phone}</p>
                  </div>
                </div>
                <MoreVertical size={18} className="text-[#E7D8CA]" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Sticky Detail Panel */}
        <motion.div variants={itemVariants} className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-8 h-fit">
          <AnimatePresence mode="wait">
            {selectedClient ? (
              <motion.div 
                key={selectedClient.email}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[3rem] p-8 shadow-xl border border-[#D4AF37]/10 space-y-8"
              >
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-[#F9F3ED] rounded-[2rem] mx-auto flex items-center justify-center text-[#531C22] text-3xl font-serif">
                    {selectedClient.initials}
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-[#531C22]">{selectedClient.name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D4AF37] mt-1">
                      {selectedClient.tier || 'Standard'} Member
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#F9F3ED] p-5 rounded-2xl text-center">
                    <History size={18} className="mx-auto mb-2 text-[#D4AF37]" />
                    <p className="text-[10px] font-bold text-[#531C22] uppercase">{selectedClient.visits} Visits</p>
                  </div>
                  <div className="bg-[#F9F3ED] p-5 rounded-2xl text-center">
                    <Wallet size={18} className="mx-auto mb-2 text-[#D4AF37]" />
                    <p className="text-[10px] font-bold text-[#531C22] uppercase">₹{(selectedClient.spent/1000).toFixed(1)}k</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button onClick={() => setIsDrawerOpen(true)} className="w-full bg-[#531C22] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-[#3D181A] transition-all">
                    Book Appointment
                  </button>
                  <button onClick={() => setViewMode('portfolio')} className="w-full bg-white border-2 border-[#D4AF37]/20 text-[#531C22] py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:border-[#D4AF37] transition-all">
                    View Portfolio
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/50 rounded-[3rem] p-8 border-2 border-dashed border-[#E7D8CA] flex flex-col items-center justify-center h-[400px]">
                <User size={48} className="text-[#E7D8CA] mb-4" />
                <p className="text-xs font-serif text-[#AC9185]">Select a guest to view details</p>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}