import React from 'react';
import Link from 'next/link';
import { Share2, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-rose-light/35 border-t border-burgundy/10 py-16 text-[#3F3335]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* Column 1: Logo & Description */}
          <div className="space-y-4">
            <span className="font-serif text-3xl font-bold italic tracking-wide text-burgundy">
              Krish Bistro
            </span>
            <p className="text-xs sm:text-sm text-[#3F3335]/75 leading-relaxed max-w-xs font-medium">
              Redefining the modern dining experience through minimalist elegance and culinary precision.
            </p>
          </div>

          {/* Column 2: Contact */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-burgundy text-xs sm:text-sm tracking-wider uppercase">
              Contact
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-[#3F3335]/85">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-burgundy/60 flex-shrink-0 mt-0.5" />
                <span>123 Culinary Lane, Mumbai, IN</span>
              </p>
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-burgundy transition-colors">
                <Phone className="h-4 w-4 text-burgundy/60 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </a>
              <a href="mailto:concierge@krishbistro.com" className="flex items-center gap-2 hover:text-burgundy transition-colors">
                <Mail className="h-4 w-4 text-burgundy/60 flex-shrink-0" />
                <span>concierge@krishbistro.com</span>
              </a>
            </div>
          </div>

          {/* Column 3: Experience */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-burgundy text-xs sm:text-sm tracking-wider uppercase">
              Experience
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-[#3F3335]/85 font-medium">
              <Link href="/experience" className="block hover:text-burgundy transition-colors">
                Private Events
              </Link>
              <Link href="/specials" className="block hover:text-burgundy transition-colors">
                Tasting Menu
              </Link>
              <Link href="/points" className="block hover:text-burgundy transition-colors">
                Gift Cards
              </Link>
            </div>
          </div>

          {/* Column 4: Follow Us */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-burgundy text-xs sm:text-sm tracking-wider uppercase">
              Follow Us
            </h4>
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-rose-light hover:bg-burgundy text-burgundy hover:text-white rounded-full flex items-center justify-center transition-all duration-300 border border-burgundy/5 shadow-sm"
                aria-label="Share"
              >
                <Share2 className="h-4.5 w-4.5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-rose-light hover:bg-burgundy text-burgundy hover:text-white rounded-full flex items-center justify-center transition-all duration-300 border border-burgundy/5 shadow-sm"
                aria-label="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-burgundy/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#3F3335]/65 gap-4">
          <p>© {new Date().getFullYear()} Krish Bistro. Crafted for Premium Dining.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-burgundy transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-burgundy transition-colors">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

