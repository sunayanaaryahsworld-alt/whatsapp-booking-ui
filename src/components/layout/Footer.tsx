'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    // Updated bg to deep espresso/cocoa and border to match the image's dark separator
    <footer className="bg-[#3D2B24] text-[#F3E9DC] pt-20 pb-10 border-t border-[#4E3A32]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        {/* 1. Brand Section & Socials */}
        <div className="space-y-6">
          <div>
            {/* Branding matches the Glow Biz gold color */}
            <h3 className="text-3xl font-serif text-[#C9A245] tracking-wide uppercase">
              CUT <span className="text-[#F3E9DC]">POINT</span>
            </h3>
            <p className="mt-4 text-[#F3E9DC]/70 text-sm leading-relaxed max-w-xs">
              Where style meets precision. Experience premium hair care and spa treatments designed to refine your look and rejuvenate your spirit.
            </p>
          </div>
          
          {/* Social Media Icons with the circular border style seen in the image */}
          <div className="flex gap-4">
            <SocialLink href="https://instagram.com" label="Instagram">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </SocialLink>
            <SocialLink href="https://facebook.com" label="Facebook">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </SocialLink>
            <SocialLink href="https://twitter.com" label="Twitter">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </SocialLink>
          </div>
        </div>

        {/* 2. Quick Links - Titles in Gold, Text in Cream */}
        <div>
          <h4 className="text-[#C9A245] font-semibold mb-6 tracking-wide uppercase">Explore</h4>
          <ul className="space-y-3 text-sm text-[#F3E9DC]/80 font-medium">
            <li><Link href="/services" className="hover:text-[#C9A245] transition-colors">Our Services</Link></li>
            <li><Link href="/specialists" className="hover:text-[#C9A245] transition-colors">Meet the Stylists</Link></li>
            <li><Link href="/pricing" className="hover:text-[#C9A245] transition-colors">Pricing</Link></li>
            <li><Link href="/gallery" className="hover:text-[#C9A245] transition-colors">Lookbook</Link></li>
            <li><Link href="/careers" className="hover:text-[#C9A245] transition-colors">Join the Team</Link></li>
          </ul>
        </div>

        {/* 3. Contact & Hours */}
        <div>
          <h4 className="text-[#C9A245] font-semibold mb-6 tracking-wide uppercase">Visit Us</h4>
          <ul className="space-y-4 text-sm text-[#F3E9DC]/80">
            <li>
              <p className="text-[#C9A245] font-bold mb-1 uppercase text-xs">Location</p>
              Gauri Complex, 601, Sector 11,<br />CBD Belapur, Navi Mumbai, 400614
            </li>
            <li>
              <p className="text-[#C9A245] font-bold mb-1 uppercase text-xs">Contact</p>
              <a href="tel:+919619901999" className="hover:text-[#C9A245] block transition-colors">+91 9619901999</a>
              <a href="mailto:info@aryahsworld.com" className="hover:text-[#C9A245] block transition-colors">info@aryahsworld.com</a>
            </li>
            <li>
              <p className="text-[#C9A245] font-bold mb-1 uppercase text-xs">Hours</p>
              <span className="block">Mon - Sat: 10:00 AM - 8:00 PM</span>
              <span className="block text-[#F3E9DC]">Sun: 11:00 AM - 5:00 PM</span>
            </li>
          </ul>
        </div>

        {/* 4. Newsletter - Input and Button matching image style */}
        <div>
          <h4 className="text-[#C9A245] font-semibold mb-6 tracking-wide uppercase">Stay Stylish</h4>
          <p className="text-sm text-[#F3E9DC]/70 mb-4">
            Subscribe for exclusive offers and style tips.
          </p>
          <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); }}>
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="w-full bg-[#F3E9DC] border-none text-[#3D2B24] placeholder:text-[#3D2B24]/50 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C9A245] transition-all text-xs font-bold tracking-tighter"
              required
            />
            <button 
              type="submit"
              className="w-full bg-[#C9A245] text-[#3D2B24] font-bold uppercase px-4 py-3 rounded-md hover:bg-[#B38E3A] transition-all duration-300 shadow-lg text-sm tracking-widest"
            >
              Subscribe
            </button>
            <p className="text-[10px] text-[#F3E9DC]/40 text-center mt-2">
              By subscribing, you agree to our Privacy Policy.
            </p>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-[#4E3A32] flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[#F3E9DC]/50">
        <p>© 2026 The Cut Point. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-6 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-[#C9A245] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#C9A245] transition-colors">Terms of Service</Link>
          <Link href="/sitemap" className="hover:text-[#C9A245] transition-colors">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label={label}
      // Circles match the gold highlight on hover from the dashboard UI
      className="w-10 h-10 flex items-center justify-center rounded-full border border-[#F3E9DC]/20 text-[#C9A245] hover:border-[#C9A245] hover:bg-[#C9A245]/10 transition-all duration-300"
    >
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        {children}
      </svg>
    </a>
  );
}