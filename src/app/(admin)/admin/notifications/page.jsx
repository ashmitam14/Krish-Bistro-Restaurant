'use client';

import { Bell, CheckCheck } from 'lucide-react';
import { toast } from 'sonner';
import AdminShell from '../../../../components/admin/AdminShell.jsx';
import StatCard from '../../../../components/admin/StatCard.jsx';
import EmptyState from '../../../../components/admin/EmptyState.jsx';
import { useAdminStore } from '../../../../store/adminStore.jsx';
import { useRouter } from 'next/navigation';

const notifIcon = { reservation: '📅', order: '🛒', review: '⭐', customer: '👤' };

function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function NotificationsPage() {
  const { notifications, unreadCount, markNotificationRead, markAllRead } = useAdminStore();
  const router = useRouter();

  function handleClick(n) {
    if (!n.read) {
      markNotificationRead(n.id);
      toast.success('Notification marked as read.');
    }
    router.push(n.link);
  }

  return (
    <AdminShell title="Notifications" breadcrumb="Notifications">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <p style={{ margin: 0, color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>Stay on top of every guest interaction.</p>
        {unreadCount > 0 && (
          <button onClick={() => { markAllRead(); toast.success('All notifications marked as read.'); }}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'rgba(74,4,4,0.06)', color: '#4A0404', fontSize: 13, fontWeight: 600 }}>
            <CheckCheck style={{ width: 15, height: 15 }} /> Mark all read
          </button>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard icon={Bell} label="Total"   value={notifications.length} color="#4A0404" bgColor="rgba(74,4,4,0.06)" />
        <StatCard icon={Bell} label="Unread"  value={unreadCount}           color="#D4AF37" bgColor="rgba(212,175,55,0.1)" />
        <StatCard icon={Bell} label="Read"    value={notifications.length - unreadCount} color="#27ae60" bgColor="rgba(39,174,96,0.08)" />
      </div>

      {/* Notification list */}
      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
        {notifications.length === 0 ? (
          <EmptyState icon={Bell} title="No notifications" description="Notifications from customer activity will appear here." />
        ) : (
          notifications.map((n, i) => (
            <button
              key={n.id}
              onClick={() => handleClick(n)}
              style={{
                display: 'flex', gap: 16, padding: '16px 24px', width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer',
                borderBottom: i < notifications.length - 1 ? '1px solid rgba(74,4,4,0.05)' : 'none',
                background: n.read ? 'transparent' : 'rgba(212,175,55,0.04)',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(74,4,4,0.03)'}
              onMouseLeave={e => e.currentTarget.style.background = n.read ? 'transparent' : 'rgba(212,175,55,0.04)'}
            >
              <div style={{ width: 44, height: 44, borderRadius: 14, background: n.read ? 'rgba(74,4,4,0.05)' : 'rgba(212,175,55,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                {notifIcon[n.type] || '🔔'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <p style={{ margin: 0, fontWeight: n.read ? 500 : 700, fontSize: 14, color: '#2D1810' }}>{n.title}</p>
                  <span style={{ fontSize: 11, color: 'rgba(74,4,4,0.4)', whiteSpace: 'nowrap' }}>{timeAgo(n.time)}</span>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: 'rgba(74,4,4,0.55)', lineHeight: 1.5 }}>{n.message}</p>
                <p style={{ margin: '6px 0 0', fontSize: 11, color: '#4A0404', fontWeight: 600 }}>Click to view →</p>
              </div>
              {!n.read && (
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#D4AF37', flexShrink: 0, marginTop: 6 }} />
              )}
            </button>
          ))
        )}
      </div>
    </AdminShell>
  );
}

