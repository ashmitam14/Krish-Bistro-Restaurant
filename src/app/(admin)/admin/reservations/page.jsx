'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, Search, X, CheckCircle2, XCircle, Clock, Eye } from 'lucide-react';
import { toast } from 'sonner';
import AdminShell from '../../../../components/admin/AdminShell.jsx';
import StatCard from '../../../../components/admin/StatCard.jsx';
import StatusBadge from '../../../../components/admin/StatusBadge.jsx';
import EmptyState from '../../../../components/admin/EmptyState.jsx';
import { useAdminStore } from '../../../../store/adminStore.jsx';

function ReservationModal({ res, onClose, onUpdateStatus }) {
  if (!res) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }} onClick={onClose} />
      <div style={{ position: 'relative', width: '100%', maxWidth: 520, background: '#FDFBF7', borderRadius: 24, overflow: 'hidden', boxShadow: '0 30px 80px rgba(74,4,4,0.2)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(74,4,4,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: 'rgba(74,4,4,0.5)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Reservation Details</p>
            <h3 style={{ margin: '4px 0 0', fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 20, color: '#2D1810' }}>{res.id}</h3>
          </div>
          <button onClick={onClose} style={{ background: '#fff', border: 'none', cursor: 'pointer', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4A0404', boxShadow: '0 2px 8px rgba(74,4,4,0.1)' }}>
            <X style={{ width: 18, height: 18 }} />
          </button>
        </div>
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Customer */}
          <section>
            <p style={{ margin: '0 0 12px', fontSize: 11, fontWeight: 700, color: 'rgba(74,4,4,0.5)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Customer Information</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[['Name', res.fullName], ['Email', res.email], ['Phone', res.phone || '—']].map(([l, v]) => (
                <div key={l} style={{ background: '#fff', borderRadius: 12, padding: '10px 14px', border: '1px solid rgba(74,4,4,0.08)' }}>
                  <p style={{ margin: 0, fontSize: 10, color: 'rgba(74,4,4,0.45)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{l}</p>
                  <p style={{ margin: '4px 0 0', fontSize: 13, color: '#2D1810', fontWeight: 600, wordBreak: 'break-all' }}>{v}</p>
                </div>
              ))}
            </div>
          </section>
          {/* Booking */}
          <section>
            <p style={{ margin: '0 0 12px', fontSize: 11, fontWeight: 700, color: 'rgba(74,4,4,0.5)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Booking Information</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[['Date', res.date], ['Time', res.time], ['Guests', res.guests], ['Tables', res.tables], ['Experience', res.experience], ['Occasion', res.occasion]].map(([l, v]) => (
                <div key={l} style={{ background: '#fff', borderRadius: 12, padding: '10px 14px', border: '1px solid rgba(74,4,4,0.08)' }}>
                  <p style={{ margin: 0, fontSize: 10, color: 'rgba(74,4,4,0.45)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{l}</p>
                  <p style={{ margin: '4px 0 0', fontSize: 13, color: '#2D1810', fontWeight: 600 }}>{v}</p>
                </div>
              ))}
            </div>
            {res.specialRequests && (
              <div style={{ marginTop: 10, background: '#fff', borderRadius: 12, padding: '10px 14px', border: '1px solid rgba(74,4,4,0.08)' }}>
                <p style={{ margin: 0, fontSize: 10, color: 'rgba(74,4,4,0.45)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Special Request</p>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: '#2D1810', fontStyle: 'italic' }}>"{res.specialRequests}"</p>
              </div>
            )}
          </section>
          {/* Status + actions */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, color: 'rgba(74,4,4,0.5)' }}>Status:</span>
              <StatusBadge status={res.status} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {res.status === 'Pending' && (
                <>
                  <button onClick={() => { onUpdateStatus(res.id, 'Confirmed'); onClose(); }} style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', background: '#4A0404', color: '#fff', fontSize: 13, fontWeight: 600 }}>Confirm</button>
                  <button onClick={() => { onUpdateStatus(res.id, 'Cancelled'); onClose(); }} style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'rgba(231,76,60,0.1)', color: '#e74c3c', fontSize: 13, fontWeight: 600 }}>Cancel</button>
                </>
              )}
              {res.status === 'Confirmed' && (
                <button onClick={() => { onUpdateStatus(res.id, 'Completed'); onClose(); }} style={{ padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', background: '#4A0404', color: '#fff', fontSize: 13, fontWeight: 600 }}>Mark Completed</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ReservationsPage() {
  const { reservations, todayReservations, updateReservationStatus } = useAdminStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRes, setSelectedRes] = useState(null);

  const statusCounts = useMemo(() => ({
    All: reservations.length,
    Pending:   reservations.filter(r => r.status === 'Pending').length,
    Confirmed: reservations.filter(r => r.status === 'Confirmed').length,
    Cancelled: reservations.filter(r => r.status === 'Cancelled').length,
    Completed: reservations.filter(r => r.status === 'Completed').length,
  }), [reservations]);

  const filtered = useMemo(() => {
    return reservations.filter(r => {
      const matchStatus = statusFilter === 'All' || r.status === statusFilter;
      const q = search.toLowerCase();
      const matchSearch = !q || r.fullName?.toLowerCase().includes(q) || r.email?.toLowerCase().includes(q) || r.id?.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [reservations, search, statusFilter]);

  function handleStatusUpdate(id, status) {
    updateReservationStatus(id, status);
    toast.success(`Reservation ${status.toLowerCase()} successfully.`);
  }

  return (
    <AdminShell title="Reservations" breadcrumb="Reservations">
      <p style={{ margin: '0 0 24px', color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>Manage every guest&apos;s visit from one place.</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard icon={CalendarDays} label="Total" value={reservations.length} color="#4A0404" bgColor="rgba(74,4,4,0.06)" />
        <StatCard icon={Clock}        label="Pending"   value={statusCounts.Pending}   color="#836A3A" bgColor="rgba(212,175,55,0.1)" />
        <StatCard icon={CheckCircle2} label="Confirmed" value={statusCounts.Confirmed} color="#27ae60" bgColor="rgba(39,174,96,0.08)" />
        <StatCard icon={XCircle}      label="Cancelled" value={statusCounts.Cancelled} color="#e74c3c" bgColor="rgba(231,76,60,0.08)" />
        <StatCard icon={CalendarDays} label="Today"     value={todayReservations.length} color="#8e44ad" bgColor="rgba(142,68,173,0.08)" />
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid rgba(74,4,4,0.08)', padding: '16px 20px', marginBottom: 20, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 220px' }}>
          <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(74,4,4,0.35)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customer or ID…"
            style={{ width: '100%', padding: '9px 12px 9px 36px', borderRadius: 10, border: '1.5px solid rgba(74,4,4,0.12)', background: '#FDFBF7', fontSize: 13, color: '#2D1810', outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['All', 'Pending', 'Confirmed', 'Cancelled', 'Completed'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} style={{ padding: '7px 14px', borderRadius: 99, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all 0.15s', background: statusFilter === s ? '#4A0404' : 'rgba(74,4,4,0.06)', color: statusFilter === s ? '#fff' : 'rgba(74,4,4,0.6)' }}>
              {s} ({statusCounts[s] ?? 0})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
        {filtered.length === 0 ? (
          <EmptyState icon={CalendarDays} title="No reservations found" description="Try adjusting your search or filter." />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'rgba(74,4,4,0.03)' }}>
                  {['ID', 'Customer', 'Email', 'Date', 'Time', 'Guests', 'Experience', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontWeight: 600, color: 'rgba(74,4,4,0.5)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={r.id} style={{ borderTop: '1px solid rgba(74,4,4,0.04)', background: i % 2 === 0 ? 'transparent' : 'rgba(253,251,247,0.5)' }}>
                    <td style={{ padding: '12px 16px', fontFamily: 'monospace', fontSize: 11, color: 'rgba(74,4,4,0.5)' }}>{r.id}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 700, color: '#2D1810', whiteSpace: 'nowrap' }}>{r.fullName}</td>
                    <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.6)', fontSize: 12 }}>{r.email}</td>
                    <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.7)', whiteSpace: 'nowrap' }}>{r.date}</td>
                    <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.7)', whiteSpace: 'nowrap' }}>{r.time}</td>
                    <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.7)' }}>{r.guests}</td>
                    <td style={{ padding: '12px 16px', color: 'rgba(74,4,4,0.7)', whiteSpace: 'nowrap' }}>{r.experience}</td>
                    <td style={{ padding: '12px 16px' }}><StatusBadge status={r.status} /></td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => setSelectedRes(r)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(74,4,4,0.06)', color: '#4A0404', fontSize: 12, fontWeight: 600 }}>
                          <Eye style={{ width: 13, height: 13 }} /> View
                        </button>
                        {r.status === 'Pending' && (
                          <button onClick={() => handleStatusUpdate(r.id, 'Confirmed')} style={{ padding: '5px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(39,174,96,0.1)', color: '#27ae60', fontSize: 12, fontWeight: 600 }}>Confirm</button>
                        )}
                        {(r.status === 'Pending' || r.status === 'Confirmed') && (
                          <button onClick={() => handleStatusUpdate(r.id, 'Cancelled')} style={{ padding: '5px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(231,76,60,0.1)', color: '#e74c3c', fontSize: 12, fontWeight: 600 }}>Cancel</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedRes && <ReservationModal res={selectedRes} onClose={() => setSelectedRes(null)} onUpdateStatus={handleStatusUpdate} />}
    </AdminShell>
  );
}

