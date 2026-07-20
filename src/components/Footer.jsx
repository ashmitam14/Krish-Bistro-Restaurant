import React from 'react';
import { Mail, Phone, MapPin, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-rose-light/50 border-t border-burgundy/10 py-12 text-[#3F3335]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        
        {/* Logo */}
        <div className="mb-6">
          <span className="font-serif text-3xl font-bold italic tracking-wide text-burgundy">
            Krish Bistro
          </span>
        </div>

        {/* Links Grid */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8 text-sm font-medium">
          <a
            href="#visit"
            className="flex items-center gap-2 hover:text-burgundy transition-colors"
          >
            <MapPin className="h-4 w-4 text-burgundy/60" />
            <span>Address</span>
          </a>
          <a
            href="tel:+1234567890"
            className="flex items-center gap-2 hover:text-burgundy transition-colors"
          >
            <Phone className="h-4 w-4 text-burgundy/60" />
            <span>Phone</span>
          </a>
          <a
            href="mailto:info@krishbistro.com"
            className="flex items-center gap-2 hover:text-burgundy transition-colors"
          >
            <Mail className="h-4 w-4 text-burgundy/60" />
            <span>Email</span>
          </a>
          <a
            href="#privacy"
            className="flex items-center gap-2 hover:text-burgundy transition-colors"
          >
            <Shield className="h-4 w-4 text-burgundy/60" />
            <span>Privacy Policy</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-[#3F3335]/70 border-t border-burgundy/5 pt-6 w-full max-w-md">
          <p>© {new Date().getFullYear()} Krish Bistro. Crafted for Premium Dining.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
