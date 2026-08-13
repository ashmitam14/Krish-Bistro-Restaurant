'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const KB_USER_KEY = 'kb_user';

/**
 * Derives a display name from an email address.
 * e.g. "ashmita@gmail.com" → "Ashmita"
 */
function deriveNameFromEmail(email) {
  if (!email) return '';
  const prefix = email.split('@')[0];
  // Replace dots/underscores/hyphens with spaces, then title-case each word
  return prefix
    .replace(/[._-]/g, ' ')
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { name, email, phone }
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(KB_USER_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // ignore parse errors
    }
    setHydrated(true);
  }, []);

  /**
   * Call this when the user successfully logs in.
   * @param {string} email
   * @param {string} [nameOverride] - optional explicit name (e.g. from Google OAuth)
   */
  const login = useCallback((email, nameOverride) => {
    const name = nameOverride || deriveNameFromEmail(email);
    const userData = { name, email, phone: '' };
    setUser(userData);
    try {
      localStorage.setItem(KB_USER_KEY, JSON.stringify(userData));
    } catch {
      // ignore storage errors
    }
  }, []);

  /**
   * Update specific user fields (e.g. phone number).
   */
  const updateUser = useCallback((fields) => {
    setUser((prev) => {
      const updated = { ...prev, ...fields };
      try {
        localStorage.setItem(KB_USER_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(KB_USER_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = { user, hydrated, login, logout, updateUser };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
