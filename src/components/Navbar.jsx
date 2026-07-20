"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, User, Sparkles } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Flavors', path: '/flavours' },
    { name: 'Specials', path: '/specials' },
    { name: 'Experience', path: '/experience' },
    { name: 'Points', path: '/points' },
    { name: 'Visit', path: '#visit' }
  ];

  const isActive = (path) => {
    if (path.startsWith('#')) return false;
    return pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#FDF8F7]/90 backdrop-blur-md border-b border-burgundy/10 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-burgundy hover:text-burgundy-dark p-2 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-1 md:flex-initial flex justify-center md:justify-start">
            <Link href="/" className="flex items-center">
              <span className="font-serif text-3xl font-bold italic tracking-wide text-burgundy">
                Krish Bistro
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <React.Fragment key={link.name}>
                {link.path.startsWith('#') ? (
                  <a
                    href={link.path}
                    className="text-[#3F3335] hover:text-burgundy font-medium text-sm transition-colors relative py-2 group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-burgundy transition-all duration-300 group-hover:w-full"></span>
                  </a>
                ) : (
                  <Link
                    href={link.path}
                    className={`font-medium text-sm transition-colors relative py-2 group ${
                      isActive(link.path)
                        ? 'text-burgundy font-semibold'
                        : 'text-[#3F3335] hover:text-burgundy'
                    }`}
                  >
                    {link.name}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-burgundy transition-all duration-300 ${
                      isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </Link>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <Link
              href="/flavours"
              className="text-burgundy hover:text-burgundy-dark p-2 hover:bg-rose-light/50 rounded-full transition-all"
              aria-label="Search dishes"
            >
              <Search className="h-5 w-5" />
            </Link>
            <button
              className="text-burgundy hover:text-burgundy-dark p-2 hover:bg-rose-light/50 rounded-full transition-all relative group cursor-pointer"
              aria-label="User Profile"
            >
              <User className="h-5 w-5" />
              {/* Tooltip or small badge if needed */}
              <span className="absolute -top-1 -right-1 bg-burgundy text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        ></div>
        
        {/* Content */}
        <div className="fixed top-0 left-0 bottom-0 max-w-xs w-full bg-[#FDF8F7] shadow-xl z-50 flex flex-col p-6 animate-fade-in">
          <div className="flex items-center justify-between border-b border-burgundy/10 pb-4 mb-6">
            <span className="font-serif text-2xl font-bold italic text-burgundy">Krish Bistro</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-burgundy p-2 hover:bg-rose-light rounded-full transition-colors"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <React.Fragment key={link.name}>
                {link.path.startsWith('#') ? (
                  <a
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-[#3F3335] hover:text-burgundy font-medium text-lg py-2 border-b border-burgundy/5 transition-colors"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`font-medium text-lg py-2 border-b border-burgundy/5 transition-colors ${
                      isActive(link.path)
                        ? 'text-burgundy font-semibold pl-2 border-l-4 border-burgundy'
                        : 'text-[#3F3335] hover:text-burgundy'
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-auto pt-6 border-t border-burgundy/10 text-center">
            <div className="flex items-center justify-center gap-2 text-burgundy font-serif font-semibold italic text-sm mb-4">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>Taste the Grandeur</span>
            </div>
            <Link
              href="/flavours"
              onClick={() => setIsOpen(false)}
              className="block w-full py-3 bg-burgundy hover:bg-burgundy-dark text-white font-medium rounded-full shadow-md transition-colors"
            >
              Explore the Menu
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
