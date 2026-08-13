'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChefHat, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { adminLogin } from '../../../../services/adminService.js';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600)); // simulate network
    const result = adminLogin(email, password);
    if (result.success) {
      router.push('/admin/dashboard');
    } else {
      setError('Invalid email or password. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'var(--font-outfit, sans-serif)' }}>
      {/* Left panel — branding */}
      <div style={{
        display: 'none', flex: 1, position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg, #4A0404 0%, #7A1020 50%, #2D0A0A 100%)',
      }} className="admin-login-left">
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -80, left: -80, width: 400, height: 400, borderRadius: '50%', background: 'rgba(212,175,55,0.08)' }} />
        <div style={{ position: 'absolute', bottom: -60, right: -60, width: 320, height: 320, borderRadius: '50%', background: 'rgba(212,175,55,0.06)' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center', padding: 48, zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <ChefHat style={{ width: 36, height: 36, color: '#D4AF37' }} />
            <span style={{ fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 28, fontWeight: 700, color: '#fff' }}>Krish Bistro</span>
          </div>
          <div style={{ width: 48, height: 2, background: 'rgba(212,175,55,0.5)', margin: '0 auto 32px', borderRadius: 1 }} />
          <h2 style={{ fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 32, fontWeight: 400, color: '#fff', lineHeight: 1.35, margin: '0 0 20px' }}>
            Manage every guest<br />experience with<br /><em>confidence.</em>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            The complete restaurant management system for Krish Bistro. Monitor reservations, orders, and guest satisfaction — all from one elegant dashboard.
          </p>
          <div style={{ marginTop: 48, display: 'flex', gap: 32, justifyContent: 'center' }}>
            {[['28', 'Tables Today'], ['46', 'Orders Today'], ['4.9', 'Avg Rating']].map(([v, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <p style={{ margin: 0, fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 28, fontWeight: 700, color: '#D4AF37' }}>{v}</p>
                <p style={{ margin: '4px 0 0', fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', background: '#FDFBF7' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          {/* Mobile logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }} className="admin-login-mobile-logo">
            <ChefHat style={{ width: 26, height: 26, color: '#4A0404' }} />
            <span style={{ fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 20, fontWeight: 700, color: '#4A0404' }}>Krish Bistro Admin</span>
          </div>

          <div style={{ marginBottom: 36 }}>
            <h1 style={{ margin: '0 0 8px', fontFamily: 'var(--font-playfair-display, Georgia, serif)', fontSize: 30, fontWeight: 700, color: '#2D1810' }}>Welcome Back</h1>
            <p style={{ margin: 0, color: 'rgba(74,4,4,0.5)', fontSize: 14 }}>Sign in to your admin account to continue.</p>
          </div>

          {error && (
            <div style={{ background: 'rgba(231,76,60,0.08)', border: '1px solid rgba(231,76,60,0.2)', borderRadius: 12, padding: '12px 16px', marginBottom: 20 }}>
              <p style={{ margin: 0, color: '#c0392b', fontSize: 13 }}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#2D1810', marginBottom: 6 }}>Admin Email</label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(74,4,4,0.4)' }} />
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  placeholder="admin@krishbistro.com"
                  style={{ width: '100%', padding: '12px 14px 12px 42px', borderRadius: 12, border: '1.5px solid rgba(74,4,4,0.15)', background: '#fff', fontSize: 14, color: '#2D1810', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }}
                  onFocus={e => e.target.style.borderColor = '#4A0404'}
                  onBlur={e => e.target.style.borderColor = 'rgba(74,4,4,0.15)'}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#2D1810', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(74,4,4,0.4)' }} />
                <input
                  type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                  placeholder="Enter your password"
                  style={{ width: '100%', padding: '12px 44px 12px 42px', borderRadius: 12, border: '1.5px solid rgba(74,4,4,0.15)', background: '#fff', fontSize: 14, color: '#2D1810', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' }}
                  onFocus={e => e.target.style.borderColor = '#4A0404'}
                  onBlur={e => e.target.style.borderColor = 'rgba(74,4,4,0.15)'}
                />
                <button type="button" onClick={() => setShowPassword(p => !p)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(74,4,4,0.4)', padding: 4 }}>
                  {showPassword ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: '#2D1810' }}>
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ accentColor: '#4A0404', width: 15, height: 15 }} />
                Remember me
              </label>
              <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4A0404', fontSize: 13, fontWeight: 600 }}>
                Forgot Password?
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit" disabled={loading}
              style={{
                width: '100%', padding: '14px', borderRadius: 12, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                background: loading ? 'rgba(74,4,4,0.5)' : '#4A0404', color: '#fff', fontSize: 15, fontWeight: 700,
                transition: 'all 0.2s', marginTop: 4,
              }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#6B0606'; }}
              onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#4A0404'; }}
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <div style={{ marginTop: 28, padding: 16, background: 'rgba(74,4,4,0.04)', borderRadius: 12, border: '1px solid rgba(74,4,4,0.08)' }}>
            <p style={{ margin: 0, fontSize: 12, color: 'rgba(74,4,4,0.55)', textAlign: 'center' }}>
              <strong>Demo credentials:</strong> admin@krishbistro.com / admin123
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .admin-login-left { display: flex !important; }
          .admin-login-mobile-logo { display: none !important; }
        }
      `}</style>
    </div>
  );
}

