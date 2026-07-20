import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import Button from './Button';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1200);
  };

  return (
    <section className="py-16 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-rose-light/40 border border-burgundy/10 rounded-3xl p-8 sm:p-12 shadow-sm text-center relative overflow-hidden">
          
          {/* Subtle patterns */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-burgundy/5 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-burgundy/5 rounded-full blur-2xl"></div>

          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-burgundy/10 rounded-full flex items-center justify-center text-burgundy">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-burgundy">You're Subscribed!</h3>
              <p className="text-[#3F3335]/80 max-w-md">
                Thank you for joining our newsletter. Prepare to receive the latest updates, special menus, and exclusive invitations from Chef Krish.
              </p>
              <Button
                variant="outline"
                className="mt-2"
                onClick={() => setStatus('idle')}
              >
                Sign Up Another Email
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold tracking-widest text-burgundy uppercase block">
                  Newsletter
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-burgundy">
                  Join the Inner Circle
                </h2>
                <p className="text-[#3F3335]/80 max-w-md mx-auto text-sm sm:text-base">
                  Subscribe to receive notifications about seasonal menus, chef collaborations, and exclusive table releases.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3 rounded-full border border-burgundy/20 bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy text-sm transition-all"
                  required
                />
                <Button
                  type="submit"
                  disabled={status === 'loading'}
                  className="sm:w-auto w-full group py-3"
                >
                  <span>{status === 'loading' ? 'Joining...' : 'Subscribe'}</span>
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
