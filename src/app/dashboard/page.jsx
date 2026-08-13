'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Star, Gift, Clock, Heart, Bot, ChefHat, ArrowRight,
  Utensils, Calendar, TrendingUp, Bell, Settings,
  LogOut, MapPin, Phone, Sparkles, ChevronRight,
  Award, Flame, Coffee, ShoppingBag, User, Home,
} from 'lucide-react';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const user = {
  name: 'Ashmita',
  email: 'ashmitamurugesan35@gmail.com',
  tier: 'Gold Member',
  bitePoints: 2_840,
  nextTierPoints: 5_000,
  joinedYear: 2024,
  avatar: null,
};

const stats = [
  { icon: Gift,      label: 'Bite Points',     value: '2,840',  sub: '1,160 to Platinum', color: '#D4A853' },
  { icon: Calendar,  label: 'Total Visits',    value: '24',     sub: 'Last visit: 2 days ago', color: '#5C061C' },
  { icon: Heart,     label: 'Saved Dishes',    value: '12',     sub: '3 new this month', color: '#E05A7A' },
  { icon: Award,     label: 'Rewards Claimed', value: '8',      sub: 'Worth ₹4,200', color: '#2A9D8F' },
];

const recentOrders = [
  { id: 'KB2024-091', date: 'Aug 5, 2026',  items: 'Grilled Sea Bass, Tiramisu', total: '₹1,850', status: 'Completed' },
  { id: 'KB2024-087', date: 'Jul 28, 2026', items: 'Bistro Platter, House Wine', total: '₹2,400', status: 'Completed' },
  { id: 'KB2024-082', date: 'Jul 20, 2026', items: 'Chef Tasting Menu',          total: '₹3,200', status: 'Completed' },
];

const recommendations = [
  { name: "Chef's Lamb Rack",    desc: 'Slow-roasted with herb crust',     price: '₹1,400', tag: 'Chef Pick',   emoji: '🍖' },
  { name: 'Truffle Risotto',     desc: 'Black truffle, parmesan, arborio', price: '₹1,100', tag: 'Fan Fav',     emoji: '🍚' },
  { name: 'Mango Panna Cotta',  desc: 'Seasonal mango, vanilla bean',     price: '₹480',   tag: 'New',         emoji: '🍮' },
];

const upcomingReservations = [
  { date: 'Aug 10', day: 'Sunday',   time: '7:30 PM', guests: 2, table: 'Table 12 – Window View' },
];

const rewards = [
  { icon: Coffee,    label: 'Free Dessert',     points: 500,   unlocked: true  },
  { icon: Utensils,  label: '10% Off Meal',     points: 1_000, unlocked: true  },
  { icon: ChefHat,   label: 'Chef Table Access',points: 2_500, unlocked: true  },
  { icon: Star,      label: 'Private Dining',   points: 5_000, unlocked: false },
];

