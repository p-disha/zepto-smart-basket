import type { Cart, CartLine, Product } from '../types';

export function getQuantity(cart: Cart, productId: string): number {
  return cart.find((line) => line.productId === productId)?.quantity ?? 0;
}

export function addQuantity(cart: Cart, productId: string, delta = 1): Cart {
  const existing = cart.find((line) => line.productId === productId);
  if (!existing) {
    if (delta <= 0) return cart;
    return [...cart, { productId, quantity: delta }];
  }
  const nextQuantity = existing.quantity + delta;
  return setQuantity(cart, productId, nextQuantity);
}

export function setQuantity(cart: Cart, productId: string, quantity: number): Cart {
  if (quantity <= 0) {
    return cart.filter((line) => line.productId !== productId);
  }
  const existing = cart.find((line) => line.productId === productId);
  if (!existing) {
    return [...cart, { productId, quantity }];
  }
  return cart.map((line) =>
    line.productId === productId ? { ...line, quantity } : line,
  );
}

export function removeItem(cart: Cart, productId: string): Cart {
  return cart.filter((line) => line.productId !== productId);
}

export function getItemCount(cart: Cart): number {
  return cart.reduce((sum, line) => sum + line.quantity, 0);
}

export function getSubtotal(cart: Cart, catalog: Record<string, Product>): number {
  return cart.reduce((sum, line) => {
    const product = catalog[line.productId];
    if (!product) return sum;
    return sum + product.price * line.quantity;
  }, 0);
}

export function getLineTotal(line: CartLine, catalog: Record<string, Product>): number {
  const product = catalog[line.productId];
  if (!product) return 0;
  return product.price * line.quantity;
}
