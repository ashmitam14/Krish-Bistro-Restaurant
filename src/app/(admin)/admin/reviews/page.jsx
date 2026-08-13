'use client';

import { useMemo } from 'react';
import { Star } from 'lucide-react';
import { toast } from 'sonner';
import AdminShell from '../../../../components/admin/AdminShell.jsx';
import StatCard from '../../../../components/admin/StatCard.jsx';
import StatusBadge from '../../../../components/admin/StatusBadge.jsx';
import EmptyState from '../../../../components/admin/EmptyState.jsx';
import { useAdminStore } from '../../../../store/adminStore.jsx';

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <Star key={s} style={{ width: 14, height: 14, fill: s <= rating ? '#D4AF37' : 'none', stroke: s <= rating ? '#D4AF37' : 'rgba(74,4,4,0.2)' }} />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const { reviews, updateReviewStatus } = useAdminStore();

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  }, [reviews]);

  const ratingCounts = useMemo(() => {
    const c = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(r => { c[r.rating] = (c[r.rating] || 0) + 1; });
    return c;
  }, [reviews]);

  function handleStatus(id, status) {
    updateReviewStatus(id, status);
    toast.success(`Review ${status.toLowerCase()}.`);
  }

  return (
    <AdminShell title="Reviews" breadcrumb="Reviews">
      <p style={{ margin: '0 0 24px', color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>Monitor and moderate customer feedback.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20, marginBottom: 24 }} className="reviews-top-grid">
        {/* Average rating card */}
        <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', padding: '24px', boxShadow: '0 4px 24px rgba(74,4,4,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <p style={{ margin: 0, fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 56, fontWeight: 700, color: '#2D1810', lineHeight: 1 }}>{avgRating}</p>
          <StarRating rating={Math.round(Number(avgRating))} />
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'rgba(74,4,4,0.5)' }}>Based on {reviews.length} reviews</p>
        </div>

        {/* Rating breakdown */}
        <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', padding: '24px', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
          <h3 style={{ margin: '0 0 16px', fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 16, color: '#2D1810' }}>Rating Breakdown</h3>
          {[5, 4, 3, 2, 1].map(star => {
            const count = ratingCounts[star] || 0;
            const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
            return (
              <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#2D1810', width: 10 }}>{star}</span>
                <Star style={{ width: 13, height: 13, fill: '#D4AF37', stroke: '#D4AF37' }} />
                <div style={{ flex: 1, height: 8, background: 'rgba(74,4,4,0.06)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: '#D4AF37', borderRadius: 99, transition: 'width 0.5s ease' }} />
                </div>
                <span style={{ fontSize: 12, color: 'rgba(74,4,4,0.5)', width: 20, textAlign: 'right' }}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviews table */}
      <div style={{ background: '#fff', borderRadius: 20, border: '1px solid rgba(74,4,4,0.08)', overflow: 'hidden', boxShadow: '0 4px 24px rgba(74,4,4,0.05)' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(74,4,4,0.06)' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 15, color: '#2D1810' }}>All Reviews</h3>
        </div>
        {reviews.length === 0 ? (
          <EmptyState icon={Star} title="No reviews yet" description="Customer reviews will appear here." />
        ) : (
          <div>
            {reviews.map((r, i) => (
              <div key={r.id} style={{ padding: '18px 24px', borderBottom: i < reviews.length - 1 ? '1px solid rgba(74,4,4,0.05)' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#4A0404,#D4AF37)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 15, flexShrink: 0 }}>
                      {r.customerName?.[0]}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: '#2D1810' }}>{r.customerName}</p>
                        <StarRating rating={r.rating} />
                        <StatusBadge status={r.status} small />
                      </div>
                      <p style={{ margin: '8px 0 0', fontSize: 13, color: 'rgba(74,4,4,0.65)', lineHeight: 1.6, fontStyle: 'italic' }}>"{r.comment}"</p>
                      <p style={{ margin: '6px 0 0', fontSize: 11, color: 'rgba(74,4,4,0.4)' }}>{new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    {r.status !== 'Approved' && (
                      <button onClick={() => handleStatus(r.id, 'Approved')} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(39,174,96,0.1)', color: '#27ae60', fontSize: 12, fontWeight: 600 }}>Approve</button>
                    )}
                    {r.status !== 'Hidden' && (
                      <button onClick={() => handleStatus(r.id, 'Hidden')} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'rgba(231,76,60,0.1)', color: '#e74c3c', fontSize: 12, fontWeight: 600 }}>Hide</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 900px) { .reviews-top-grid { grid-template-columns: 1fr 2fr !important; } }
      `}</style>
    </AdminShell>
  );
}

