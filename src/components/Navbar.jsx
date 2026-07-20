"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, UserRound, Menu, X, CalendarDays } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/flavours", label: "Flavors" },
  { href: "/specials", label: "Specials" },
  { href: "/reserve", label: "Reserve", icon: CalendarDays },
  { href: "/visit", label: "Visit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#FCF6F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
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

        <div className="hidden md:flex items-center gap-5 text-burgundy">
          <button aria-label="Search" className="p-1">
            <Search className="h-6 w-6" />
          </button>
          <button aria-label="Account" className="p-1">
            <UserRound className="h-6 w-6" />
          </button>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-burgundy"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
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
        </div>
      </div>
    </header>
  );
}
