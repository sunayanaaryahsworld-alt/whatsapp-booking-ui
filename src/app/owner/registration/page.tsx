'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterOwner() {
  const router = useRouter();
  
  // --- STATE ---
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // ✅ STRICT DATA: Only what is stored in the Admin Node
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    mobile: '',
  });

  // --- HANDLERS ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(
        "https://cutpointbackend.vercel.app/api/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            // ✅ EXACT MAPPING TO DATABASE ADMIN NODE
            name: formData.fullName,
            email: formData.email,
            password: formData.password,
            phone: formData.mobile, 
            role: 'admin', // Hardcoded Role
          }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Register failed");

      // Save session data
      localStorage.setItem("salon_token", data.token);
      localStorage.setItem("salon_user", JSON.stringify(data.user));
      window.dispatchEvent(new Event("storage"));

      // Redirect Owner
      router.replace("/owner/dashboard");

    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="min-h-[calc(100vh-6rem)] flex">
      
      {/* LEFT SIDE: Visuals */}
      <div className="hidden lg:block w-1/2 relative">
        <div className="absolute inset-0 bg-hero-overlay z-10" />
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop" 
          alt="Salon Interior" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-center px-16">
          <h2 className="text-4xl font-serif text-cocoa mb-6">
            Partner with <span className="text-goldDark">CutPoint</span>
          </h2>
          <p className="text-taupe text-lg max-w-md">
            Create your owner account today and start managing your business efficiently.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center">
            <h1 className="text-3xl font-serif text-cocoa font-bold">Owner Registration</h1>
            <p className="text-taupe mt-2">Create your admin credentials</p>
          </div>

          {error && (
            <div className="bg-rose/10 text-rose p-3 rounded-lg text-sm text-center border border-rose/30 animate-in fade-in">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleRegister}>
            
            {/* 1. Name */}
            <InputGroup 
              label="Owner Name" 
              placeholder="John Doe" 
              type="text" 
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required 
            />

            {/* 2. Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputGroup 
                label="Mobile Number" 
                placeholder="+91..." 
                type="tel" 
                name="mobile" 
                value={formData.mobile}
                onChange={handleChange}
                required 
              />
              <InputGroup 
                label="Email Address" 
                placeholder="owner@salon.com" 
                type="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>

            {/* 3. Password */}
            <InputGroup 
              label="Password" 
              placeholder="••••••••" 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              required 
            />

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-cocoa text-sand py-3.5 rounded-xl font-medium hover:bg-taupe transition-all shadow-soft mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Register as Owner"}
            </button>
          </form>
          
          <p className="text-center text-sm text-taupe">
             Not an owner? <Link href="/auth/register/customer" className="text-goldDark hover:underline font-medium">Register as Customer</Link>
          </p>
        </div>
      </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------
// SHARED COMPONENT
// ----------------------

function InputGroup({ label, required, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-cocoa uppercase tracking-wider flex gap-1">
        {label} {required && <span className="text-rose">*</span>}
      </label>
      <input 
        {...props}
        required={required}
        className="w-full bg-pearl border border-borderSoft px-4 py-3 rounded-xl text-cocoa placeholder:text-taupe/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
      />
    </div>
  );
}
