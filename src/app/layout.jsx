import './globals.css';
import ConditionalShell from '../components/ConditionalShell';
import { AuthProvider } from '../components/AuthContext';
import { FavouritesProvider } from '../components/FavouritesContext';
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
    <html lang="en" className={`${outfit.variable} ${playfairDisplay.variable} ${plusJakartaSans.variable}`}>
      <body className="overflow-x-hidden">
        <AuthProvider>
          <FavouritesProvider>
            <CartProvider>
              <ConditionalShell>
                {children}
              </ConditionalShell>
            </CartProvider>
          </FavouritesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
