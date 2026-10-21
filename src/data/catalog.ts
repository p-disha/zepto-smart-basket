import type { Category, Product, Recommendation, Reminder } from '../types';

export const CATEGORIES: Category[] = [
  'Dairy',
  'Bakery',
  'Fruits & Vegetables',
  'Staples',
  'Snacks',
  'Household',
];

export const PRODUCTS: Product[] = [
  { id: 'milk-500', name: 'Toned Milk', price: 32, unit: '500 ml', category: 'Dairy', emoji: '🥛', accent: '#eef2ff' },
  { id: 'bread-400', name: 'Brown Bread', price: 45, unit: '400 g', category: 'Bakery', emoji: '🍞', accent: '#fff7ed' },
  { id: 'eggs-6', name: 'Farm Eggs', price: 54, unit: '6 pack', category: 'Dairy', emoji: '🥚', accent: '#fef9ec' },
  { id: 'banana-6', name: 'Bananas', price: 39, unit: '6 pcs', category: 'Fruits & Vegetables', emoji: '🍌', accent: '#fefce8' },
  { id: 'curd-400', name: 'Fresh Curd', price: 40, unit: '400 g', category: 'Dairy', emoji: '🥣', accent: '#f5f3ff' },
  { id: 'atta-5kg', name: 'Whole Wheat Atta', price: 249, unit: '5 kg', category: 'Staples', emoji: '🌾', accent: '#fdf4e3' },
  { id: 'rice-1kg', name: 'Basmati Rice', price: 120, unit: '1 kg', category: 'Staples', emoji: '🍚', accent: '#f3f4f6' },
  { id: 'oats-500', name: 'Masala Oats', price: 85, unit: '500 g', category: 'Snacks', emoji: '🥣', accent: '#fef2f2' },
  { id: 'chips-90', name: 'Potato Chips', price: 20, unit: '90 g', category: 'Snacks', emoji: '🍟', accent: '#fff1f2' },
  { id: 'dishwash-500', name: 'Dish Wash Liquid', price: 99, unit: '500 ml', category: 'Household', emoji: '🧴', accent: '#ecfeff' },
  { id: 'cleaner-500', name: 'Floor Cleaner', price: 89, unit: '500 ml', category: 'Household', emoji: '🧽', accent: '#ecfdf5' },
  { id: 'tomato-1kg', name: 'Tomatoes', price: 30, unit: '1 kg', category: 'Fruits & Vegetables', emoji: '🍅', accent: '#fef2f2' },
  { id: 'onion-1kg', name: 'Onions', price: 28, unit: '1 kg', category: 'Fruits & Vegetables', emoji: '🧅', accent: '#faf5ff' },
  { id: 'paneer-200', name: 'Paneer', price: 90, unit: '200 g', category: 'Dairy', emoji: '🧀', accent: '#fffbeb' },
  { id: 'butter-100', name: 'Butter', price: 55, unit: '100 g', category: 'Dairy', emoji: '🧈', accent: '#fffbeb' },
  { id: 'tea-250', name: 'Tea Powder', price: 110, unit: '250 g', category: 'Staples', emoji: '🍵', accent: '#f0fdf4' },
];

export const PRODUCT_MAP: Record<string, Product> = PRODUCTS.reduce(
  (acc, product) => {
    acc[product.id] = product;
    return acc;
  },
  {} as Record<string, Product>,
);

// Mock "often bought with your usuals" shelf. In a real product this would be
// generated from purchase-history signals; here it is a fixed, illustrative list.
export const RECOMMENDATIONS: Recommendation[] = [
  { productId: 'bread-400', reason: 'Pairs well with items you shop for' },
  { productId: 'eggs-6', reason: 'Often picked up alongside milk' },
  { productId: 'butter-100', reason: 'Goes well with your bread order' },
  { productId: 'banana-6', reason: 'Popular with similar weekly baskets' },
  { productId: 'oats-500', reason: 'Frequently added for quick breakfasts' },
];

// Mock replenishment reminders. These are illustrative "every few days" style
// nudges, not based on any real consumption tracking.
export const REMINDERS: Reminder[] = [
  { id: 'rem-milk', productId: 'milk-500', message: 'Most households restock milk every few days — demo reminder.' },
  { id: 'rem-eggs', productId: 'eggs-6', message: 'A pack like this is usually replenished weekly — demo reminder.' },
];
