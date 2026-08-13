'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';

const FavouritesContext = createContext(null);

const KB_FAVOURITES_KEY = 'kb_favourites';

/**
 * Favourites are stored per user email.
 * Shape in localStorage:
 * {
 *   "ashmita@gmail.com": [ { id, name, price, category, image, rating, isVeg, description }, ... ],
 *   ...
 * }
 */
export function FavouritesProvider({ children }) {
  const { user } = useAuth();
  const [favouriteItems, setFavouriteItems] = useState([]);

  // Load favourites for the current user whenever the logged-in user changes
  useEffect(() => {
    if (!user?.email) {
      setFavouriteItems([]);
      return;
    }
    try {
      const all = JSON.parse(localStorage.getItem(KB_FAVOURITES_KEY) || '{}');
      setFavouriteItems(all[user.email] || []);
    } catch {
      setFavouriteItems([]);
    }
  }, [user?.email]);

  /** Persist updated list to localStorage under the current user's key */
  const persist = useCallback((updatedItems, email) => {
    try {
      const all = JSON.parse(localStorage.getItem(KB_FAVOURITES_KEY) || '{}');
      all[email] = updatedItems;
      localStorage.setItem(KB_FAVOURITES_KEY, JSON.stringify(all));
    } catch { /* ignore */ }
  }, []);

  /** Toggle a dish in/out of favourites */
  const toggleFavourite = useCallback((item) => {
    if (!user?.email) return; // must be logged in
    setFavouriteItems((prev) => {
      const exists = prev.some((f) => f.id === item.id);
      const updated = exists
        ? prev.filter((f) => f.id !== item.id)
        : [
            ...prev,
            {
              id: item.id,
              name: item.name,
              price: item.price,
              category: item.category,
              image: item.image,
              rating: item.rating,
              isVeg: item.isVeg,
              description: item.description,
            },
          ];
      persist(updated, user.email);
      return updated;
    });
  }, [user?.email, persist]);

  /** Check if a specific dish is favourited */
  const isFavourited = useCallback((itemId) => {
    return favouriteItems.some((f) => f.id === itemId);
  }, [favouriteItems]);

  const value = useMemo(() => ({
    favouriteItems,
    toggleFavourite,
    isFavourited,
  }), [favouriteItems, toggleFavourite, isFavourited]);

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used within a FavouritesProvider');
  return ctx;
}
