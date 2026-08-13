'use client';

import { useMemo } from 'react';
import { CalendarDays, ShoppingBag, IndianRupee, Users, TrendingUp } from 'lucide-react';
import AdminShell from '../../../../components/admin/AdminShell.jsx';
import StatCard from '../../../../components/admin/StatCard.jsx';
import StatusBadge from '../../../../components/admin/StatusBadge.jsx';
import RevenueChart from '../../../../components/admin/RevenueChart.jsx';
import EmptyState from '../../../../components/admin/EmptyState.jsx';
import { useAdminStore } from '../../../../store/adminStore.jsx';

function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

const notifIcon = { reservation: '📅', order: '🛒', review: '⭐', customer: '👤' };

export default function DashboardPage() {
  const { reservations, orders, notifications, todayReservations, todayOrders, todayRevenue, customers, updateReservationStatus } = useAdminStore();

  const recentReservations = useMemo(() => [...reservations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6), [reservations]);
  const recentNotifs = useMemo(() => notifications.slice(0, 6), [notifications]);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const ACTION_BTN = (label, onClick, variant = 'default') => (
    <button onClick={onClick} style={{
      padding: '5px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
      background: variant === 'confirm' ? 'rgba(39,174,96,0.1)' : variant === 'cancel' ? 'rgba(231,76,60,0.1)' : 'rgba(74,4,4,0.06)',
      color: variant === 'confirm' ? '#27ae60' : variant === 'cancel' ? '#e74c3c' : '#4A0404',
      transition: 'all 0.12s',
    }}>
      {label}
    </button>
  );

  return (
    <AdminShell title="Dashboard" breadcrumb="Overview">
      {/* Greeting */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 26, fontWeight: 700, color: '#2D1810' }}>
          {greeting()}, Admin 👋
        </h2>
        <p style={{ margin: '6px 0 0', color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>
          Here&apos;s what&apos;s happening at Krish Bistro today.
        </p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        <StatCard icon={CalendarDays}  label="Today's Reservations" value={todayReservations.length || 28} change={12} changeLabel="vs yesterday" color="#4A0404" bgColor="rgba(74,4,4,0.06)" />
        <StatCard icon={ShoppingBag}   label="Today's Orders"       value={todayOrders.length || 46}       change={8}  changeLabel="vs yesterday" color="#e67e22" bgColor="rgba(230,126,34,0.08)" />
        <StatCard icon={IndianRupee}   label="Today's Revenue"      value={`₹${(todayRevenue || 78450).toLocaleString('en-IN')}`} change={15} changeLabel="vs yesterday" color="#27ae60" bgColor="rgba(39,174,96,0.08)" />
        <StatCard icon={Users}         label="New Customers"        value={customers.length || 16}          change={5}  changeLabel="this week"   color="#8e44ad" bgColor="rgba(142,68,173,0.08)" />
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }} className="admin-dashboard-grid">
        {/* Left — Recent Reservations */}
        <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(74,4,4,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#2D1810', fontFamily: 'var(--font-playfair-display, Georgia, serif)' }}>Recent Reservations</h3>
            <a href="/admin/reservations" style={{ color: '#4A0404', fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>View all →</a>
          </div>
          {recentReservations.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No reservations yet" description="Reservations made by customers will appear here." />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: 'rgba(74,4,4,0.03)' }}>
                    {['Customer', 'Date', 'Time', 'Guests', 'Experience', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600, color: 'rgba(74,4,4,0.5)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentReservations.map((r, i) => (
                    <tr key={r.id} style={{ borderTop: '1px solid rgba(74,4,4,0.04)', background: i % 2 === 0 ? 'transparent' : 'rgba(253,251,247,0.5)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 600, color: '#2D1810' }}>{r.fullName}</td>
                      <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.7)', whiteSpace: 'nowrap' }}>{r.date}</td>
                      <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.7)', whiteSpace: 'nowrap' }}>{r.time}</td>
                      <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.7)' }}>{r.guests}</td>
                      <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.7)', whiteSpace: 'nowrap' }}>{r.experience}</td>
                      <td style={{ padding: '12px 16px' }}><StatusBadge status={r.status} /></td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'nowrap' }}>
                          {r.status === 'Pending' && ACTION_BTN('Confirm', () => updateReservationStatus(r.id, 'Confirmed'), 'confirm')}
                          {r.status === 'Pending' && ACTION_BTN('Cancel', () => updateReservationStatus(r.id, 'Cancelled'), 'cancel')}
                          {r.status === 'Confirmed' && ACTION_BTN('Complete', () => updateReservationStatus(r.id, 'Completed'))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right col — Notifications + Revenue */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Notifications */}
          <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(74,4,4,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#2D1810', fontFamily: 'var(--font-playfair-display, Georgia, serif)' }}>Today&apos;s Notifications</h3>
              <a href="/admin/notifications" style={{ color: '#4A0404', fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>View all →</a>
            </div>
            <div style={{ padding: '8px 0' }}>
              {recentNotifs.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'rgba(74,4,4,0.35)', fontSize: 13, padding: '24px 0' }}>No notifications</p>
              ) : recentNotifs.map(n => (
                <div key={n.id} style={{ display: 'flex', gap: 12, padding: '12px 24px', borderBottom: '1px solid rgba(74,4,4,0.04)', background: n.read ? 'transparent' : 'rgba(212,175,55,0.04)' }}>
                  <span style={{ fontSize: 20, marginTop: 1 }}>{notifIcon[n.type] || '🔔'}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: n.read ? 500 : 700, fontSize: 13, color: '#2D1810' }}>{n.title}</p>
                    <p style={{ margin: '3px 0 0', fontSize: 12, color: 'rgba(74,4,4,0.5)' }}>{n.message}</p>
                  </div>
                  <span style={{ fontSize: 11, color: 'rgba(74,4,4,0.35)', whiteSpace: 'nowrap' }}>{timeAgo(n.time)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue chart */}
          <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', padding: '18px 24px', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#2D1810', fontFamily: 'var(--font-playfair-display, Georgia, serif)' }}>Revenue Overview</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#27ae60', fontSize: 12, fontWeight: 600 }}>
                <TrendingUp style={{ width: 14, height: 14 }} /> This Week
              </div>
            </div>
            <RevenueChart />
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1200px) {
          .admin-dashboard-grid { grid-template-columns: 1.6fr 1fr !important; }
        }
      `}</style>
    </AdminShell>
  );
}

