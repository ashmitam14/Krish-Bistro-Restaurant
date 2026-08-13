'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import Chatbot from './Chatbot';

// Routes that should be rendered without the Navbar / Footer / Chatbot
const BARE_ROUTES = ['/login', '/signup', '/forgot-password', '/dashboard', '/admin'];


export default function ConditionalShell({ children }) {
  const pathname = usePathname();
  const isBare = BARE_ROUTES.some(route => pathname === route || pathname.startsWith(route + '/'));

  if (isBare) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen selection:bg-burgundy selection:text-white">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
      <Chatbot />
    </div>
  );
}
