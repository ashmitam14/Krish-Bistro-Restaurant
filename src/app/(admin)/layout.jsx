import { AdminStoreProvider } from '../../store/adminStore.jsx';
import { Toaster } from 'sonner';

export const metadata = {
  title: 'Admin — Krish Bistro',
  description: 'Krish Bistro Restaurant Management System',
};

/**
 * Admin route-group layout.
 * The root layout (src/app/layout.jsx) provides <html> and <body>.
 * ConditionalShell already suppresses the customer Navbar/Footer for /admin/* routes.
 * This layout only adds the AdminStoreProvider and Sonner toaster.
 */
export default function AdminLayout({ children }) {
  return (
    <>
      <AdminStoreProvider>
        {children}
      </AdminStoreProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#FDFBF7',
            border: '1px solid rgba(74,4,4,0.1)',
            color: '#2D1810',
            fontFamily: 'var(--font-outfit, sans-serif)',
          },
        }}
      />
    </>
  );
}
