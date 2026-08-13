'use client';

export default function EmptyState({ icon: Icon, title, description }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', gap: 12 }}>
      <div style={{ width: 64, height: 64, borderRadius: 20, background: 'rgba(74,4,4,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon style={{ width: 28, height: 28, color: 'rgba(74,4,4,0.3)' }} />
      </div>
      <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: '#2D1810', fontFamily: 'var(--font-playfair-display, Georgia, serif)' }}>{title}</p>
      {description && <p style={{ margin: 0, fontSize: 13, color: 'rgba(74,4,4,0.45)', textAlign: 'center', maxWidth: 280 }}>{description}</p>}
    </div>
  );
}
