'use client';

import { useState } from 'react';
import { Users, Search, X, CalendarDays, ShoppingBag, Star } from 'lucide-react';
import AdminShell from '../../../../components/admin/AdminShell.jsx';
import StatCard from '../../../../components/admin/StatCard.jsx';
import StatusBadge from '../../../../components/admin/StatusBadge.jsx';
import EmptyState from '../../../../components/admin/EmptyState.jsx';
import { useAdminStore } from '../../../../store/adminStore.jsx';

function CustomerModal({ customer, reservations, orders, onClose }) {
  if (!customer) return null;
  const custRes = reservations.filter(r => r.userEmail === customer.email);
  const custOrders = orders.filter(o => o.userEmail === customer.email);
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }} onClick={onClose} />
      <div style={{ position: 'relative', width: '100%', maxWidth: 560, background: '#FDFBF7', borderRadius: 24, overflow: 'hidden', boxShadow: '0 30px 80px rgba(74,4,4,0.2)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(74,4,4,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#4A0404,#D4AF37)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16 }}>
              {customer.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 20, color: '#2D1810' }}>{customer.name}</h3>
              <StatusBadge status={customer.status} small />
            </div>
          </div>
          <button onClick={onClose} style={{ background: '#fff', border: 'none', cursor: 'pointer', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4A0404', boxShadow: '0 2px 8px rgba(74,4,4,0.1)' }}>
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[['Email', customer.email], ['Phone', customer.phone], ['Bite Points', customer.bitePoints], ['Total Spent', `₹${customer.totalSpent?.toLocaleString('en-IN')}`], ['Last Visit', customer.lastVisit]].map(([l, v]) => (
              <div key={l} style={{ background: '#fff', borderRadius: 12, padding: '10px 14px', border: '1px solid rgba(74,4,4,0.08)' }}>
                <p style={{ margin: 0, fontSize: 10, color: 'rgba(74,4,4,0.45)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{l}</p>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: '#2D1810', fontWeight: 600, wordBreak: 'break-all' }}>{v}</p>
              </div>
            ))}
          </div>

          {/* Reservations */}
          <div>
            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 700, color: 'rgba(74,4,4,0.5)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Reservations ({custRes.length})</p>
            {custRes.length === 0 ? <p style={{ fontSize: 13, color: 'rgba(74,4,4,0.4)' }}>No reservations yet.</p> : custRes.slice(0, 3).map(r => (
              <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#fff', borderRadius: 10, border: '1px solid rgba(74,4,4,0.06)', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: '#2D1810' }}>{r.experience} — {r.date}</span>
                <StatusBadge status={r.status} small />
              </div>
            ))}
          </div>

          {/* Orders */}
          <div>
            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 700, color: 'rgba(74,4,4,0.5)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Orders ({custOrders.length})</p>
            {custOrders.length === 0 ? <p style={{ fontSize: 13, color: 'rgba(74,4,4,0.4)' }}>No orders yet.</p> : custOrders.slice(0, 3).map(o => (
              <div key={o.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#fff', borderRadius: 10, border: '1px solid rgba(74,4,4,0.06)', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: '#2D1810' }}>#{o.id} · ₹{o.total?.toLocaleString('en-IN')}</span>
                <StatusBadge status={o.status} small />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CustomersPage() {
  const { customers, reservations, orders } = useAdminStore();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = customers.filter(c => {
    const q = search.toLowerCase();
    return !q || c.name?.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q);
  });

  return (
    <AdminShell title="Customers" breadcrumb="Customers">
      <p style={{ margin: '0 0 24px', color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>View and manage your guest directory.</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard icon={Users} label="Total Customers" value={customers.length} color="#4A0404" bgColor="rgba(74,4,4,0.06)" />
        <StatCard icon={Star}  label="VIP Members"     value={customers.filter(c => c.status === 'VIP').length} color="#836A3A" bgColor="rgba(212,175,55,0.1)" />
        <StatCard icon={ShoppingBag} label="Avg Orders" value={(customers.reduce((s, c) => s + c.totalOrders, 0) / Math.max(customers.length, 1)).toFixed(1)} color="#27ae60" bgColor="rgba(39,174,96,0.08)" />
      </div>

      {/* Search */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid rgba(74,4,4,0.08)', padding: '14px 20px', marginBottom: 20 }}>
        <div style={{ position: 'relative', maxWidth: 360 }}>
          <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(74,4,4,0.35)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customer…"
            style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: 10, border: '1.5px solid rgba(74,4,4,0.12)', background: '#FDFBF7', fontSize: 13, color: '#2D1810', outline: 'none', boxSizing: 'border-box' }} />
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
        {filtered.length === 0 ? (
          <EmptyState icon={Users} title="No customers found" description="Customers who sign up will appear here." />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'rgba(74,4,4,0.03)' }}>
                  {['Customer', 'Email', 'Phone', 'Orders', 'Total Spent', 'Bite Points', 'Last Visit', 'Status'].map(h => (
                    <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontWeight: 600, color: 'rgba(74,4,4,0.5)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, i) => (
                  <tr key={c.email} onClick={() => setSelected(c)} style={{ borderTop: '1px solid rgba(74,4,4,0.04)', background: i % 2 === 0 ? 'transparent' : 'rgba(253,251,247,0.5)', cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(74,4,4,0.02)'}
                    onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(253,251,247,0.5)'}
                  >
                    <td style={{ padding: '12px 16px', fontWeight: 700, color: '#2D1810' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#4A0404,#D4AF37)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{c.name?.[0]}</div>
                        {c.name}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.6)', fontSize: 12 }}>{c.email}</td>
                    <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.6)', fontSize: 12, whiteSpace: 'nowrap' }}>{c.phone}</td>
                    <td style={{ padding: '12px 16px', color: '#2D1810', fontWeight: 600 }}>{c.totalOrders}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 700, color: '#4A0404' }}>₹{c.totalSpent?.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 600, color: '#836A3A' }}>{c.bitePoints}</td>
                    <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.5)', fontSize: 12, whiteSpace: 'nowrap' }}>{c.lastVisit}</td>
                    <td style={{ padding: '12px 16px' }}><StatusBadge status={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && <CustomerModal customer={selected} reservations={reservations} orders={orders} onClose={() => setSelected(null)} />}
    </AdminShell>
  );
}

