export type Category =
  | 'Dairy'
  | 'Bakery'
  | 'Fruits & Vegetables'
  | 'Staples'
  | 'Snacks'
  | 'Household';

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: Category;
  emoji: string;
  accent: string;
}

export interface Recommendation {
  productId: string;
  reason: string;
}

export interface Reminder {
  id: string;
  productId: string;
  message: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export type Cart = CartLine[];

export interface ReminderPrefs {
  enabled: boolean;
  dismissedIds: string[];
}
