'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X, Star, CalendarDays, ShoppingBag, Heart, LogOut,
  Phone, Mail, CheckCircle2, Clock, ChevronDown, ChevronUp,
  UtensilsCrossed,
} from 'lucide-react';
import { useAuth } from './AuthContext';
import { useFavourites } from './FavouritesContext';

const KB_RESERVATIONS_KEY = 'kb_reservations';
const KB_ORDERS_KEY = 'kb_orders';

function getInitials(name) {
  if (!name) return '?';
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch { return dateStr; }
}

function isUpcoming(dateStr) {
  if (!dateStr) return false;
  try { return new Date(dateStr) >= new Date(new Date().toDateString()); }
  catch { return false; }
}

// ─── Reservation Card ─────────────────────────────────────────────────────────
function ReservationCard({ res }) {
  return (
    <div className="rounded-2xl border p-4 space-y-2" style={{ background: '#fff', borderColor: '#EDD8D8' }}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-sm" style={{ color: '#5C061C', fontFamily: 'Playfair Display, Georgia, serif' }}>
            Krish Bistro
          </p>
          <p className="text-xs mt-0.5" style={{ color: '#897172' }}>{res.experience}</p>
        </div>
        <span className="text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1"
          style={{
            background: isUpcoming(res.date) ? 'rgba(42,157,143,0.12)' : 'rgba(0,0,0,0.06)',
            color: isUpcoming(res.date) ? '#2A9D8F' : '#897172',
          }}>
          <CheckCircle2 className="w-3 h-3" />
          {res.status || 'Confirmed'}
        </span>
      </div>
      <div className="flex items-center gap-4 text-xs" style={{ color: '#3F3335' }}>
        <span className="flex items-center gap-1">
          <CalendarDays className="w-3.5 h-3.5" style={{ color: '#5C061C' }} />
          {formatDate(res.date)}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" style={{ color: '#5C061C' }} />
          {res.time}
        </span>
      </div>
      <div className="flex flex-wrap gap-3 text-xs" style={{ color: '#564242' }}>
        <span>{res.guests} Guest{res.guests !== 1 ? 's' : ''}</span>
        <span>·</span>
        <span>{res.tables} Table{res.tables !== 1 ? 's' : ''}</span>
        {res.occasion && res.occasion !== 'Casual Dining' && (
          <><span>·</span><span>{res.occasion}</span></>
        )}
      </div>
      {res.specialRequests && (
        <p className="text-xs italic" style={{ color: '#897172' }}>"{res.specialRequests}"</p>
      )}
      <p className="text-[10px] font-mono" style={{ color: '#C4A4A4' }}>ID: {res.id}</p>
    </div>
  );
}

// ─── Order Card ───────────────────────────────────────────────────────────────
function OrderCard({ order }) {
  return (
    <div className="rounded-2xl border p-4 space-y-2" style={{ background: '#fff', borderColor: '#EDD8D8' }}>
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold text-sm" style={{ color: '#3F3335' }}>Order #{order.id}</p>
        <span className="text-[10px] font-bold px-2 py-1 rounded-full"
          style={{ background: 'rgba(42,157,143,0.12)', color: '#2A9D8F' }}>
          ✓ Confirmed
        </span>
      </div>
      <div className="space-y-0.5">
        {order.items.map((item, i) => (
          <p key={i} className="text-xs" style={{ color: '#564242' }}>
            {item.name} × {item.quantity}
          </p>
        ))}
      </div>
      <div className="flex items-center justify-between pt-1 border-t" style={{ borderColor: '#F7EAEA' }}>
        <span className="text-xs font-bold" style={{ color: '#5C061C' }}>
          Total: ₹{order.total.toLocaleString('en-IN')}
        </span>
        <span className="text-[10px]" style={{ color: '#897172' }}>{formatDate(order.date)}</span>
      </div>
    </div>
  );
}

