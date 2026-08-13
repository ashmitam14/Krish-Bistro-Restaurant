'use client';

/**
 * adminStore.jsx
 * Shared store for the admin dashboard.
 * Uses React Context + localStorage + BroadcastChannel for cross-tab sync.
 * Structured for easy Supabase migration: swap localStorage calls with Supabase queries.
 */

import {
  createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState,
} from 'react';
import { menuItems as initialMenuData } from '../data/menu.js';

// ─── localStorage keys ────────────────────────────────────────────────────────
export const KB_RESERVATIONS_KEY  = 'kb_reservations';
export const KB_ORDERS_KEY        = 'kb_orders';
export const KB_NOTIFICATIONS_KEY = 'kb_admin_notifications';
export const KB_MENU_KEY          = 'kb_admin_menu';
export const KB_REVIEWS_KEY       = 'kb_admin_reviews';
export const KB_ADMIN_SESSION     = 'kb_admin_session';
export const BROADCAST_CHANNEL    = 'kb_admin';

// ─── Mock seed data ───────────────────────────────────────────────────────────
const MOCK_CUSTOMERS = [
  { email: 'ashmita@gmail.com',   name: 'Ashmita',   phone: '+91 98765 43210', totalOrders: 5,  totalSpent: 2340,  bitePoints: 240,  lastVisit: '2026-08-08', status: 'Active' },
  { email: 'ravi@gmail.com',      name: 'Ravi Kumar', phone: '+91 87654 32109', totalOrders: 3,  totalSpent: 1420,  bitePoints: 140,  lastVisit: '2026-08-07', status: 'Active' },
  { email: 'priya@gmail.com',     name: 'Priya Shah', phone: '+91 76543 21098', totalOrders: 8,  totalSpent: 3860,  bitePoints: 380,  lastVisit: '2026-08-09', status: 'Active' },
  { email: 'arjun@gmail.com',     name: 'Arjun Mehta',phone: '+91 65432 10987', totalOrders: 2,  totalSpent: 960,   bitePoints: 96,   lastVisit: '2026-08-05', status: 'Active' },
  { email: 'neha@gmail.com',      name: 'Neha Gupta', phone: '+91 54321 09876', totalOrders: 12, totalSpent: 5780,  bitePoints: 578,  lastVisit: '2026-08-09', status: 'VIP'    },
];

const MOCK_REVIEWS = [
  { id: 'rev-1', customerName: 'Ashmita',    rating: 5, comment: 'Absolutely divine experience! The truffle risotto was phenomenal and the ambiance was perfect for our anniversary.', date: '2026-08-08', status: 'Approved' },
  { id: 'rev-2', customerName: 'Ravi Kumar', rating: 4, comment: 'Great food and service. The biryani was excellent. Will definitely visit again.', date: '2026-08-07', status: 'Approved' },
  { id: 'rev-3', customerName: 'Priya Shah', rating: 5, comment: 'Best fine dining experience in the city. Chef specials are a must-try!', date: '2026-08-09', status: 'Pending' },
  { id: 'rev-4', customerName: 'Arjun Mehta',rating: 3, comment: 'Good food but the wait time was a bit long. Service could be improved.', date: '2026-08-05', status: 'Pending' },
  { id: 'rev-5', customerName: 'Neha Gupta', rating: 5, comment: 'Impeccable! Every dish was a work of art. The molten lava cake is to die for.', date: '2026-08-09', status: 'Approved' },
];

