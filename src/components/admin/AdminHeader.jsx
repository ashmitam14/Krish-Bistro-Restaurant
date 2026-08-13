'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, ChevronDown, Menu, ShieldCheck } from 'lucide-react';
import { useAdminStore } from '../../store/adminStore.jsx';
import { adminLogout, getAdminSession } from '../../services/adminService.js';

export default function AdminHeader({ title, breadcrumb, onMobileMenuClick }) {
  const { unreadCount, notifications, markNotificationRead } = useAdminStore();
  const [showBell, setShowBell] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const router = useRouter();
  const bellRef = useRef(null);
  const profileRef = useRef(null);
  const session = typeof window !== 'undefined' ? getAdminSession() : null;

  useEffect(() => {
    function onClickOutside(e) {
      if (bellRef.current && !bellRef.current.contains(e.target)) setShowBell(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const recentNotifs = notifications.slice(0, 5);

  const notifIcon = (type) => {
    const icons = { reservation: '📅', order: '🛒', review: '⭐', customer: '👤' };
    return icons[type] || '🔔';
  };

  function timeAgo(iso) {
    const diff = (Date.now() - new Date(iso).getTime()) / 1000;
    if (diff < 60)   return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400)return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 30,
      background: '#FDFBF7', borderBottom: '1px solid rgba(74,4,4,0.08)',
      padding: '0 24px', height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      boxShadow: '0 1px 12px rgba(74,4,4,0.06)',
    }}>
      {/* Left: hamburger + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <button
          onClick={onMobileMenuClick}
          className="admin-menu-btn"
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#4A0404', padding: 4 }}
        >
          <Menu style={{ width: 22, height: 22 }} />
        </button>
        <div>
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#2D1810', fontFamily: 'var(--font-playfair-display, Georgia, serif)' }}>
            {title}
          </h1>
          {breadcrumb && (
            <p style={{ margin: 0, fontSize: 11, color: 'rgba(74,4,4,0.5)', fontWeight: 500 }}>
              Admin / {breadcrumb}
            </p>
          )}
        </div>
      </div>

      {/* Right: bell + profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Notification Bell */}
        <div ref={bellRef} style={{ position: 'relative' }}>
          <button
            onClick={() => { setShowBell(p => !p); setShowProfile(false); }}
            style={{
              position: 'relative', background: showBell ? 'rgba(74,4,4,0.06)' : 'none',
              border: 'none', cursor: 'pointer', padding: 8, borderRadius: 10,
              color: '#4A0404', transition: 'background 0.15s',
            }}
          >
            <Bell style={{ width: 20, height: 20 }} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: 4, right: 4, width: 8, height: 8,
                background: '#D4AF37', borderRadius: '50%', border: '2px solid #FDFBF7',
              }} />
            )}
          </button>

          {showBell && (
            <div style={{
              position: 'absolute', right: 0, top: 48, width: 320,
              background: '#fff', borderRadius: 16, border: '1px solid rgba(74,4,4,0.1)',
              boxShadow: '0 20px 60px rgba(74,4,4,0.15)', overflow: 'hidden', zIndex: 100,
            }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(74,4,4,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: '#2D1810' }}>Notifications</span>
                {unreadCount > 0 && (
                  <span style={{ background: 'rgba(212,175,55,0.15)', color: '#836A3A', fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 99 }}>
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div style={{ maxHeight: 340, overflowY: 'auto' }}>
                {recentNotifs.length === 0 ? (
                  <p style={{ textAlign: 'center', color: 'rgba(74,4,4,0.4)', padding: '24px 0', fontSize: 13 }}>No notifications</p>
                ) : recentNotifs.map(n => (
                  <button
                    key={n.id}
                    onClick={() => { markNotificationRead(n.id); setShowBell(false); router.push(n.link); }}
                    style={{
                      display: 'flex', gap: 12, padding: '12px 18px', width: '100%',
                      background: n.read ? 'transparent' : 'rgba(212,175,55,0.06)',
                      border: 'none', borderBottom: '1px solid rgba(74,4,4,0.04)',
                      cursor: 'pointer', textAlign: 'left', transition: 'background 0.12s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(74,4,4,0.04)'}
                    onMouseLeave={e => e.currentTarget.style.background = n.read ? 'transparent' : 'rgba(212,175,55,0.06)'}
                  >
                    <span style={{ fontSize: 18, marginTop: 1 }}>{notifIcon(n.type)}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ margin: 0, fontWeight: n.read ? 500 : 700, fontSize: 13, color: '#2D1810' }}>{n.title}</p>
                      <p style={{ margin: '2px 0 0', fontSize: 12, color: 'rgba(74,4,4,0.5)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{n.message}</p>
                    </div>
                    <span style={{ fontSize: 10, color: 'rgba(74,4,4,0.4)', whiteSpace: 'nowrap', marginTop: 2 }}>{timeAgo(n.time)}</span>
                  </button>
                ))}
              </div>
              <div style={{ padding: '10px 18px', borderTop: '1px solid rgba(74,4,4,0.06)' }}>
                <button onClick={() => { setShowBell(false); router.push('/admin/notifications'); }}
                  style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', color: '#4A0404', fontSize: 12, fontWeight: 600 }}>
                  View all notifications →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div ref={profileRef} style={{ position: 'relative' }}>
          <button
            onClick={() => { setShowProfile(p => !p); setShowBell(false); }}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: showProfile ? 'rgba(74,4,4,0.06)' : 'none',
              border: 'none', cursor: 'pointer', padding: '6px 10px', borderRadius: 10,
              transition: 'background 0.15s',
            }}
          >
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#4A0404,#D4AF37)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck style={{ width: 16, height: 16, color: '#fff' }} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: '#2D1810' }}>Admin</p>
              <p style={{ margin: 0, fontSize: 10, color: 'rgba(74,4,4,0.5)' }}>Restaurant Manager</p>
            </div>
            <ChevronDown style={{ width: 14, height: 14, color: 'rgba(74,4,4,0.4)' }} />
          </button>

          {showProfile && (
            <div style={{ position: 'absolute', right: 0, top: 52, width: 200, background: '#fff', borderRadius: 12, border: '1px solid rgba(74,4,4,0.1)', boxShadow: '0 16px 48px rgba(74,4,4,0.12)', overflow: 'hidden', zIndex: 100 }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(74,4,4,0.06)' }}>
                <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: '#2D1810' }}>admin@krishbistro.com</p>
                <p style={{ margin: '2px 0 0', fontSize: 11, color: 'rgba(74,4,4,0.5)' }}>Super Admin</p>
              </div>
              <button
                onClick={() => { adminLogout(); router.push('/admin/login'); }}
                style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer', color: '#c0392b', fontSize: 13, fontWeight: 500 }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(192,57,43,0.06)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) { .admin-menu-btn { display: block !important; } }
      `}</style>
    </header>
  );
}
