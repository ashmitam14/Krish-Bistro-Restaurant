import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import { CartProvider } from '../components/CartContext';
import { Outfit, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Krish Bistro - Premium Dining Experience',
  description: 'Premium Dining Experience at Krish Bistro',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden">
        <CartProvider>
          <div className="flex flex-col min-h-screen selection:bg-burgundy selection:text-white">
            {/* Navbar */}
            <Navbar />

            {/* Main Content Area */}
            <main className="flex-grow">
              {children}
            </main>

            {/* Footer */}
            <Footer />

            {/* Floating Chatbot Assistant */}
            <Chatbot />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}

