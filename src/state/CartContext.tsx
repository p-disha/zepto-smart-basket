import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Cart, ReminderPrefs } from '../types';
import { PRODUCT_MAP, REMINDERS } from '../data/catalog';
import {
  addQuantity,
  getItemCount,
  getQuantity,
  getSubtotal,
  removeItem,
  setQuantity as setQuantityUtil,
} from '../utils/cartMath';

const CART_KEY = 'zepto-smart-basket:cart';
const PREFS_KEY = 'zepto-smart-basket:reminder-prefs';

const DEFAULT_PREFS: ReminderPrefs = { enabled: true, dismissedIds: [] };

function loadCart(): Cart {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch {
    return [];
  }
}

function loadPrefs(): ReminderPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PREFS, ...parsed };
  } catch {
    return DEFAULT_PREFS;
  }
}

interface CartContextValue {
  cart: Cart;
  itemCount: number;
  subtotal: number;
  getQty: (productId: string) => number;
  addToCart: (productId: string, delta?: number) => void;
  setQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;

  reminderPrefs: ReminderPrefs;
  visibleReminders: typeof REMINDERS;
  dismissReminder: (reminderId: string) => void;
  setRemindersEnabled: (enabled: boolean) => void;

  lastOrderTotal: number | null;
  placeOrder: () => void;
  clearLastOrder: () => void;
  resetDemo: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(() => loadCart());
  const [reminderPrefs, setReminderPrefs] = useState<ReminderPrefs>(() => loadPrefs());
  const [lastOrderTotal, setLastOrderTotal] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(PREFS_KEY, JSON.stringify(reminderPrefs));
  }, [reminderPrefs]);

  const itemCount = useMemo(() => getItemCount(cart), [cart]);
  const subtotal = useMemo(() => getSubtotal(cart, PRODUCT_MAP), [cart]);

  const visibleReminders = useMemo(() => {
    if (!reminderPrefs.enabled) return [];
    return REMINDERS.filter((reminder) => !reminderPrefs.dismissedIds.includes(reminder.id));
  }, [reminderPrefs]);

  const value: CartContextValue = {
    cart,
    itemCount,
    subtotal,
    getQty: (productId) => getQuantity(cart, productId),
    addToCart: (productId, delta = 1) => setCart((prev) => addQuantity(prev, productId, delta)),
    setQty: (productId, quantity) => setCart((prev) => setQuantityUtil(prev, productId, quantity)),
    removeFromCart: (productId) => setCart((prev) => removeItem(prev, productId)),

    reminderPrefs,
    visibleReminders,
    dismissReminder: (reminderId) =>
      setReminderPrefs((prev) => ({
        ...prev,
        dismissedIds: prev.dismissedIds.includes(reminderId)
          ? prev.dismissedIds
          : [...prev.dismissedIds, reminderId],
      })),
    setRemindersEnabled: (enabled) => setReminderPrefs((prev) => ({ ...prev, enabled })),

    lastOrderTotal,
    placeOrder: () => {
      setLastOrderTotal(subtotal);
      setCart([]);
    },
    clearLastOrder: () => setLastOrderTotal(null),
    resetDemo: () => {
      setCart([]);
      setReminderPrefs(DEFAULT_PREFS);
      setLastOrderTotal(null);
      localStorage.removeItem(CART_KEY);
      localStorage.removeItem(PREFS_KEY);
    },
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
