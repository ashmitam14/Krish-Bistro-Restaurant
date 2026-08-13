"use client";

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Minus, Plus, ShoppingCart, X } from 'lucide-react';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const KB_ORDERS_KEY = 'kb_orders';

function generateOrderId() {
  return 'ORD-' + Math.floor(1000 + Math.random() * 9000);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isCartOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen]);

  const addToCart = (dish) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === dish.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentItems, { ...dish, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (dishId) => {
    setItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === dishId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const cartTotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const cartDrawer = mounted
    ? createPortal(
        <div
          className={`fixed inset-0 z-[60] transition ${isCartOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
          aria-hidden={!isCartOpen}
        >
          <div
            className={`absolute inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0'}`}
            onClick={() => setIsCartOpen(false)}
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Cart items"
            className={`absolute right-0 top-0 h-full w-full max-w-md border-l border-burgundy/10 bg-[#FDF8F7] shadow-[0_30px_80px_rgba(62,19,17,0.28)] transition-transform duration-300 ease-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
          >
            <div className="flex items-center justify-between border-b border-burgundy/10 px-5 py-4">
              <div>
                <p className="font-label-caps text-xs uppercase tracking-[0.26em] text-burgundy/70">Your Cart</p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-burgundy">Selected Dishes</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-burgundy shadow-sm transition hover:bg-burgundy hover:text-white"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex h-[calc(100%-80px)] flex-col">
              <div className="flex-1 overflow-y-auto px-5 py-5">
                {items.length > 0 ? (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 rounded-2xl border border-burgundy/10 bg-white p-4 shadow-sm">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-rose-light/30 text-burgundy">
                          <ShoppingCart className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="truncate font-serif text-lg font-bold text-burgundy">{item.name}</h3>
                              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#3F3335]/55">{item.category}</p>
                            </div>
                            <span className="font-serif text-base font-semibold text-[#3F3335]">
                              ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 rounded-full bg-[#F4E7E3] px-3 py-1 text-xs font-medium text-burgundy">
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-burgundy shadow-sm"
                                aria-label={`Decrease quantity for ${item.name}`}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span>{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => addToCart(item)}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-burgundy shadow-sm"
                                aria-label={`Increase quantity for ${item.name}`}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-sm font-medium text-[#3F3335]/70">₹{item.price.toLocaleString('en-IN')} each</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-light/30 text-burgundy">
                      <ShoppingCart className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-bold text-burgundy">Your cart is empty</h3>
                    <p className="mt-2 text-sm leading-6 text-[#3F3335]/70">
                      Tap the cart button on any dish to start building your order.
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-burgundy/10 bg-white px-5 py-4">
                <div className="flex items-center justify-between text-sm text-[#3F3335]/75">
                  <span>Items</span>
                  <span className="font-medium text-[#3F3335]">{totalItems}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-base">
                  <span className="font-serif font-bold text-burgundy">Total</span>
                  <span className="font-serif text-xl font-bold text-[#3F3335]">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={clearCart}
                    disabled={items.length === 0}
                    className="flex-1 rounded-2xl border border-burgundy/15 bg-white px-4 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-light/30 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Clear Cart
                  </button>
                  <button
                    type="button"
                    className="flex-1 rounded-2xl bg-burgundy px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(92,6,28,0.18)] transition hover:bg-burgundy-dark"
                    onClick={() => {
                      if (items.length === 0) return;
                      // Save order to localStorage
                      try {
                        const order = {
                          id: generateOrderId(),
                          userEmail: user?.email || 'guest',
                          items: items.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
                          total: cartTotal,
                          status: 'Confirmed',
                          date: new Date().toISOString(),
                        };
                        const existing = JSON.parse(localStorage.getItem(KB_ORDERS_KEY) || '[]');
                        localStorage.setItem(KB_ORDERS_KEY, JSON.stringify([order, ...existing]));
                        // Notify admin tab in real time
                        try { new BroadcastChannel('kb_admin').postMessage({ type: 'NEW_ORDER', payload: order }); } catch { /* ignore */ }
                      } catch { /* ignore */ }
                      clearCart();
                      setIsCartOpen(false);
                    }}
                  >
                    Proceed
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>,
        document.body
      )
    : null;

  const value = useMemo(
    () => ({
      items,
      totalItems,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      clearCart,
    }),
    [items, totalItems, isCartOpen]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {cartDrawer}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}