const SEED_RESERVATIONS = [
  { id: 'KB-2026-00001', userEmail: 'ashmita@gmail.com',    fullName: 'Ashmita',    phone: '+91 98765 43210', email: 'ashmita@gmail.com',    date: '2026-08-15', time: '7:30 PM', guests: 4, tables: 1, experience: 'Family & Friends', occasion: 'Birthday',       specialRequests: 'Window seat',              status: 'Pending',   createdAt: '2026-08-08T14:22:00Z' },
  { id: 'KB-2026-00002', userEmail: 'priya@gmail.com',      fullName: 'Priya Shah', phone: '+91 76543 21098', email: 'priya@gmail.com',      date: '2026-08-10', time: '8:00 PM', guests: 2, tables: 1, experience: 'Couples',          occasion: 'Anniversary',    specialRequests: 'Candlelight setup please', status: 'Confirmed', createdAt: '2026-08-09T09:10:00Z' },
  { id: 'KB-2026-00003', userEmail: 'ravi@gmail.com',       fullName: 'Ravi Kumar', phone: '+91 87654 32109', email: 'ravi@gmail.com',       date: '2026-08-09', time: '1:00 PM', guests: 1, tables: 1, experience: 'Solo Workspace',   occasion: 'Casual Dining',  specialRequests: '',                         status: 'Confirmed', createdAt: '2026-08-09T08:00:00Z' },
  { id: 'KB-2026-00004', userEmail: 'neha@gmail.com',       fullName: 'Neha Gupta', phone: '+91 54321 09876', email: 'neha@gmail.com',       date: '2026-08-09', time: '7:00 PM', guests: 6, tables: 2, experience: 'Family & Friends', occasion: 'Celebration',    specialRequests: 'Allergy: nuts',            status: 'Pending',   createdAt: '2026-08-09T11:30:00Z' },
  { id: 'KB-2026-00005', userEmail: 'arjun@gmail.com',      fullName: 'Arjun Mehta',phone: '+91 65432 10987', email: 'arjun@gmail.com',      date: '2026-08-07', time: '8:30 PM', guests: 2, tables: 1, experience: 'Couples',          occasion: 'Birthday',       specialRequests: '',                         status: 'Completed', createdAt: '2026-08-07T16:00:00Z' },
];

const SEED_ORDERS = [
  { id: 'ORD-1001', userEmail: 'ashmita@gmail.com',  items: [{ name: 'Truffle Mushroom Risotto', quantity: 2, price: 490 }, { name: 'Hibiscus Rose Mocktail', quantity: 2, price: 300 }], total: 1580, status: 'Completed', date: '2026-08-08T13:30:00Z' },
  { id: 'ORD-1002', userEmail: 'priya@gmail.com',    items: [{ name: 'Black Angus Ribeye', quantity: 1, price: 499 }, { name: 'Classic Tiramisu', quantity: 1, price: 330 }],              total: 829,  status: 'Preparing', date: '2026-08-09T12:10:00Z' },
  { id: 'ORD-1003', userEmail: 'neha@gmail.com',     items: [{ name: 'Awadhi Mutton Biryani', quantity: 2, price: 460 }, { name: 'Molten Lava Cake', quantity: 2, price: 350 }],           total: 1620, status: 'New',       date: '2026-08-09T13:45:00Z' },
  { id: 'ORD-1004', userEmail: 'ravi@gmail.com',     items: [{ name: 'Spicy Seafood Linguine', quantity: 1, price: 490 }, { name: 'Espresso Martini (Non-Alc)', quantity: 1, price: 320 }], total: 810,  status: 'Ready',     date: '2026-08-09T11:20:00Z' },
  { id: 'ORD-1005', userEmail: 'arjun@gmail.com',    items: [{ name: 'Saffron Butter Chicken', quantity: 1, price: 480 }, { name: 'Jeera Rice & Dal Makhani', quantity: 1, price: 310 }],  total: 790,  status: 'Confirmed', date: '2026-08-09T14:00:00Z' },
];

const SEED_NOTIFICATIONS = [
  { id: 'notif-1', type: 'reservation', title: 'New Reservation', message: 'Priya Shah booked a table for 2.', time: '2026-08-09T09:10:00Z', read: false, link: '/admin/reservations' },
  { id: 'notif-2', type: 'order',       title: 'New Order',       message: 'Order #ORD-1003 has been placed.',  time: '2026-08-09T13:45:00Z', read: false, link: '/admin/orders' },
  { id: 'notif-3', type: 'review',      title: 'New Review',      message: 'Priya Shah submitted a 5-star review.', time: '2026-08-09T10:00:00Z', read: true,  link: '/admin/reviews' },
  { id: 'notif-4', type: 'customer',    title: 'New Customer',    message: 'Neha Gupta joined Krish Bistro.',    time: '2026-08-09T08:00:00Z', read: true,  link: '/admin/customers' },
  { id: 'notif-5', type: 'order',       title: 'New Order',       message: 'Order #ORD-1002 has been placed.',  time: '2026-08-09T12:10:00Z', read: true,  link: '/admin/orders' },
];

// ─── Context ──────────────────────────────────────────────────────────────────
const AdminStoreContext = createContext(null);