// ─── Favourite Dish Card ───────────────────────────────────────────────────────
function FavouriteCard({ dish, onRemove }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border p-3"
      style={{ background: '#fff', borderColor: '#EDD8D8' }}>
      {/* Dish image thumbnail */}
      <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-rose-light/30">
        {dish.image && !dish.image.endsWith('.svg') ? (
          <img src={dish.image} alt={dish.name}
            className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5" style={{ color: '#DCC0C0' }} />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm truncate"
          style={{ color: '#3F3335', fontFamily: 'Playfair Display, Georgia, serif' }}>
          {dish.name}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs font-bold" style={{ color: '#5C061C' }}>
            ₹{dish.price.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full"
            style={{ background: 'rgba(92,6,28,0.07)', color: '#897172' }}>
            {dish.category}
          </span>
        </div>
      </div>

      {/* Remove heart button */}
      <button
        type="button"
        onClick={() => onRemove(dish)}
        className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-rose-50"
        style={{ color: '#5C061C' }}
        aria-label={`Remove ${dish.name} from favourites`}
        title="Remove from favourites"
      >
        <Heart className="w-4 h-4 fill-current" />
      </button>
    </div>
  );
}

// ─── Main Panel ───────────────────────────────────────────────────────────────
export default function UserProfilePanel({ open, onClose }) {
  const { user, logout } = useAuth();
  const { favouriteItems, toggleFavourite } = useFavourites();
  const [mounted, setMounted] = useState(false);
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showPast, setShowPast] = useState(false);

  // Refs for scrolling to sections
  const favsRef = useRef(null);
  const reservationsRef = useRef(null);
  const ordersRef = useRef(null);

  useEffect(() => { setMounted(true); }, []);

  // Load reservations & orders from localStorage whenever the panel opens
  useEffect(() => {
    if (!open || !user) return;
    try {
      const allRes = JSON.parse(localStorage.getItem(KB_RESERVATIONS_KEY) || '[]');
      setReservations(allRes.filter((r) => r.userEmail === user.email));
    } catch { setReservations([]); }
    try {
      const allOrders = JSON.parse(localStorage.getItem(KB_ORDERS_KEY) || '[]');
      setOrders(allOrders.filter((o) => o.userEmail === user.email));
    } catch { setOrders([]); }
  }, [open, user]);

  // Lock body scroll when open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', handler);
    };
  }, [open, onClose]);

  const upcomingRes = useMemo(() => reservations.filter((r) => isUpcoming(r.date)), [reservations]);
  const pastRes = useMemo(() => reservations.filter((r) => !isUpcoming(r.date)), [reservations]);

  const handleSignOut = () => { logout(); onClose(); };

  const scrollTo = (ref) => {
    ref?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!mounted) return null;

  const initials = getInitials(user?.name);
  const bitePoints = 240;

  // Stats tiles — each scrolls to the relevant section when clicked
  const stats = [
    { icon: Star,        value: bitePoints,           label: 'Bite Points',   color: '#D4A853', ref: null },
    { icon: CalendarDays,value: reservations.length,  label: 'Reservations',  color: '#5C061C', ref: reservationsRef },
    { icon: ShoppingBag, value: orders.length,        label: 'Orders',        color: '#5C061C', ref: ordersRef },
    { icon: Heart,       value: favouriteItems.length, label: 'Favourites',   color: '#E05A7A', ref: favsRef },
  ];

  const panel = (
    <div className={`fixed inset-0 z-[70] transition ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}>
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="User profile"
        className={`absolute right-0 top-0 h-full w-full max-w-md border-l flex flex-col transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ background: '#FDF8F7', borderColor: 'rgba(92,6,28,0.1)', boxShadow: '0 30px 80px rgba(62,19,17,0.28)' }}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between border-b px-5 py-4 flex-shrink-0"
          style={{ borderColor: 'rgba(92,6,28,0.1)' }}>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] font-semibold"
              style={{ color: 'rgba(92,6,28,0.6)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              My Profile
            </p>
            <h2 className="mt-0.5 font-bold text-2xl"
              style={{ color: '#5C061C', fontFamily: 'Playfair Display, Georgia, serif' }}>
              Welcome, {user?.name?.split(' ')[0] || 'Guest'}
            </h2>
          </div>
          <button type="button" onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-burgundy hover:text-white"
            style={{ color: '#5C061C' }} aria-label="Close profile">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* ── Scrollable Body ── */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">

          {/* ── User Info Card ── */}
          <div className="rounded-2xl border p-5" style={{ background: '#fff', borderColor: '#EDD8D8' }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0"
                style={{ background: 'linear-gradient(135deg,#5C061C,#D4A853)', color: '#fff' }}>
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-base truncate"
                  style={{ color: '#3F3335', fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {user?.name}
                </p>
                <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-1"
                  style={{ background: 'rgba(212,168,83,0.15)', color: '#836A3A' }}>
                  Gold Member
                </span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2.5" style={{ color: '#564242' }}>
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: '#5C061C' }} />
                <span className="truncate">{user?.email}</span>
              </div>
              {user?.phone && (
                <div className="flex items-center gap-2.5" style={{ color: '#564242' }}>
                  <Phone className="w-4 h-4 flex-shrink-0" style={{ color: '#5C061C' }} />
                  <span>{user.phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* ── Stats Row — each card is clickable and scrolls to section ── */}
          <div className="grid grid-cols-4 gap-2">
            {stats.map(({ icon: Icon, value, label, color, ref: sectionRef }) => (
              <button
                key={label}
                type="button"
                onClick={() => sectionRef && scrollTo(sectionRef)}
                className={`rounded-xl border p-3 text-center transition-all duration-200 ${
                  sectionRef ? 'hover:shadow-md hover:-translate-y-0.5 cursor-pointer' : 'cursor-default'
                }`}
                style={{ background: '#fff', borderColor: '#EDD8D8' }}
              >
                <Icon className="w-4 h-4 mx-auto mb-1" style={{ color }} />
                <p className="font-bold text-base leading-none" style={{ color: '#3F3335' }}>{value}</p>
                <p className="text-[9px] mt-0.5 leading-tight" style={{ color: '#897172' }}>{label}</p>
              </button>
            ))}
          </div>

          {/* ── My Favourites ── */}
          <div ref={favsRef}>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-3"
              style={{ color: '#5C061C', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              My Favourites
            </p>

            {favouriteItems.length === 0 ? (
              <div className="rounded-2xl border p-5 text-center" style={{ background: '#fff', borderColor: '#EDD8D8' }}>
                <Heart className="w-8 h-8 mx-auto mb-2" style={{ color: '#DCC0C0' }} />
                <p className="text-sm" style={{ color: '#897172' }}>No favourite dishes yet.</p>
                <p className="text-xs mt-1" style={{ color: '#C4A4A4' }}>
                  Tap the ♡ on any dish to save it here.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {favouriteItems.map((dish) => (
                  <FavouriteCard
                    key={dish.id}
                    dish={dish}
                    onRemove={toggleFavourite}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ── My Reservations ── */}
          <div ref={reservationsRef}>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-3"
              style={{ color: '#5C061C', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              My Reservations
            </p>

            {reservations.length === 0 ? (
              <div className="rounded-2xl border p-5 text-center" style={{ background: '#fff', borderColor: '#EDD8D8' }}>
                <CalendarDays className="w-8 h-8 mx-auto mb-2" style={{ color: '#DCC0C0' }} />
                <p className="text-sm" style={{ color: '#897172' }}>No reservations yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {upcomingRes.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: '#2A9D8F' }}>
                      Upcoming
                    </p>
                    <div className="space-y-2">
                      {upcomingRes.map((r) => <ReservationCard key={r.id} res={r} />)}
                    </div>
                  </div>
                )}
                {pastRes.length > 0 && (
                  <div>
                    <button type="button" onClick={() => setShowPast((p) => !p)}
                      className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest mb-2 hover:opacity-70 transition-opacity"
                      style={{ color: '#897172' }}>
                      {showPast ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      Past ({pastRes.length})
                    </button>
                    {showPast && (
                      <div className="space-y-2">
                        {pastRes.map((r) => <ReservationCard key={r.id} res={r} />)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── My Orders ── */}
          <div ref={ordersRef}>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-3"
              style={{ color: '#5C061C', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              My Orders
            </p>

            {orders.length === 0 ? (
              <div className="rounded-2xl border p-5 text-center" style={{ background: '#fff', borderColor: '#EDD8D8' }}>
                <ShoppingBag className="w-8 h-8 mx-auto mb-2" style={{ color: '#DCC0C0' }} />
                <p className="text-sm" style={{ color: '#897172' }}>No orders yet.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {orders.map((o) => <OrderCard key={o.id} order={o} />)}
              </div>
            )}
          </div>

        </div>

        {/* ── Footer: Sign Out ── */}
        <div className="border-t px-5 py-4 flex-shrink-0"
          style={{ borderColor: 'rgba(92,6,28,0.1)', background: '#FDF8F7' }}>
          <button type="button" onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-semibold transition hover:bg-rose-50"
            style={{ borderColor: '#DCC0C0', color: '#5C061C' }}>
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </div>
  );

  return createPortal(panel, document.body);
}
