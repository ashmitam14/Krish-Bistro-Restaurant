'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../components/AuthContext';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Star,
  Gift,
  Clock,
  Heart,
  Bot,
  PartyPopper,
  ChefHat,
  Wine,
  LayoutGrid,
  ChevronRight,
} from 'lucide-react';

const features = [
  { icon: ChefHat,    label: 'Chef',         sub: 'Recommended' },
  { icon: Wine,       label: 'Premium',      sub: 'Experience'  },
  { icon: LayoutGrid, label: 'AI Dining',    sub: 'Assistant'   },
  { icon: Gift,       label: 'Earn',         sub: 'Bite Points' },
  { icon: Clock,      label: 'Live',         sub: 'Parking Info' },
  { icon: Star,       label: 'Exclusive',    sub: 'Offers'       },
];

const benefits = [
  { icon: Star,        label: 'Personalized',     sub: 'Recommendations' },
  { icon: Gift,        label: 'Earn',             sub: 'Bite Points'     },
  { icon: Clock,       label: 'Faster',           sub: 'Reservations'    },
  { icon: Heart,       label: 'Save Favourite',   sub: 'Dishes'          },
  { icon: Bot,         label: 'AI Concierge',     sub: 'Access'          },
  { icon: PartyPopper, label: 'Exclusive Dining', sub: 'Events & Offers' },
];

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe]     = useState(true);
  const [email, setEmail]               = useState('');
  const [password, setPassword]         = useState('');
  const [emailFocus, setEmailFocus]     = useState(false);
  const [passFocus, setPassFocus]       = useState(false);
  const [loading, setLoading]           = useState(false);

  const handleLogin = () => {
    setLoading(true);
    // Save user to auth context and localStorage
    auth.login(email);
    // Simulate a brief auth delay, then go to home
    setTimeout(() => {
      router.push('/home');
    }, 800);
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: 'var(--font-outfit, Inter, sans-serif)' }}>

      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[42%] relative flex-col overflow-hidden">
        <Image
          src="/bistro-bg.png"
          alt="Krish Bistro restaurant interior"
          fill
          priority
          className="object-cover"
          style={{ filter: 'brightness(0.55)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10" />

        <div className="relative z-20 flex flex-col h-full p-10 xl:p-14">
          <div className="flex items-center gap-3 mb-auto">
            <div className="w-10 h-10 rounded-full flex items-center justify-center border border-yellow-400/60"
              style={{ background: 'rgba(92,6,28,0.7)' }}>
              <Star className="w-5 h-5 text-yellow-400" fill="currentColor" />
            </div>
            <div>
              <p className="text-white font-semibold text-lg leading-tight" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Krish Bistro
              </p>
              <p className="text-yellow-400/80 text-[10px] tracking-[0.2em] uppercase font-medium">
                Culinary Excellence
              </p>
            </div>
          </div>

          <div className="mt-10 mb-8">
            <h1 className="text-white leading-tight mb-4"
              style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700 }}>
              Every Great Meal<br />Begins With<br />
              <span style={{ color: '#D4A853', fontStyle: 'italic' }}>Confidence</span>
            </h1>
            <p className="text-white/75 text-base leading-relaxed max-w-xs">
              Discover personalized dining, exclusive rewards and unforgettable experiences.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 mb-10">
            {features.map(({ icon: Icon, label, sub }) => (
              <div key={label}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-white/20 backdrop-blur-sm"
                style={{ background: 'rgba(255,255,255,0.08)' }}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(212,168,83,0.2)' }}>
                  <Icon className="w-3.5 h-3.5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-white text-[11px] font-semibold leading-none">{label}</p>
                  <p className="text-white/60 text-[10px] leading-tight mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border border-white/20 rounded-2xl px-5 py-4 backdrop-blur-sm"
            style={{ background: 'rgba(255,255,255,0.07)' }}>
            <p className="text-white/90 text-sm italic leading-relaxed">
              &ldquo;Good food is the foundation of happiness.&rdquo;
            </p>
            <p className="text-yellow-400 text-sm font-medium mt-2"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              &ndash; Chef Krish
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 overflow-y-auto"
        style={{ background: '#FDF8F7' }}>
        <div className="w-full max-w-[440px] py-6">

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="text-yellow-600 text-lg">✦</span>
              <span className="text-yellow-600 text-base">🍽</span>
              <span className="text-yellow-600 text-lg">✦</span>
            </div>
            <h2 className="text-3xl font-bold mb-2"
              style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#5C061C' }}>
              Welcome Back!
            </h2>
            <p className="text-sm" style={{ color: '#897172' }}>
              Continue your personalized bistro experience.
            </p>
          </div>

          <div className="mb-4">
            <label className="block text-xs font-semibold uppercase mb-2"
              style={{ color: '#3F3335', letterSpacing: '0.1em' }}>
              Email Address
            </label>
            <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-white transition-all duration-200"
              style={{ borderColor: emailFocus ? '#5C061C' : '#DCC0C0', boxShadow: emailFocus ? '0 0 0 3px rgba(92,6,28,0.12)' : 'none' }}>
              <Mail className="w-4 h-4 flex-shrink-0" style={{ color: emailFocus ? '#5C061C' : '#897172' }} />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onFocus={() => setEmailFocus(true)}
                onBlur={() => setEmailFocus(false)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent outline-none text-sm"
                style={{ color: '#231919' }}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-xs font-semibold uppercase mb-2"
              style={{ color: '#3F3335', letterSpacing: '0.1em' }}>
              Password
            </label>
            <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-white transition-all duration-200"
              style={{ borderColor: passFocus ? '#5C061C' : '#DCC0C0', boxShadow: passFocus ? '0 0 0 3px rgba(92,6,28,0.12)' : 'none' }}>
              <Lock className="w-4 h-4 flex-shrink-0" style={{ color: passFocus ? '#5C061C' : '#897172' }} />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                onFocus={() => setPassFocus(true)}
                onBlur={() => setPassFocus(false)}
                placeholder="••••••••••"
                className="flex-1 bg-transparent outline-none text-sm tracking-widest"
                style={{ color: '#231919' }}
                autoComplete="current-password"
              />
              <button
                id="toggle-password-visibility"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-0.5 rounded transition-opacity hover:opacity-70"
                aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword
                  ? <EyeOff className="w-4 h-4" style={{ color: '#897172' }} />
                  : <Eye    className="w-4 h-4" style={{ color: '#897172' }} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div className="relative">
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                  className="sr-only"
                />
                <div className="w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-150"
                  style={{ borderColor: rememberMe ? '#5C061C' : '#DCC0C0', background: rememberMe ? '#5C061C' : 'white' }}>
                  {rememberMe && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 12 12">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm" style={{ color: '#564242' }}>Remember Me</span>
            </label>
            <Link href="/forgot-password"
              id="forgot-password-link"
              className="text-sm font-semibold transition-opacity hover:opacity-75"
              style={{ color: '#5C061C' }}>
              Forgot Password?
            </Link>
          </div>

          <button
            id="login-submit-btn"
            type="button"
            onClick={handleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-semibold text-white text-sm transition-all duration-200 active:scale-[0.98] hover:brightness-110 hover:shadow-lg mb-5 disabled:opacity-80"
            style={{ background: '#5C061C', boxShadow: '0 4px 20px rgba(92,6,28,0.35)' }}>
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Signing in...
              </>
            ) : (
              <>
                Continue Journey
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px" style={{ background: '#DCC0C0' }} />
            <span className="text-xs" style={{ color: '#897172' }}>or continue with</span>
            <div className="flex-1 h-px" style={{ background: '#DCC0C0' }} />
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              id="google-login-btn"
              type="button"
              className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border text-sm font-medium transition-all duration-150 hover:shadow-md active:scale-[0.98] bg-white"
              style={{ borderColor: '#DCC0C0', color: '#3F3335' }}>
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            <button
              id="apple-login-btn"
              type="button"
              className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border text-sm font-medium transition-all duration-150 hover:shadow-md active:scale-[0.98] bg-white"
              style={{ borderColor: '#DCC0C0', color: '#3F3335' }}>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Continue with Apple
            </button>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl border mb-5 hover:shadow-md transition-shadow duration-200 cursor-pointer"
            style={{ borderColor: '#DCC0C0', background: '#FFF0F0' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: '#5C061C' }}>
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm" style={{ color: '#564242' }}>Need help choosing tonight&apos;s dinner?</p>
              <p className="text-sm font-semibold flex items-center gap-1" style={{ color: '#5C061C' }}>
                Ask Krish AI
                <ChevronRight className="w-3.5 h-3.5" />
              </p>
            </div>
            <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: '#897172' }} />
          </div>

          <div className="p-4 rounded-xl border mb-6" style={{ borderColor: '#DCC0C0', background: '#FFF8F7' }}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-yellow-500 text-sm">✦</span>
              <p className="text-sm font-bold" style={{ color: '#5C061C', fontFamily: 'Playfair Display, Georgia, serif' }}>
                Your Member Benefits
              </p>
              <span className="text-yellow-500 text-sm">✦</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {benefits.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(92,6,28,0.1)' }}>
                    <Icon className="w-4 h-4" style={{ color: '#5C061C' }} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold leading-tight" style={{ color: '#3F3335' }}>{label}</p>
                    <p className="text-[10px] leading-tight" style={{ color: '#897172' }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-sm" style={{ color: '#564242' }}>
            Don&apos;t have an account?{' '}
            <Link href="/signup"
              id="signup-link"
              className="font-semibold underline-offset-2 hover:underline transition-all"
              style={{ color: '#5C061C' }}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
