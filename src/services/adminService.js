/**
 * adminService.js
 * Service layer for all admin data operations.
 * Abstracts localStorage access — replace function bodies with Supabase calls later.
 */

import {
  KB_RESERVATIONS_KEY,
  KB_ORDERS_KEY,
  KB_NOTIFICATIONS_KEY,
  KB_MENU_KEY,
  KB_REVIEWS_KEY,
  KB_ADMIN_SESSION,
  BROADCAST_CHANNEL,
} from '../store/adminStore.jsx';

function readLS(key, fallback = []) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function writeLS(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const ADMIN_CREDENTIALS = { email: 'admin@krishbistro.com', password: 'admin123' };

export function adminLogin(email, password) {
  if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
    const session = { email, loggedInAt: new Date().toISOString() };
    writeLS(KB_ADMIN_SESSION, session);
    return { success: true, session };
  }
  return { success: false, error: 'Invalid credentials' };
}

export function adminLogout() {
  try { localStorage.removeItem(KB_ADMIN_SESSION); } catch { /* ignore */ }
}

export function getAdminSession() {
  return readLS(KB_ADMIN_SESSION, null);
}

// ─── Reservations ─────────────────────────────────────────────────────────────

export function getReservations() { return readLS(KB_RESERVATIONS_KEY, []); }

export function updateReservationStatus(id, status) {
  const all = getReservations().map(r => r.id === id ? { ...r, status } : r);
  writeLS(KB_RESERVATIONS_KEY, all);
  return all.find(r => r.id === id);
}

// ─── Orders ───────────────────────────────────────────────────────────────────

export function getOrders() { return readLS(KB_ORDERS_KEY, []); }

export function updateOrderStatus(id, status) {
  const all = getOrders().map(o => o.id === id ? { ...o, status } : o);
  writeLS(KB_ORDERS_KEY, all);
  return all.find(o => o.id === id);
}

// ─── Notifications ────────────────────────────────────────────────────────────

export function getNotifications() { return readLS(KB_NOTIFICATIONS_KEY, []); }

export function createNotification(notif) {
  const all = [notif, ...getNotifications()];
  writeLS(KB_NOTIFICATIONS_KEY, all);
  return notif;
}

export function markNotificationRead(id) {
  const all = getNotifications().map(n => n.id === id ? { ...n, read: true } : n);
  writeLS(KB_NOTIFICATIONS_KEY, all);
}

// ─── Menu ─────────────────────────────────────────────────────────────────────

export function getMenuItems() { return readLS(KB_MENU_KEY, []); }

export function createMenuItem(item) {
  const newItem = { ...item, id: `custom-${Date.now()}`, available: true, rating: 0 };
  const all = [newItem, ...getMenuItems()];
  writeLS(KB_MENU_KEY, all);
  return newItem;
}

export function updateMenuItem(id, fields) {
  const all = getMenuItems().map(m => m.id === id ? { ...m, ...fields } : m);
  writeLS(KB_MENU_KEY, all);
  return all.find(m => m.id === id);
}

export function deleteMenuItem(id) {
  const all = getMenuItems().filter(m => m.id !== id);
  writeLS(KB_MENU_KEY, all);
}

// ─── Reviews ──────────────────────────────────────────────────────────────────

export function getReviews() { return readLS(KB_REVIEWS_KEY, []); }

export function updateReviewStatus(id, status) {
  const all = getReviews().map(r => r.id === id ? { ...r, status } : r);
  writeLS(KB_REVIEWS_KEY, all);
  return all.find(r => r.id === id);
}
