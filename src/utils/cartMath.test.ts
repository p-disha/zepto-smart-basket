import { describe, expect, it } from 'vitest';
import {
  addQuantity,
  getItemCount,
  getLineTotal,
  getQuantity,
  getSubtotal,
  removeItem,
  setQuantity,
} from './cartMath';
import type { Cart, Product } from '../types';

const catalog: Record<string, Product> = {
  milk: { id: 'milk', name: 'Toned Milk', price: 32, unit: '500 ml', category: 'Dairy', emoji: '🥛', accent: '#fff' },
  bread: { id: 'bread', name: 'Brown Bread', price: 45, unit: '400 g', category: 'Bakery', emoji: '🍞', accent: '#fff' },
};

describe('addQuantity', () => {
  it('adds a new line when the product is not in the cart', () => {
    const cart: Cart = [];
    const next = addQuantity(cart, 'milk', 1);
    expect(next).toEqual([{ productId: 'milk', quantity: 1 }]);
  });

  it('increments quantity instead of creating a duplicate line', () => {
    const cart: Cart = [{ productId: 'milk', quantity: 1 }];
    const next = addQuantity(cart, 'milk', 1);
    expect(next).toEqual([{ productId: 'milk', quantity: 2 }]);
    expect(next.filter((line) => line.productId === 'milk')).toHaveLength(1);
  });

  it('is a no-op when adding a non-positive delta to an absent product', () => {
    const cart: Cart = [];
    const next = addQuantity(cart, 'milk', 0);
    expect(next).toEqual([]);
  });
});

describe('setQuantity', () => {
  it('removes the line when quantity drops to zero or below', () => {
    const cart: Cart = [{ productId: 'milk', quantity: 2 }];
    expect(setQuantity(cart, 'milk', 0)).toEqual([]);
    expect(setQuantity(cart, 'milk', -1)).toEqual([]);
  });

  it('updates an existing line in place', () => {
    const cart: Cart = [{ productId: 'milk', quantity: 2 }, { productId: 'bread', quantity: 1 }];
    const next = setQuantity(cart, 'milk', 5);
    expect(next).toEqual([{ productId: 'milk', quantity: 5 }, { productId: 'bread', quantity: 1 }]);
  });
});

describe('removeItem', () => {
  it('removes only the targeted product', () => {
    const cart: Cart = [{ productId: 'milk', quantity: 2 }, { productId: 'bread', quantity: 1 }];
    expect(removeItem(cart, 'milk')).toEqual([{ productId: 'bread', quantity: 1 }]);
  });
});

describe('getQuantity', () => {
  it('returns 0 for a product not in the cart', () => {
    expect(getQuantity([], 'milk')).toBe(0);
  });
});

describe('getItemCount', () => {
  it('sums quantities across all lines', () => {
    const cart: Cart = [{ productId: 'milk', quantity: 2 }, { productId: 'bread', quantity: 3 }];
    expect(getItemCount(cart)).toBe(5);
  });
});

describe('getSubtotal / getLineTotal', () => {
  it('computes line totals and subtotal from the catalog price', () => {
    const cart: Cart = [{ productId: 'milk', quantity: 2 }, { productId: 'bread', quantity: 1 }];
    expect(getLineTotal(cart[0], catalog)).toBe(64);
    expect(getSubtotal(cart, catalog)).toBe(32 * 2 + 45);
  });

  it('ignores lines whose product is missing from the catalog', () => {
    const cart: Cart = [{ productId: 'unknown', quantity: 4 }];
    expect(getSubtotal(cart, catalog)).toBe(0);
  });
});
