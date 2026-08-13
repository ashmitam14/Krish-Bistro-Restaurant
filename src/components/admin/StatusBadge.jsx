'use client';

const STATUS_CONFIG = {
  // Reservation statuses
  Pending:   { bg: 'rgba(212,175,55,0.12)', color: '#836A3A',  label: 'Pending' },
  Confirmed: { bg: 'rgba(39,174,96,0.12)',  color: '#27ae60',  label: 'Confirmed' },
  Cancelled: { bg: 'rgba(231,76,60,0.12)',  color: '#e74c3c',  label: 'Cancelled' },
  Completed: { bg: 'rgba(74,4,4,0.08)',     color: '#4A0404',  label: 'Completed' },
  // Order statuses
  New:       { bg: 'rgba(52,152,219,0.12)', color: '#2980b9',  label: 'New' },
  Preparing: { bg: 'rgba(230,126,34,0.12)', color: '#e67e22',  label: 'Preparing' },
  Ready:     { bg: 'rgba(39,174,96,0.12)',  color: '#27ae60',  label: 'Ready' },
  // Review statuses
  Approved:  { bg: 'rgba(39,174,96,0.12)',  color: '#27ae60',  label: 'Approved' },
  Hidden:    { bg: 'rgba(231,76,60,0.12)',  color: '#e74c3c',  label: 'Hidden' },
  // Customer
  Active:    { bg: 'rgba(39,174,96,0.12)',  color: '#27ae60',  label: 'Active' },
  VIP:       { bg: 'rgba(212,175,55,0.15)', color: '#836A3A',  label: '⭐ VIP' },
  // Menu
  Available:   { bg: 'rgba(39,174,96,0.12)', color: '#27ae60', label: 'Available' },
  Unavailable: { bg: 'rgba(231,76,60,0.12)', color: '#e74c3c', label: 'Unavailable' },
};

export default function StatusBadge({ status, small = false }) {
  const cfg = STATUS_CONFIG[status] || { bg: 'rgba(0,0,0,0.06)', color: '#666', label: status };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      background: cfg.bg, color: cfg.color,
      borderRadius: 99, fontWeight: 700,
      fontSize: small ? 10 : 11,
      padding: small ? '2px 7px' : '3px 10px',
      whiteSpace: 'nowrap',
    }}>
      {cfg.label}
    </span>
  );
}
