'use client';

import { useMemo, useState } from 'react';
import { ShoppingBag, Search, X, Eye } from 'lucide-react';
import { toast } from 'sonner';
import AdminShell from '../../../../components/admin/AdminShell.jsx';
import StatCard from '../../../../components/admin/StatCard.jsx';
import StatusBadge from '../../../../components/admin/StatusBadge.jsx';
import EmptyState from '../../../../components/admin/EmptyState.jsx';
import { useAdminStore } from '../../../../store/adminStore.jsx';

const ORDER_PIPELINE = ['New', 'Confirmed', 'Preparing', 'Ready', 'Completed', 'Cancelled'];

function OrderModal({ order, onClose, onUpdateStatus }) {
  if (!order) return null;
  const subtotal = order.items?.reduce((s, i) => s + i.price * i.quantity, 0) || order.total;
  const nextStatus = ORDER_PIPELINE[Math.min(ORDER_PIPELINE.indexOf(order.status) + 1, ORDER_PIPELINE.length - 2)];

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }} onClick={onClose} />
      <div style={{ position: 'relative', width: '100%', maxWidth: 500, background: '#FDFBF7', borderRadius: 24, overflow: 'hidden', boxShadow: '0 30px 80px rgba(74,4,4,0.2)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(74,4,4,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: 'rgba(74,4,4,0.5)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Order Details</p>
            <h3 style={{ margin: '4px 0 0', fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 20, color: '#2D1810' }}>#{order.id}</h3>
          </div>
          <button onClick={onClose} style={{ background: '#fff', border: 'none', cursor: 'pointer', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4A0404', boxShadow: '0 2px 8px rgba(74,4,4,0.1)' }}>
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Customer */}
          <div style={{ background: '#fff', borderRadius: 12, padding: '12px 16px', border: '1px solid rgba(74,4,4,0.08)' }}>
            <p style={{ margin: '0 0 4px', fontSize: 10, fontWeight: 700, color: 'rgba(74,4,4,0.45)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Customer</p>
            <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: '#2D1810' }}>{order.userEmail}</p>
          </div>
          {/* Items */}
          <div>
            <p style={{ margin: '0 0 10px', fontSize: 11, fontWeight: 700, color: 'rgba(74,4,4,0.5)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Order Items</p>
            <div style={{ background: '#fff', borderRadius: 12, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden' }}>
              {order.items?.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 16px', borderBottom: '1px solid rgba(74,4,4,0.05)' }}>
                  <span style={{ fontSize: 13, color: '#2D1810' }}>{item.name} × {item.quantity}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#4A0404' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: 'rgba(74,4,4,0.03)' }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: '#2D1810' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: 15, color: '#4A0404' }}>₹{(order.total || subtotal).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
          {/* Status + action */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, color: 'rgba(74,4,4,0.5)' }}>Status:</span>
              <StatusBadge status={order.status} />
            </div>
            {order.status !== 'Completed' && order.status !== 'Cancelled' && (
              <button onClick={() => { onUpdateStatus(order.id, nextStatus); onClose(); }}
                style={{ padding: '9px 18px', borderRadius: 10, border: 'none', cursor: 'pointer', background: '#4A0404', color: '#fff', fontSize: 13, fontWeight: 700 }}>
                Move to: {nextStatus}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrdersPage() {
  const { orders, todayOrders, updateOrderStatus } = useAdminStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const counts = useMemo(() => {
    const c = { All: orders.length };
    ORDER_PIPELINE.forEach(s => { c[s] = orders.filter(o => o.status === s).length; });
    return c;
  }, [orders]);

  const filtered = useMemo(() => {
    return orders.filter(o => {
      const matchStatus = statusFilter === 'All' || o.status === statusFilter;
      const q = search.toLowerCase();
      const matchSearch = !q || o.id?.toLowerCase().includes(q) || o.userEmail?.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [orders, search, statusFilter]);

  function handleStatusUpdate(id, status) {
    updateOrderStatus(id, status);
    toast.success(`Order #${id} is now ${status.toLowerCase()}.`);
  }

  return (
    <AdminShell title="Orders" breadcrumb="Orders">
      <p style={{ margin: '0 0 24px', color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>Track and manage all food orders in real time.</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard icon={ShoppingBag} label="Total Orders"   value={orders.length}          color="#4A0404"  bgColor="rgba(74,4,4,0.06)" />
        <StatCard icon={ShoppingBag} label="New"            value={counts.New || 0}         color="#2980b9"  bgColor="rgba(52,152,219,0.08)" />
        <StatCard icon={ShoppingBag} label="Preparing"      value={counts.Preparing || 0}   color="#e67e22"  bgColor="rgba(230,126,34,0.08)" />
        <StatCard icon={ShoppingBag} label="Ready"          value={counts.Ready || 0}       color="#27ae60"  bgColor="rgba(39,174,96,0.08)" />
        <StatCard icon={ShoppingBag} label="Completed"      value={counts.Completed || 0}   color="#4A0404"  bgColor="rgba(74,4,4,0.06)" />
        <StatCard icon={ShoppingBag} label="Today"          value={todayOrders.length}       color="#8e44ad"  bgColor="rgba(142,68,173,0.08)" />
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid rgba(74,4,4,0.08)', padding: '16px 20px', marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 220px' }}>
          <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(74,4,4,0.35)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search order ID or customer…"
            style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: 10, border: '1.5px solid rgba(74,4,4,0.12)', background: '#FDFBF7', fontSize: 13, color: '#2D1810', outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['All', ...ORDER_PIPELINE].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} style={{ padding: '7px 14px', borderRadius: 99, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all 0.15s', background: statusFilter === s ? '#4A0404' : 'rgba(74,4,4,0.06)', color: statusFilter === s ? '#fff' : 'rgba(74,4,4,0.6)' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
        {filtered.length === 0 ? (
          <EmptyState icon={ShoppingBag} title="No orders found" description="Orders placed by customers will appear here." />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'rgba(74,4,4,0.03)' }}>
                  {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontWeight: 600, color: 'rgba(74,4,4,0.5)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((o, i) => {
                  const nextStatus = ORDER_PIPELINE[Math.min(ORDER_PIPELINE.indexOf(o.status) + 1, ORDER_PIPELINE.length - 2)];
                  return (
                    <tr key={o.id} style={{ borderTop: '1px solid rgba(74,4,4,0.04)', background: i % 2 === 0 ? 'transparent' : 'rgba(253,251,247,0.5)' }}>
                      <td style={{ padding: '12px 16px', fontFamily: 'monospace', fontSize: 12, color: '#4A0404', fontWeight: 700 }}>#{o.id}</td>
                      <td style={{ padding: '12px 16px', color: '#2D1810', fontWeight: 600 }}>{o.userEmail?.split('@')[0]}</td>
                      <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.6)', maxWidth: 200 }}>
                        {o.items?.slice(0, 2).map((it, j) => <div key={j} style={{ whiteSpace: 'nowrap' }}>{it.name} ×{it.quantity}</div>)}
                        {o.items?.length > 2 && <div style={{ color: 'rgba(74,4,4,0.4)', fontSize: 11 }}>+{o.items.length - 2} more</div>}
                      </td>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: '#4A0404', whiteSpace: 'nowrap' }}>₹{(o.total || 0).toLocaleString('en-IN')}</td>
                      <td style={{ padding: '12px 16px' }}><StatusBadge status={o.status} /></td>
                      <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.5)', fontSize: 12, whiteSpace: 'nowrap' }}>{new Date(o.date).toLocaleDateString('en-IN')}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => setSelectedOrder(o)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(74,4,4,0.06)', color: '#4A0404', fontSize: 12, fontWeight: 600 }}>
                            <Eye style={{ width: 13, height: 13 }} /> View
                          </button>
                          {o.status !== 'Completed' && o.status !== 'Cancelled' && (
                            <button onClick={() => handleStatusUpdate(o.id, nextStatus)} style={{ padding: '5px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(39,174,96,0.1)', color: '#27ae60', fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap' }}>
                              → {nextStatus}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedOrder && <OrderModal order={selectedOrder} onClose={() => setSelectedOrder(null)} onUpdateStatus={handleStatusUpdate} />}
    </AdminShell>
  );
}

