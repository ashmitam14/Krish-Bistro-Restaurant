'use client';

/** Reusable KPI stat card */
export default function StatCard({ icon: Icon, label, value, change, changeLabel, color = '#4A0404', bgColor = 'rgba(74,4,4,0.06)' }) {
  const isPositive = change >= 0;
  return (
    <div style={{
      background: '#fff', borderRadius: 20, padding: '22px 24px',
      border: '1px solid rgba(74,4,4,0.08)',
      boxShadow: '0 4px 24px rgba(74,4,4,0.06)',
      display: 'flex', flexDirection: 'column', gap: 16,
      transition: 'transform 0.2s, box-shadow 0.2s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(74,4,4,0.10)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(74,4,4,0.06)'; }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon style={{ width: 20, height: 20, color }} />
        </div>
        {change !== undefined && (
          <span style={{
            fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 99,
            background: isPositive ? 'rgba(39,174,96,0.1)' : 'rgba(231,76,60,0.1)',
            color: isPositive ? '#27ae60' : '#e74c3c',
          }}>
            {isPositive ? '↑' : '↓'} {Math.abs(change)}%
          </span>
        )}
      </div>
      <div>
        <p style={{ margin: 0, fontSize: 28, fontWeight: 800, color: '#2D1810', lineHeight: 1, fontFamily: 'var(--font-playfair-display, Georgia, serif)' }}>
          {value}
        </p>
        <p style={{ margin: '6px 0 0', fontSize: 13, color: 'rgba(74,4,4,0.55)', fontWeight: 500 }}>{label}</p>
        {changeLabel && (
          <p style={{ margin: '4px 0 0', fontSize: 11, color: 'rgba(74,4,4,0.4)' }}>{changeLabel}</p>
        )}
      </div>
    </div>
  );
}
