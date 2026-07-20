import React from 'react';
import Link from 'next/link';
import { Share2, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
        <div className="space-y-3">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy">
            Krish Bistro
          </h2>
          <p className="text-sm sm:text-base text-[#3F3335]/80 leading-relaxed">
            A warm dining experience with premium ambience, carefully crafted flavors, and memorable moments.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-burgundy">
            Quick Links
          </h3>
          <div className="flex flex-col gap-2">
            <Link href="/" className="text-sm sm:text-base text-[#3F3335]/80 hover:text-burgundy transition-colors">Home</Link>
            <Link href="/menu" className="text-sm sm:text-base text-[#3F3335]/80 hover:text-burgundy transition-colors">Menu</Link>
            <Link href="/visit" className="text-sm sm:text-base text-[#3F3335]/80 hover:text-burgundy transition-colors">Visit</Link>
            <Link href="/points" className="text-sm sm:text-base text-[#3F3335]/80 hover:text-burgundy transition-colors">Rewards</Link>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-burgundy">
            Contact
          </h3>
          <div className="flex flex-col gap-3 items-center md:items-start text-sm sm:text-base text-[#3F3335]/80">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-burgundy" />
              Krish Bistro, Your City
            </span>
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-burgundy" />
              +91 98765 43210
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-burgundy" />
              hello@krishbistro.com
            </span>
            <span className="flex items-center gap-2">
              <Instagram className="h-4 w-4 text-burgundy" />
              Instagram
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-burgundy/10 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs sm:text-sm text-[#3F3335]/70">
        <p>© {new Date().getFullYear()} Krish Bistro. All rights reserved.</p>
        <span className="flex items-center gap-2">
          <Share2 className="h-4 w-4 text-burgundy" />
          Follow our updates
        </span>
      </div>
    </footer>
  );
};

export default Footer;

