'use client';

import { useState, useMemo } from 'react';
import { BarChart3, TrendingUp, Users, CalendarDays, ShoppingBag } from 'lucide-react';
import AdminShell from '../../../../components/admin/AdminShell.jsx';
import StatCard from '../../../../components/admin/StatCard.jsx';
import RevenueChart from '../../../../components/admin/RevenueChart.jsx';
import { useAdminStore } from '../../../../store/adminStore.jsx';

const PERIODS = ['Today', '7 Days', '30 Days', '3 Months'];

const POPULAR_DISHES = [
  { name: 'Awadhi Mutton Biryani', orders: 142, revenue: 65320 },
  { name: 'Black Angus Ribeye',    orders: 98,  revenue: 48902 },
  { name: 'Truffle Mushroom Risotto', orders: 87, revenue: 42630 },
  { name: 'Spicy Seafood Linguine', orders: 76, revenue: 37240 },
  { name: 'Molten Lava Cake',      orders: 64,  revenue: 22400 },
];

const CUSTOMER_GROWTH = [
  { month: 'Mar', customers: 42 },
  { month: 'Apr', customers: 58 },
  { month: 'May', customers: 71 },
  { month: 'Jun', customers: 89 },
  { month: 'Jul', customers: 103 },
  { month: 'Aug', customers: 128 },
];

function MiniBarChart({ data, valueKey, labelKey, color = '#4A0404' }) {
  const max = Math.max(...data.map(d => d[valueKey]));
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 80 }}>
      {data.map(d => {
        const h = Math.max(6, (d[valueKey] / max) * 72);
        return (
          <div key={d[labelKey]} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: '100%', height: h, background: color, borderRadius: '4px 4px 0 0', opacity: 0.8, transition: 'opacity 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '1'}
              onMouseLeave={e => e.currentTarget.style.opacity = '0.8'}
              title={`${d[labelKey]}: ${d[valueKey]}`}
            />
            <span style={{ fontSize: 9, color: 'rgba(74,4,4,0.4)', fontWeight: 600 }}>{d[labelKey]}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function ReportsPage() {
  const [period, setPeriod] = useState('7 Days');
  const { reservations, orders, customers } = useAdminStore();

  const totalRevenue = useMemo(() => orders.reduce((s, o) => s + (o.total || 0), 0), [orders]);
  const completedOrders = useMemo(() => orders.filter(o => o.status === 'Completed').length, [orders]);
  const confirmedRes = useMemo(() => reservations.filter(r => r.status === 'Confirmed' || r.status === 'Completed').length, [reservations]);

  const maxDishOrders = Math.max(...POPULAR_DISHES.map(d => d.orders));

  return (
    <AdminShell title="Reports" breadcrumb="Analytics & Reports">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <p style={{ margin: 0, color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>Restaurant analytics and performance overview.</p>
        <div style={{ display: 'flex', gap: 6 }}>
          {PERIODS.map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: '7px 14px', borderRadius: 99, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, background: period === p ? '#4A0404' : 'rgba(74,4,4,0.06)', color: period === p ? '#fff' : 'rgba(74,4,4,0.6)', transition: 'all 0.15s' }}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard icon={TrendingUp}   label="Total Revenue"       value={`₹${totalRevenue.toLocaleString('en-IN')}`} change={18} changeLabel="vs prev period" color="#27ae60" bgColor="rgba(39,174,96,0.08)" />
        <StatCard icon={ShoppingBag}  label="Total Orders"        value={orders.length}         change={12} changeLabel="vs prev period" color="#4A0404"  bgColor="rgba(74,4,4,0.06)" />
        <StatCard icon={CalendarDays} label="Confirmed Bookings"  value={confirmedRes}           change={8}  changeLabel="vs prev period" color="#836A3A"  bgColor="rgba(212,175,55,0.1)" />
        <StatCard icon={Users}        label="Total Customers"     value={customers.length}       change={5}  changeLabel="vs prev period" color="#8e44ad"  bgColor="rgba(142,68,173,0.08)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }} className="reports-grid">
        {/* Revenue chart */}
        <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', padding: '22px 24px', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 16, color: '#2D1810' }}>Revenue Trend</h3>
            <span style={{ fontSize: 12, color: '#27ae60', fontWeight: 600 }}>This Week</span>
          </div>
          <RevenueChart />
        </div>

        {/* Popular dishes */}
        <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', padding: '22px 24px', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
          <h3 style={{ margin: '0 0 20px', fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 16, color: '#2D1810' }}>Popular Dishes</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {POPULAR_DISHES.map((d, i) => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(74,4,4,0.35)', width: 16, textAlign: 'center' }}>#{i + 1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#2D1810' }}>{d.name}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#4A0404' }}>{d.orders} orders</span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(74,4,4,0.06)', borderRadius: 99 }}>
                    <div style={{ height: '100%', width: `${(d.orders / maxDishOrders) * 100}%`, background: `rgba(74,4,4,${0.3 + (1 - i * 0.15)})`, borderRadius: 99, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#27ae60', whiteSpace: 'nowrap' }}>₹{d.revenue.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Customer growth */}
        <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', padding: '22px 24px', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
          <h3 style={{ margin: '0 0 20px', fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 16, color: '#2D1810' }}>Customer Growth</h3>
          <MiniBarChart data={CUSTOMER_GROWTH} valueKey="customers" labelKey="month" color="#4A0404" />
        </div>

        {/* Reservation status breakdown */}
        <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', padding: '22px 24px', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
          <h3 style={{ margin: '0 0 20px', fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 16, color: '#2D1810' }}>Reservation Summary</h3>
          {[['Confirmed', '#27ae60'], ['Pending', '#D4AF37'], ['Completed', '#4A0404'], ['Cancelled', '#e74c3c']].map(([status, color]) => {
            const count = reservations.filter(r => r.status === status).length;
            const pct = reservations.length > 0 ? Math.round((count / reservations.length) * 100) : 0;
            return (
              <div key={status} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: color, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: '#2D1810', flex: 1 }}>{status}</span>
                <div style={{ width: 120, height: 6, background: 'rgba(74,4,4,0.06)', borderRadius: 99 }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 99 }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color, width: 28, textAlign: 'right' }}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 1100px) {
          .reports-grid { grid-template-columns: 1.6fr 1fr !important; }
        }
      `}</style>
    </AdminShell>
  );
}

