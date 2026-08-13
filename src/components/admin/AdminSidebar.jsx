'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, CalendarDays, ShoppingBag, Users, UtensilsCrossed,
  Bell, Star, BarChart3, Settings, LogOut, ChefHat, X, Menu,
} from 'lucide-react';
import { useAdminStore } from '../../store/adminStore.jsx';
import { adminLogout } from '../../services/adminService.js';

const NAV_ITEMS = [
  { href: '/admin/dashboard',     label: 'Dashboard',     icon: LayoutDashboard },
  { href: '/admin/reservations',  label: 'Reservations',  icon: CalendarDays },
  { href: '/admin/orders',        label: 'Orders',        icon: ShoppingBag },
  { href: '/admin/customers',     label: 'Customers',     icon: Users },
  { href: '/admin/menu',          label: 'Menu',          icon: UtensilsCrossed },
  { href: '/admin/notifications', label: 'Notifications', icon: Bell },
  { href: '/admin/reviews',       label: 'Reviews',       icon: Star },
  { href: '/admin/reports',       label: 'Reports',       icon: BarChart3 },
];

export default function AdminSidebar({ mobileOpen, onMobileClose }) {
  const pathname = usePathname();
  const router = useRouter();
  const { unreadCount } = useAdminStore();

  function handleLogout() {
    adminLogout();
    router.push('/admin/login');
  }

  const sidebarContent = (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#4A0404' }}>
      {/* Brand */}
      <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ChefHat style={{ width: 22, height: 22, color: '#D4AF37' }} />
              <span style={{ fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em' }}>
                Krish Bistro
              </span>
            </div>
            <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginTop: 4, marginLeft: 32 }}>
              Admin
            </p>
          </div>
          {/* Mobile close */}
          {mobileOpen && (
            <button onClick={onMobileClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', padding: 4 }}>
              <X style={{ width: 18, height: 18 }} />
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                onClick={onMobileClose}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 14px', borderRadius: 10, textDecoration: 'none',
                  background: isActive ? 'rgba(212,175,55,0.15)' : 'transparent',
                  color: isActive ? '#D4AF37' : 'rgba(255,255,255,0.65)',
                  fontWeight: isActive ? 600 : 400, fontSize: 14,
                  transition: 'all 0.15s ease',
                  position: 'relative',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#fff'; }}}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}}
              >
                {isActive && (
                  <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 3, height: 18, background: '#D4AF37', borderRadius: '0 2px 2px 0' }} />
                )}
                <Icon style={{ width: 17, height: 17, flexShrink: 0 }} />
                <span>{label}</span>
                {label === 'Notifications' && unreadCount > 0 && (
                  <span style={{ marginLeft: 'auto', background: '#D4AF37', color: '#4A0404', borderRadius: 999, padding: '1px 7px', fontSize: 10, fontWeight: 700 }}>
                    {unreadCount}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <button
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: 12, width: '100%',
            padding: '10px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: 'transparent', color: 'rgba(255,255,255,0.5)', fontSize: 14,
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,80,80,0.12)'; e.currentTarget.style.color = '#ff8080'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
        >
          <LogOut style={{ width: 17, height: 17 }} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside style={{
        display: 'none',
        position: 'fixed', left: 0, top: 0, bottom: 0, width: 240,
        zIndex: 40, boxShadow: '4px 0 24px rgba(0,0,0,0.12)',
      }}
        className="admin-sidebar-desktop"
      >
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div
            onClick={onMobileClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40, backdropFilter: 'blur(2px)' }}
          />
          <aside style={{ position: 'fixed', left: 0, top: 0, bottom: 0, width: 260, zIndex: 50 }}>
            {sidebarContent}
          </aside>
        </>
      )}

      <style>{`
        @media (min-width: 768px) {
          .admin-sidebar-desktop { display: block !important; }
        }
      `}</style>
    </>
  );
}
