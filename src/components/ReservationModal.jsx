'use client';

import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowLeft, ArrowRight, CheckCircle2, CalendarDays, Clock, Users, Utensils } from 'lucide-react';
import { useAuth } from './AuthContext';

const KB_RESERVATIONS_KEY = 'kb_reservations';

const SEATING_OPTIONS = ['Family & Friends', 'Couples', 'Solo Workspace'];

const GUEST_OPTIONS = [
  '1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests',
  '6 Guests', '7 Guests', '8 Guests', '9 Guests', '10+ Guests',
];

const TABLE_OPTIONS = ['1 Table', '2 Tables', '3 Tables', '4 Tables', '5 Tables'];

const OCCASION_OPTIONS = [
  'Casual Dining', 'Birthday', 'Anniversary', 'Business Meeting',
  'Family Gathering', 'Celebration', 'Other',
];

const TIME_OPTIONS = [
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM',
];

function generateReservationId() {
  const year = new Date().getFullYear();
  const num = Math.floor(10000 + Math.random() * 90000);
  return `KB-${year}-${num}`;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

// ─── Field Components ─────────────────────────────────────────────────────────

function FieldLabel({ children, required }) {
  return (
    <label className="block text-xs font-semibold uppercase mb-1.5"
      style={{ color: '#3F3335', letterSpacing: '0.1em', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {children}{required && <span style={{ color: '#5C061C' }}> *</span>}
    </label>
  );
}

function TextInput({ id, value, onChange, placeholder, type = 'text', readOnly, required }) {
  const [focus, setFocus] = useState(false);
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      placeholder={placeholder}
      readOnly={readOnly}
      required={required}
      className="w-full px-4 py-3 rounded-xl border text-sm bg-white outline-none transition-all duration-200"
      style={{
        borderColor: focus ? '#5C061C' : '#DCC0C0',
        boxShadow: focus ? '0 0 0 3px rgba(92,6,28,0.10)' : 'none',
        color: '#231919',
        background: readOnly ? '#F7F0F0' : '#fff',
      }}
    />
  );
}

function SelectInput({ id, value, onChange, options, required }) {
  const [focus, setFocus] = useState(false);
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      required={required}
      className="w-full px-4 py-3 rounded-xl border text-sm bg-white outline-none transition-all duration-200 cursor-pointer"
      style={{
        borderColor: focus ? '#5C061C' : '#DCC0C0',
        boxShadow: focus ? '0 0 0 3px rgba(92,6,28,0.10)' : 'none',
        color: '#231919',
      }}
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

function TextArea({ id, value, onChange, placeholder }) {
  const [focus, setFocus] = useState(false);
  return (
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      placeholder={placeholder}
      rows={3}
      className="w-full px-4 py-3 rounded-xl border text-sm bg-white outline-none transition-all duration-200 resize-none"
      style={{
        borderColor: focus ? '#5C061C' : '#DCC0C0',
        boxShadow: focus ? '0 0 0 3px rgba(92,6,28,0.10)' : 'none',
        color: '#231919',
      }}
    />
  );
}

// ─── Step 1: Form ─────────────────────────────────────────────────────────────
function FormStep({ form, onChange, onNext, onClose }) {
  const errors = useMemo(() => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.email.trim()) e.email = 'Email is required';
    if (!form.date) e.date = 'Date is required';
    if (!form.time) e.time = 'Time is required';
    return e;
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) return;
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b px-5 py-4 flex-shrink-0"
        style={{ borderColor: 'rgba(92,6,28,0.1)' }}>
        <div>
          <p className="text-xs uppercase tracking-[0.26em] font-semibold"
            style={{ color: 'rgba(92,6,28,0.6)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Reserve Your Table
          </p>
          <h2 className="mt-0.5 text-2xl font-bold" style={{ color: '#5C061C', fontFamily: 'Playfair Display, Georgia, serif' }}>
            Tell us about your visit.
          </h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-burgundy hover:text-white"
          style={{ color: '#5C061C' }}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">

        {/* Full Name */}
        <div>
          <FieldLabel required>Full Name</FieldLabel>
          <TextInput id="res-name" value={form.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            placeholder="Your full name" required />
          {errors.fullName && <p className="mt-1 text-xs" style={{ color: '#ba1a1a' }}>{errors.fullName}</p>}
        </div>

        {/* Phone */}
        <div>
          <FieldLabel required>Phone Number</FieldLabel>
          <TextInput id="res-phone" type="tel" value={form.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="+91 98765 43210" required />
          {errors.phone && <p className="mt-1 text-xs" style={{ color: '#ba1a1a' }}>{errors.phone}</p>}
        </div>

        {/* Email */}
        <div>
          <FieldLabel required>Email Address</FieldLabel>
          <TextInput id="res-email" type="email" value={form.email}
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="your@email.com" required />
          {errors.email && <p className="mt-1 text-xs" style={{ color: '#ba1a1a' }}>{errors.email}</p>}
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel required>Date</FieldLabel>
            <TextInput id="res-date" type="date" value={form.date}
              onChange={(e) => onChange('date', e.target.value)}
              required />
            {errors.date && <p className="mt-1 text-xs" style={{ color: '#ba1a1a' }}>{errors.date}</p>}
          </div>
          <div>
            <FieldLabel required>Preferred Time</FieldLabel>
            <SelectInput id="res-time" value={form.time}
              onChange={(e) => onChange('time', e.target.value)}
              options={TIME_OPTIONS} required />
          </div>
        </div>

        {/* Guests & Tables */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel>Number of Guests</FieldLabel>
            <SelectInput id="res-guests" value={form.guests}
              onChange={(e) => onChange('guests', e.target.value)}
              options={GUEST_OPTIONS} />
          </div>
          <div>
            <FieldLabel>Number of Tables</FieldLabel>
            <SelectInput id="res-tables" value={form.tables}
              onChange={(e) => onChange('tables', e.target.value)}
              options={TABLE_OPTIONS} />
          </div>
        </div>

        {/* Seating Experience */}
        <div>
          <FieldLabel>Seating Experience</FieldLabel>
          <SelectInput id="res-experience" value={form.experience}
            onChange={(e) => onChange('experience', e.target.value)}
            options={SEATING_OPTIONS} />
        </div>

        {/* Occasion */}
        <div>
          <FieldLabel>Occasion</FieldLabel>
          <SelectInput id="res-occasion" value={form.occasion}
            onChange={(e) => onChange('occasion', e.target.value)}
            options={OCCASION_OPTIONS} />
        </div>

        {/* Special Requests */}
        <div>
          <FieldLabel>Special Requests <span style={{ color: '#897172', fontSize: '10px', textTransform: 'none', letterSpacing: 0 }}>(Optional)</span></FieldLabel>
          <TextArea id="res-special"
            value={form.specialRequests}
            onChange={(e) => onChange('specialRequests', e.target.value)}
            placeholder="e.g. Window seat, birthday decoration, baby chair, quiet table…" />
        </div>

      </div>

      {/* Footer CTA */}
      <div className="border-t px-5 py-4 flex-shrink-0" style={{ borderColor: 'rgba(92,6,28,0.1)' }}>
        <button
          type="submit"
          disabled={Object.keys(errors).length > 0}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: '#5C061C', boxShadow: '0 16px 32px rgba(92,6,28,0.18)' }}
        >
          Review Booking
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

// ─── Step 2: Summary ──────────────────────────────────────────────────────────
function SummaryStep({ form, onBack, onConfirm, onClose }) {
  const rows = [
    { icon: Users, label: 'Guest', value: form.fullName },
    { icon: CalendarDays, label: 'Date', value: formatDate(form.date) },
    { icon: Clock, label: 'Time', value: form.time },
    { icon: Users, label: 'Guests', value: form.guests },
    { icon: Utensils, label: 'Tables', value: form.tables },
    { icon: Utensils, label: 'Experience', value: form.experience },
    { icon: CalendarDays, label: 'Occasion', value: form.occasion },
    ...(form.specialRequests ? [{ icon: Utensils, label: 'Special Request', value: form.specialRequests }] : []),
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b px-5 py-4 flex-shrink-0"
        style={{ borderColor: 'rgba(92,6,28,0.1)' }}>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onBack} aria-label="Back"
            className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:bg-rose-50"
            style={{ borderColor: '#DCC0C0', color: '#5C061C' }}>
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] font-semibold"
              style={{ color: 'rgba(92,6,28,0.6)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Almost There
            </p>
            <h2 className="mt-0.5 text-2xl font-bold" style={{ color: '#5C061C', fontFamily: 'Playfair Display, Georgia, serif' }}>
              Booking Summary
            </h2>
          </div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-burgundy hover:text-white"
          style={{ color: '#5C061C' }}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <div className="rounded-2xl border overflow-hidden" style={{ borderColor: '#EDD8D8' }}>
          {rows.map(({ label, value }, i) => (
            <div key={label}
              className={`flex items-start justify-between gap-4 px-5 py-3.5 ${i !== rows.length - 1 ? 'border-b' : ''}`}
              style={{ borderColor: '#F7EAEA', background: i % 2 === 0 ? '#fff' : '#FDF8F7' }}>
              <span className="text-xs font-semibold uppercase tracking-wide flex-shrink-0"
                style={{ color: '#897172', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {label}
              </span>
              <span className="text-sm font-medium text-right" style={{ color: '#3F3335' }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t px-5 py-4 flex-shrink-0" style={{ borderColor: 'rgba(92,6,28,0.1)' }}>
        <button
          type="button"
          onClick={onConfirm}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold text-white transition-all hover:brightness-110"
          style={{ background: '#5C061C', boxShadow: '0 16px 32px rgba(92,6,28,0.18)' }}
        >
          Confirm Reservation
          <CheckCircle2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Step 3: Confirmation ─────────────────────────────────────────────────────
function ConfirmationStep({ form, reservationId, onViewReservation, onClose }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b px-5 py-4 flex-shrink-0"
        style={{ borderColor: 'rgba(92,6,28,0.1)' }}>
        <div>
          <p className="text-xs uppercase tracking-[0.26em] font-semibold"
            style={{ color: 'rgba(92,6,28,0.6)', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Booking Confirmed
          </p>
          <h2 className="mt-0.5 text-2xl font-bold" style={{ color: '#5C061C', fontFamily: 'Playfair Display, Georgia, serif' }}>
            Reservation Confirmed!
          </h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-burgundy hover:text-white"
          style={{ color: '#5C061C' }}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        {/* Success Banner */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
            style={{ background: 'rgba(42,157,143,0.12)' }}>
            <CheckCircle2 className="w-8 h-8" style={{ color: '#2A9D8F' }} />
          </div>
          <p className="text-sm" style={{ color: '#564242' }}>
            We look forward to welcoming you to Krish Bistro.
          </p>
          <p className="mt-2 font-mono text-xs font-bold px-3 py-1.5 rounded-full inline-block"
            style={{ background: 'rgba(92,6,28,0.08)', color: '#5C061C' }}>
            {reservationId}
          </p>
        </div>

        {/* Confirmation Card */}
        <div className="rounded-2xl border overflow-hidden" style={{ borderColor: '#EDD8D8' }}>
          {[
            { label: 'Reservation ID', value: reservationId },
            { label: 'Name', value: form.fullName },
            { label: 'Date', value: formatDate(form.date) },
            { label: 'Time', value: form.time },
            { label: 'Guests', value: form.guests },
            { label: 'Tables', value: form.tables },
            { label: 'Experience', value: form.experience },
            { label: 'Occasion', value: form.occasion },
          ].map(({ label, value }, i, arr) => (
            <div key={label}
              className={`flex items-start justify-between gap-4 px-5 py-3.5 ${i !== arr.length - 1 ? 'border-b' : ''}`}
              style={{ borderColor: '#F7EAEA', background: i % 2 === 0 ? '#fff' : '#FDF8F7' }}>
              <span className="text-xs font-semibold uppercase tracking-wide flex-shrink-0"
                style={{ color: '#897172', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {label}
              </span>
              <span className="text-sm font-medium text-right" style={{ color: '#3F3335' }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t px-5 py-4 flex-shrink-0 space-y-3" style={{ borderColor: 'rgba(92,6,28,0.1)' }}>
        <button
          type="button"
          onClick={onViewReservation}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold text-white transition-all hover:brightness-110"
          style={{ background: '#5C061C', boxShadow: '0 16px 32px rgba(92,6,28,0.18)' }}
        >
          View Reservation
        </button>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-2xl border text-sm font-semibold transition hover:bg-rose-50"
          style={{ borderColor: '#DCC0C0', color: '#5C061C' }}
        >
          Back to Site
        </button>
      </div>
    </div>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────
export default function ReservationModal({ open, onClose, initialExperience = 'Family & Friends', onViewProfile }) {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1); // 1=form 2=summary 3=confirm
  const [reservationId, setReservationId] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    date: '',
    time: '7:00 PM',
    guests: '2 Guests',
    tables: '1 Table',
    experience: initialExperience,
    occasion: 'Casual Dining',
    specialRequests: '',
  });

  useEffect(() => { setMounted(true); }, []);

  // Sync form defaults with user & experience when modal opens/resets
  useEffect(() => {
    if (open) {
      setStep(1);
      setForm((prev) => ({
        ...prev,
        fullName: user?.name || prev.fullName,
        email: user?.email || prev.email,
        experience: initialExperience,
      }));
    }
  }, [open, user, initialExperience]);

  // Body scroll lock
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

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleConfirm = () => {
    const id = generateReservationId();
    setReservationId(id);

    // Build guests/tables as raw numbers for profile display
    const guestsNum = parseInt(form.guests) || 1;
    const tablesNum = parseInt(form.tables) || 1;

    const reservation = {
      id,
      userEmail: user?.email || form.email,
      fullName: form.fullName,
      phone: form.phone,
      email: form.email,
      date: form.date,
      time: form.time,
      guests: guestsNum,
      tables: tablesNum,
      experience: form.experience,
      occasion: form.occasion,
      specialRequests: form.specialRequests,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(KB_RESERVATIONS_KEY) || '[]');
      localStorage.setItem(KB_RESERVATIONS_KEY, JSON.stringify([reservation, ...existing]));
      // Notify admin tab in real time
      try { new BroadcastChannel('kb_admin').postMessage({ type: 'NEW_RESERVATION', payload: reservation }); } catch { /* ignore */ }
    } catch {
      // ignore
    }

    setStep(3);
  };

  if (!mounted) return null;

  const modal = (
    <div
      className={`fixed inset-0 z-[70] transition ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      {/* Modal Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Reserve a table"
        className={`absolute right-0 top-0 h-full w-full max-w-lg border-l flex flex-col transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{
          background: '#FDF8F7',
          borderColor: 'rgba(92,6,28,0.1)',
          boxShadow: '0 30px 80px rgba(62,19,17,0.28)',
        }}
      >
        {/* Step indicator */}
        <div className="flex items-center gap-2 px-5 pt-3 flex-shrink-0">
          {[1, 2, 3].map((s) => (
            <div key={s} className="h-1 flex-1 rounded-full transition-all duration-300"
              style={{ background: s <= step ? '#5C061C' : '#EDD8D8' }} />
          ))}
        </div>

        {step === 1 && (
          <FormStep form={form} onChange={handleChange} onNext={() => setStep(2)} onClose={onClose} />
        )}
        {step === 2 && (
          <SummaryStep form={form} onBack={() => setStep(1)} onConfirm={handleConfirm} onClose={onClose} />
        )}
        {step === 3 && (
          <ConfirmationStep
            form={form}
            reservationId={reservationId}
            onClose={onClose}
            onViewReservation={() => { onClose(); onViewProfile?.(); }}
          />
        )}
      </aside>
    </div>
  );

  return createPortal(modal, document.body);
}