function readLS(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function writeLS(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
}

export function AdminStoreProvider({ children }) {
  const [reservations, setReservationsRaw] = useState([]);
  const [orders, setOrdersRaw]             = useState([]);
  const [notifications, setNotifications]  = useState([]);
  const [menuItemsStore, setMenuItems]      = useState([]);
  const [reviews, setReviews]              = useState([]);
  const [customers]                        = useState(MOCK_CUSTOMERS);
  const [hydrated, setHydrated]            = useState(false);

  // ── Hydrate on mount ──────────────────────────────────────────────────────
  useEffect(() => {
    // Seed reservations if none exist yet
    const storedRes = readLS(KB_RESERVATIONS_KEY, null);
    if (!storedRes || storedRes.length === 0) {
      writeLS(KB_RESERVATIONS_KEY, SEED_RESERVATIONS);
      setReservationsRaw(SEED_RESERVATIONS);
    } else {
      setReservationsRaw(storedRes);
    }

    // Seed orders if none exist
    const storedOrders = readLS(KB_ORDERS_KEY, null);
    if (!storedOrders || storedOrders.length === 0) {
      writeLS(KB_ORDERS_KEY, SEED_ORDERS);
      setOrdersRaw(SEED_ORDERS);
    } else {
      setOrdersRaw(storedOrders);
    }

    // Notifications
    const storedNotifs = readLS(KB_NOTIFICATIONS_KEY, null);
    if (!storedNotifs || storedNotifs.length === 0) {
      writeLS(KB_NOTIFICATIONS_KEY, SEED_NOTIFICATIONS);
      setNotifications(SEED_NOTIFICATIONS);
    } else {
      setNotifications(storedNotifs);
    }

    // Menu
    const storedMenu = readLS(KB_MENU_KEY, null);
    if (!storedMenu || storedMenu.length === 0) {
      const adminMenu = initialMenuData.map(m => ({ ...m, available: true }));
      writeLS(KB_MENU_KEY, adminMenu);
      setMenuItems(adminMenu);
    } else {
      setMenuItems(storedMenu);
    }

    // Reviews
    const storedReviews = readLS(KB_REVIEWS_KEY, null);
    if (!storedReviews || storedReviews.length === 0) {
      writeLS(KB_REVIEWS_KEY, MOCK_REVIEWS);
      setReviews(MOCK_REVIEWS);
    } else {
      setReviews(storedReviews);
    }

    setHydrated(true);
  }, []);

  // ── BroadcastChannel listener (cross-tab sync) ────────────────────────────
  useEffect(() => {
    let bc;
    try { bc = new BroadcastChannel(BROADCAST_CHANNEL); } catch { return; }

    bc.onmessage = (event) => {
      const { type, payload } = event.data || {};
      if (type === 'NEW_RESERVATION') {
        setReservationsRaw(prev => {
          const exists = prev.some(r => r.id === payload.id);
          if (exists) return prev;
          const updated = [payload, ...prev];
          writeLS(KB_RESERVATIONS_KEY, updated);
          return updated;
        });
        const notif = {
          id: `notif-${Date.now()}`, type: 'reservation',
          title: 'New Reservation',
          message: `${payload.fullName} booked a table for ${payload.guests}.`,
          time: new Date().toISOString(), read: false, link: '/admin/reservations',
        };
        setNotifications(prev => {
          const updated = [notif, ...prev];
          writeLS(KB_NOTIFICATIONS_KEY, updated);
          return updated;
        });
      }
      if (type === 'NEW_ORDER') {
        setOrdersRaw(prev => {
          const exists = prev.some(o => o.id === payload.id);
          if (exists) return prev;
          const updated = [payload, ...prev];
          writeLS(KB_ORDERS_KEY, updated);
          return updated;
        });
        const notif = {
          id: `notif-${Date.now()}`, type: 'order',
          title: 'New Order',
          message: `Order #${payload.id} has been placed.`,
          time: new Date().toISOString(), read: false, link: '/admin/orders',
        };
        setNotifications(prev => {
          const updated = [notif, ...prev];
          writeLS(KB_NOTIFICATIONS_KEY, updated);
          return updated;
        });
      }
    };

    // Storage event fallback
    const onStorage = (e) => {
      if (e.key === KB_RESERVATIONS_KEY) setReservationsRaw(readLS(KB_RESERVATIONS_KEY, []));
      if (e.key === KB_ORDERS_KEY)       setOrdersRaw(readLS(KB_ORDERS_KEY, []));
    };
    window.addEventListener('storage', onStorage);

    return () => { bc.close(); window.removeEventListener('storage', onStorage); };
  }, []);

  // ── Reservation actions ───────────────────────────────────────────────────
  const updateReservationStatus = useCallback((id, status) => {
    setReservationsRaw(prev => {
      const updated = prev.map(r => r.id === id ? { ...r, status } : r);
      writeLS(KB_RESERVATIONS_KEY, updated);
      return updated;
    });
  }, []);

  // ── Order actions ─────────────────────────────────────────────────────────
  const updateOrderStatus = useCallback((id, status) => {
    setOrdersRaw(prev => {
      const updated = prev.map(o => o.id === id ? { ...o, status } : o);
      writeLS(KB_ORDERS_KEY, updated);
      return updated;
    });
  }, []);

  // ── Notification actions ──────────────────────────────────────────────────
  const markNotificationRead = useCallback((id) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, read: true } : n);
      writeLS(KB_NOTIFICATIONS_KEY, updated);
      return updated;
    });
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications(prev => {
      const updated = prev.map(n => ({ ...n, read: true }));
      writeLS(KB_NOTIFICATIONS_KEY, updated);
      return updated;
    });
  }, []);

  // ── Menu actions ──────────────────────────────────────────────────────────
  const toggleMenuAvailability = useCallback((id) => {
    setMenuItems(prev => {
      const updated = prev.map(m => m.id === id ? { ...m, available: !m.available } : m);
      writeLS(KB_MENU_KEY, updated);
      return updated;
    });
  }, []);

  const addMenuItem = useCallback((item) => {
    const newItem = { ...item, id: `custom-${Date.now()}`, available: true, rating: 0 };
    setMenuItems(prev => {
      const updated = [newItem, ...prev];
      writeLS(KB_MENU_KEY, updated);
      return updated;
    });
    return newItem;
  }, []);

  const updateMenuItem = useCallback((id, fields) => {
    setMenuItems(prev => {
      const updated = prev.map(m => m.id === id ? { ...m, ...fields } : m);
      writeLS(KB_MENU_KEY, updated);
      return updated;
    });
  }, []);

  const deleteMenuItem = useCallback((id) => {
    setMenuItems(prev => {
      const updated = prev.filter(m => m.id !== id);
      writeLS(KB_MENU_KEY, updated);
      return updated;
    });
  }, []);

  // ── Review actions ────────────────────────────────────────────────────────
  const updateReviewStatus = useCallback((id, status) => {
    setReviews(prev => {
      const updated = prev.map(r => r.id === id ? { ...r, status } : r);
      writeLS(KB_REVIEWS_KEY, updated);
      return updated;
    });
  }, []);

  // ── Derived stats ─────────────────────────────────────────────────────────
  const unreadCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayReservations = useMemo(() => reservations.filter(r => r.date === todayStr), [reservations, todayStr]);
  const todayOrders       = useMemo(() => orders.filter(o => o.date?.slice(0, 10) === todayStr), [orders, todayStr]);
  const todayRevenue      = useMemo(() => todayOrders.reduce((s, o) => s + (o.total || 0), 0), [todayOrders]);

  const value = useMemo(() => ({
    hydrated,
    reservations, orders, notifications, menuItemsStore, reviews, customers,
    unreadCount, todayReservations, todayOrders, todayRevenue,
    updateReservationStatus,
    updateOrderStatus,
    markNotificationRead, markAllRead,
    toggleMenuAvailability, addMenuItem, updateMenuItem, deleteMenuItem,
    updateReviewStatus,
  }), [
    hydrated, reservations, orders, notifications, menuItemsStore, reviews, customers,
    unreadCount, todayReservations, todayOrders, todayRevenue,
    updateReservationStatus, updateOrderStatus,
    markNotificationRead, markAllRead,
    toggleMenuAvailability, addMenuItem, updateMenuItem, deleteMenuItem,
    updateReviewStatus,
  ]);

  return <AdminStoreContext.Provider value={value}>{children}</AdminStoreContext.Provider>;
}

export function useAdminStore() {
  const ctx = useContext(AdminStoreContext);
  if (!ctx) throw new Error('useAdminStore must be used within AdminStoreProvider');
  return ctx;
}
