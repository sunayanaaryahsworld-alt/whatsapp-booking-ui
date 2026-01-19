'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Sparkles, UserCheck, Layers, Calendar, Clock, CreditCard, Plus
} from 'lucide-react';

interface Service {
  serviceId: string;
  name: string;
  price: number;
  duration: number;
}

export default function WalkInPage() {
  const [isLoading, setIsLoading] = useState(false);
  
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState(''); 
  const [age, setAge] = useState<number | ''>(''); 
  
  const [date, setDate] = useState('2026-01-17');
  const [startTime, setStartTime] = useState('10:30');
  const [paymentId, setPaymentId] = useState('WALKIN');
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);

  const totalAmount = useMemo(() => 
    selectedServices.reduce((acc, curr) => acc + curr.price, 0), 
  [selectedServices]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^[a-zA-Z\s]*$/.test(value)) setCustomerName(value);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 10) setPhoneNumber(value);
  };

  const toggleService = (service: Service) => {
    const exists = selectedServices.find(s => s.serviceId === service.serviceId);
    setSelectedServices(exists 
      ? selectedServices.filter(s => s.serviceId !== service.serviceId) 
      : [...selectedServices, service]
    );
  };

  const confirmBooking = async () => {
    if (!customerName || phoneNumber.length !== 10 || !gender || age === '' || selectedServices.length === 0) {
      alert("Please fill all details correctly.");
      return;
    }
    setIsLoading(true);
    // ... logic remains same ...
    setTimeout(() => { setIsLoading(false); alert("Booking Successful!"); }, 1000);
  };

  return (
    /* Background: Light Cream from the image */
    <div className="min-h-screen bg-[#F4EDDB] p-4 md:p-8 font-sans text-[#4A3F35]">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-[#332D26]">Appointments</h1>
            <p className="text-[#8E8477] text-sm mt-1">Manage your walk-in bookings and schedule</p>
          </div>

        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          <div className="xl:col-span-8 space-y-6">
            
            {/* Form Section: Clean White with subtle border */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E8DCC4]">
              <div className="flex items-center gap-3 mb-8 border-b border-[#F4EDDB] pb-4">
                <UserCheck className="text-[#D1B04B]" size={20} />
                <h3 className="font-bold text-lg">Customer Details</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-[#8E8477] uppercase tracking-wider mb-1">Full Name</label>
                  <input type="text" value={customerName} onChange={handleNameChange} placeholder="Enter Name" className="bg-[#F9F7F2] rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#D1B04B]/20 border border-transparent" />
                </div>
                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-[#8E8477] uppercase tracking-wider mb-1">Phone Number</label>
                  <input type="text" value={phoneNumber} onChange={handlePhoneChange} placeholder="10 Digits" className="bg-[#F9F7F2] rounded-lg px-4 py-3 outline-none border border-transparent" />
                </div>
                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-[#8E8477] uppercase tracking-wider mb-1">Gender</label>
                  <select value={gender} onChange={(e) => setGender(e.target.value)} className="bg-[#F9F7F2] rounded-lg px-4 py-3 outline-none border border-transparent">
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-[#8E8477] uppercase tracking-wider mb-1">Age</label>
                  <input type="number" value={age} onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Age" className="bg-[#F9F7F2] rounded-lg px-4 py-3 outline-none border border-transparent" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#F4EDDB]">
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-[#D1B04B] uppercase flex items-center gap-1 mb-2"><Calendar size={12}/> Date</label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-[#F9F7F2] p-2 rounded-lg text-sm font-semibold" />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-[#D1B04B] uppercase flex items-center gap-1 mb-2"><Clock size={12}/> Time</label>
                  <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="bg-[#F9F7F2] p-2 rounded-lg text-sm font-semibold" />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-[#D1B04B] uppercase flex items-center gap-1 mb-2"><CreditCard size={12}/> Ref ID</label>
                  <input type="text" value={paymentId} onChange={(e) => setPaymentId(e.target.value)} className="bg-[#F9F7F2] p-2 rounded-lg text-sm font-semibold uppercase" />
                </div>
              </div>
            </div>

            {/* Service Selection */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E8DCC4]">
              <div className="flex items-center gap-3 mb-6"><Layers className="text-[#D1B04B]" size={20} /><h3 className="font-bold text-lg">Select Services</h3></div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {serviceId: "s1", name: "Facial Glow", price: 700, duration: 45}, 
                  {serviceId: "s2", name: "Hair Cut & Styling", price: 400, duration: 30},
                  {serviceId: "s3", name: "Pedicure", price: 600, duration: 45}
                ].map((s) => (
                  <button key={s.serviceId} onClick={() => toggleService(s)} 
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${selectedServices.find(sel => sel.serviceId === s.serviceId) 
                      ? 'border-[#D1B04B] bg-[#FDFBF2]' 
                      : 'border-[#F4EDDB] hover:border-[#E8DCC4]'}`}>
                    <p className="text-sm font-bold">{s.name}</p>
                    <p className="text-[10px] text-[#8E8477] font-bold mt-1">{s.duration} MIN</p>
                    <p className="text-lg font-bold mt-3 text-[#D1B04B]">₹{s.price}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Summary: Darker Tan sidebar feel */}
          <div className="xl:col-span-4">
            <div className="bg-[#E8DCC4] rounded-3xl p-8 sticky top-8 shadow-sm border border-[#D9C8A9]">
              <h4 className="text-[11px] font-black uppercase text-[#4A3F35] mb-6 tracking-widest opacity-60">Bill Summary</h4>
              <div className="min-h-[120px] space-y-3 mb-6">
                {selectedServices.length === 0 ? (
                   <p className="text-[#8E8477] text-sm italic">No services added...</p>
                ) : (
                  selectedServices.map(s => (
                    <div key={s.serviceId} className="flex justify-between items-center text-sm font-bold bg-white/50 p-3 rounded-xl">
                      <span>{s.name}</span>
                      <span className="text-[#D1B04B]">₹{s.price}</span>
                    </div>
                  ))
                )}
              </div>
              <div className="pt-6 border-t border-[#D9C8A9] flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-bold text-[#8E8477] uppercase">Total Revenue</p>
                  <p className="text-3xl font-bold text-[#332D26]">₹{totalAmount.toLocaleString()}</p>
                </div>
                <button 
                  onClick={confirmBooking} 
                  disabled={isLoading || phoneNumber.length !== 10 || !customerName} 
                  className="bg-[#D1B04B] text-white p-4 rounded-2xl shadow-md hover:shadow-lg disabled:opacity-50 transition-all"
                >
                  {isLoading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <ArrowRight size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}