const NAV_ITEMS = [
  { icon: Home,      label: 'Overview',      href: '/dashboard', active: true  },
  { icon: Utensils,  label: 'Menu',          href: '/flavours',  active: false },
  { icon: Calendar,  label: 'Reservations',  href: '/reserve',   active: false },
  { icon: Gift,      label: 'Rewards',       href: '/points',    active: false },
  { icon: MapPin,    label: 'Visit Us',      href: '/visit',     active: false },
  { icon: Settings,  label: 'Settings',      href: '#',          active: false },
];

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar() {
  const initials = user.name.slice(0, 2).toUpperCase();
  const progress = Math.round((user.bitePoints / user.nextTierPoints) * 100);

  return (
    <aside className="hidden lg:flex flex-col w-72 xl:w-80 min-h-screen sticky top-0 border-r"
      style={{ background: '#1A0008', borderColor: 'rgba(255,255,255,0.06)' }}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="w-9 h-9 rounded-full flex items-center justify-center border border-yellow-400/40"
          style={{ background: 'rgba(92,6,28,0.8)' }}>
          <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
        </div>
        <div>
          <p className="text-white font-semibold text-base leading-none" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Krish Bistro</p>
          <p className="text-yellow-400/70 text-[10px] tracking-[0.18em] uppercase mt-0.5">Culinary Excellence</p>
        </div>
      </div>

      {/* User Card */}
      <div className="mx-4 mt-5 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
            style={{ background: 'linear-gradient(135deg,#5C061C,#D4A853)', color: '#fff' }}>
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm truncate">{user.name}</p>
            <p className="text-yellow-400 text-[11px] font-medium">{user.tier}</p>
          </div>
          <Bell className="w-4 h-4 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.4)' }} />
        </div>
        {/* Points progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px]">
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>{user.bitePoints.toLocaleString()} pts</span>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>{user.nextTierPoints.toLocaleString()} for Platinum</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#D4A853,#F5C842)' }} />
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 mt-5 space-y-1">
        {NAV_ITEMS.map(({ icon: Icon, label, href, active }) => (
          <Link key={label} href={href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
            style={{
              background: active ? 'rgba(92,6,28,0.6)' : 'transparent',
              color: active ? '#fff' : 'rgba(255,255,255,0.5)',
              borderLeft: active ? '3px solid #D4A853' : '3px solid transparent',
            }}>
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-5 mt-2">
        <Link href="/login"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-red-900/20 w-full"
          style={{ color: 'rgba(255,255,255,0.4)' }}>
          <LogOut className="w-4 h-4" />
          Sign Out
        </Link>
      </div>
    </aside>
  );
}

// ─── Main Dashboard Page ───────────────────────────────────────────────────────
export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="flex min-h-screen" style={{ background: '#FDF8F7', fontFamily: 'var(--font-outfit, Inter, sans-serif)' }}>
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">

        {/* Top Bar */}
        <header className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between border-b"
          style={{ background: 'rgba(253,248,247,0.95)', backdropFilter: 'blur(12px)', borderColor: '#EDD8D8' }}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-0.5" style={{ color: '#897172' }}>
              {greeting}, 👋
            </p>
            <h1 className="text-xl font-bold" style={{ color: '#5C061C', fontFamily: 'Playfair Display, Georgia, serif' }}>
              Welcome back, {user.name}!
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/reserve"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110"
              style={{ background: '#5C061C', boxShadow: '0 3px 12px rgba(92,6,28,0.3)' }}>
              <Calendar className="w-4 h-4" />
              Reserve a Table
            </Link>
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs"
              style={{ background: 'linear-gradient(135deg,#5C061C,#D4A853)', color: '#fff' }}>
              {user.name.slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-6 max-w-6xl mx-auto space-y-6">

          {/* ── Upcoming Reservation Banner ── */}
          {upcomingReservations.map((r, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-2xl border"
              style={{ background: 'linear-gradient(135deg,rgba(92,6,28,0.07),rgba(212,168,83,0.07))', borderColor: 'rgba(92,6,28,0.15)' }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center text-center flex-shrink-0"
                  style={{ background: '#5C061C' }}>
                  <span className="text-yellow-400 text-[10px] font-semibold uppercase leading-none">Aug</span>
                  <span className="text-white text-lg font-bold leading-none">10</span>
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: '#3F3335' }}>Upcoming Reservation — {r.day}, {r.time}</p>
                  <p className="text-sm" style={{ color: '#897172' }}>{r.table} · {r.guests} guests</p>
                </div>
              </div>
              <div className="flex gap-2 self-end sm:self-auto">
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors hover:bg-red-50"
                  style={{ borderColor: '#DCC0C0', color: '#5C061C' }}>Modify</button>
                <Link href="/reserve"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                  style={{ background: '#5C061C' }}>View Details</Link>
              </div>
            </div>
          ))}

          {/* ── Stats Grid ── */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map(({ icon: Icon, label, value, sub, color }) => (
              <div key={label} className="p-4 rounded-2xl border bg-white transition-shadow hover:shadow-md"
                style={{ borderColor: '#EDD8D8' }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}18` }}>
                    <Icon className="w-4.5 h-4.5" style={{ color }} />
                  </div>
                  <ChevronRight className="w-4 h-4" style={{ color: '#DCC0C0' }} />
                </div>
                <p className="text-2xl font-bold mb-0.5" style={{ color: '#3F3335' }}>{value}</p>
                <p className="text-[11px] font-semibold mb-0.5" style={{ color: '#564242' }}>{label}</p>
                <p className="text-[10px]" style={{ color: '#897172' }}>{sub}</p>
              </div>
            ))}
          </div>

          {/* ── Two Column: AI Recs + Orders ── */}
          <div className="grid lg:grid-cols-2 gap-5">

            {/* AI Recommendations */}
            <div className="rounded-2xl border bg-white overflow-hidden" style={{ borderColor: '#EDD8D8' }}>
              <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#EDD8D8' }}>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" style={{ color: '#D4A853' }} />
                  <h2 className="font-bold text-sm" style={{ color: '#3F3335' }}>AI Recommendations</h2>
                </div>
                <span className="text-[10px] font-semibold px-2 py-1 rounded-full"
                  style={{ background: 'rgba(212,168,83,0.15)', color: '#836A3A' }}>Personalised for You</span>
              </div>
              <div className="divide-y" style={{ borderColor: '#F7EAEA' }}>
                {recommendations.map(({ name, desc, price, tag, emoji }) => (
                  <div key={name} className="flex items-center gap-3 px-5 py-3.5 hover:bg-rose-50/50 transition-colors cursor-pointer">
                    <span className="text-2xl flex-shrink-0">{emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm truncate" style={{ color: '#3F3335' }}>{name}</p>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0"
                          style={{ background: 'rgba(92,6,28,0.1)', color: '#5C061C' }}>{tag}</span>
                      </div>
                      <p className="text-[11px] truncate" style={{ color: '#897172' }}>{desc}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold" style={{ color: '#5C061C' }}>{price}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 border-t" style={{ borderColor: '#EDD8D8' }}>
                <Link href="/flavours" className="flex items-center gap-1 text-xs font-semibold hover:opacity-75 transition-opacity"
                  style={{ color: '#5C061C' }}>
                  View Full Menu <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="rounded-2xl border bg-white overflow-hidden" style={{ borderColor: '#EDD8D8' }}>
              <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#EDD8D8' }}>
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" style={{ color: '#5C061C' }} />
                  <h2 className="font-bold text-sm" style={{ color: '#3F3335' }}>Recent Orders</h2>
                </div>
                <Link href="#" className="text-[11px] font-semibold hover:opacity-75" style={{ color: '#5C061C' }}>View All</Link>
              </div>
              <div className="divide-y" style={{ borderColor: '#F7EAEA' }}>
                {recentOrders.map(({ id, date, items, total, status }) => (
                  <div key={id} className="px-5 py-3.5">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-xs" style={{ color: '#897172' }}>{id} · {date}</p>
                        <p className="text-sm font-medium truncate mt-0.5" style={{ color: '#3F3335' }}>{items}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-bold text-sm" style={{ color: '#5C061C' }}>{total}</p>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                          style={{ background: 'rgba(42,157,143,0.12)', color: '#2A9D8F' }}>{status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 border-t" style={{ borderColor: '#EDD8D8' }}>
                <Link href="/reserve" className="flex items-center gap-1 text-xs font-semibold hover:opacity-75 transition-opacity"
                  style={{ color: '#5C061C' }}>
                  Make a Reservation <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* ── Rewards ── */}
          <div className="rounded-2xl border bg-white overflow-hidden" style={{ borderColor: '#EDD8D8' }}>
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#EDD8D8' }}>
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4" style={{ color: '#D4A853' }} />
                <h2 className="font-bold text-sm" style={{ color: '#3F3335' }}>Your Rewards</h2>
              </div>
              <Link href="/points" className="text-[11px] font-semibold hover:opacity-75" style={{ color: '#5C061C' }}>Redeem Points</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px" style={{ background: '#EDD8D8' }}>
              {rewards.map(({ icon: Icon, label, points, unlocked }) => (
                <div key={label} className="flex flex-col items-center text-center p-5 bg-white hover:bg-rose-50/40 transition-colors cursor-pointer">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                    style={{ background: unlocked ? 'rgba(92,6,28,0.1)' : 'rgba(0,0,0,0.04)' }}>
                    <Icon className="w-5 h-5" style={{ color: unlocked ? '#5C061C' : '#C4A4A4' }} />
                  </div>
                  <p className="font-semibold text-xs mb-1" style={{ color: unlocked ? '#3F3335' : '#C4A4A4' }}>{label}</p>
                  <p className="text-[11px] font-bold" style={{ color: unlocked ? '#D4A853' : '#C4A4A4' }}>{points.toLocaleString()} pts</p>
                  {unlocked
                    ? <span className="mt-1.5 text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(42,157,143,0.12)', color: '#2A9D8F' }}>UNLOCKED</span>
                    : <span className="mt-1.5 text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(0,0,0,0.05)', color: '#C4A4A4' }}>LOCKED</span>}
                </div>
              ))}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-4">
            {[
              { href: '/flavours',   icon: Utensils,  label: 'Explore Menu',     sub: 'Browse all dishes'   },
              { href: '/reserve',    icon: Calendar,  label: 'Book a Table',     sub: 'Secure your spot'    },
              { href: '/experience', icon: Star,      label: 'Our Experience',   sub: 'Events & ambiance'   },
              { href: '/specials',   icon: ChefHat,   label: "Chef's Specials",  sub: 'Seasonal favourites' },
              { href: '/points',     icon: TrendingUp,label: 'Bite Points',      sub: 'Track & redeem'      },
              { href: '/visit',      icon: MapPin,    label: 'Visit Us',         sub: 'Hours & location'    },
            ].map(({ href, icon: Icon, label, sub }) => (
              <Link key={label} href={href}
                className="flex items-center gap-3 p-4 rounded-2xl border bg-white hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group"
                style={{ borderColor: '#EDD8D8' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{ background: 'rgba(92,6,28,0.08)' }}>
                  <Icon className="w-4 h-4" style={{ color: '#5C061C' }} />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate" style={{ color: '#3F3335' }}>{label}</p>
                  <p className="text-[11px] truncate" style={{ color: '#897172' }}>{sub}</p>
                </div>
                <ChevronRight className="w-4 h-4 ml-auto flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#5C061C' }} />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
