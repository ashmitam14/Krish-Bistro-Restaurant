"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, UserRound, Menu, X, CalendarDays, Phone, Mail, MapPin, Clock3 } from "lucide-react";
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import UserProfilePanel from './UserProfilePanel';

const navLinks = [
  { href: "/home", label: "Home" },
  { href: "/flavours", label: "Flavors" },
  { href: "/specials", label: "Specials" },
  { href: "/reserve", label: "Reserve", icon: CalendarDays },
  { href: "/points", label: "Bite Points" },
  { href: "/visit", label: "Visit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const { user } = useAuth();

  // Listen for the custom event fired from ReservationModal confirmation step
  useEffect(() => {
    const handler = () => setShowProfile(true);
    window.addEventListener('kb:openProfile', handler);
    return () => window.removeEventListener('kb:openProfile', handler);
  }, []);

  const handleProfileClick = () => {
    if (user) {
      // Logged in → open profile panel
      setShowDetails(false);
      setShowProfile(true);
    } else {
      // Not logged in → toggle restaurant details dropdown (original behaviour)
      setShowDetails((prev) => !prev);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#FCF6F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/home"
            className="font-serif text-3xl sm:text-4xl italic text-burgundy leading-none"
          >
            Krish Bistro
          </Link>

          <nav className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 text-sm lg:text-base font-medium text-[#4B4446] hover:text-burgundy transition-colors"
                >
                  {Icon ? <Icon className="h-4 w-4" /> : null}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="relative hidden md:flex items-center gap-5 text-burgundy">
            <button
              type="button"
              aria-label={`Open cart${totalItems > 0 ? ` with ${totalItems} items` : ''}`}
              className="relative p-1"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 ? (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] font-semibold text-white shadow-sm">
                  {totalItems}
                </span>
              ) : null}
            </button>

            <button
              aria-label={user ? "Open profile" : "Show restaurant details"}
              className="p-1"
              onClick={handleProfileClick}
            >
              <UserRound className="h-6 w-6" />
            </button>

            {/* Restaurant details dropdown — only shown when NOT logged in */}
            {!user && showDetails ? (
              <div className="absolute right-0 top-12 w-80 rounded-2xl border border-black/5 bg-[#FCF6F5] p-5 shadow-xl text-[#4B4446]">
                <div className="space-y-1 border-b border-black/5 pb-4">
                  <p className="font-serif text-xl italic text-burgundy">Krish Bistro</p>
                  <p className="text-sm text-[#4B4446]/80">Our restaurant details</p>
                </div>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-burgundy" />
                    <span>123 Culinary Lane, Mumbai, IN</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-burgundy" />
                    <span>+91 98765 43210</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-burgundy" />
                    <span>concierge@krishbistro.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock3 className="h-4 w-4 shrink-0 text-burgundy" />
                    <span>Open daily, 11:00 AM - 11:00 PM</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-black/5">
                  <Link
                    href="/login"
                    className="block w-full text-center py-2 rounded-xl text-sm font-semibold text-white transition hover:brightness-110"
                    style={{ background: '#5C061C' }}
                    onClick={() => setShowDetails(false)}
                  >
                    Sign In to Your Account
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              className="relative inline-flex items-center justify-center rounded-md p-2 text-burgundy"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open cart${totalItems > 0 ? ` with ${totalItems} items` : ''}`}
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] font-semibold text-white shadow-sm">
                  {totalItems}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-burgundy"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

          <div className={`${open ? "block" : "hidden"} md:hidden border-t border-black/5 bg-[#FCF6F5]`}>
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-[#4B4446] hover:bg-burgundy/10 hover:text-burgundy transition-colors"
                >
                  {Icon ? <Icon className="h-4 w-4" /> : null}
                  <span>{link.label}</span>
                </Link>
              );
            })}
            {/* Mobile profile/login link */}
            {user ? (
              <button
                type="button"
                onClick={() => { setOpen(false); setShowProfile(true); }}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-[#4B4446] hover:bg-burgundy/10 hover:text-burgundy transition-colors"
              >
                <UserRound className="h-4 w-4" />
                <span>My Profile</span>
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-[#4B4446] hover:bg-burgundy/10 hover:text-burgundy transition-colors"
              >
                <UserRound className="h-4 w-4" />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Profile Panel — rendered outside the header via portal */}
      <UserProfilePanel open={showProfile} onClose={() => setShowProfile(false)} />
    </>
  );
}
