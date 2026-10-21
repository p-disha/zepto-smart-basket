import { CATEGORIES } from '../data/catalog';
import type { Category } from '../types';

const ICONS: Record<Category, string> = {
  Dairy: '🥛',
  Bakery: '🍞',
  'Fruits & Vegetables': '🥦',
  Staples: '🌾',
  Snacks: '🍟',
  Household: '🧴',
};

interface CategoryShortcutsProps {
  active: Category | null;
  onSelect: (category: Category | null) => void;
}

export default function CategoryShortcuts({ active, onSelect }: CategoryShortcutsProps) {
  return (
    <div className="category-shortcuts" role="tablist" aria-label="Shop by category">
      <button
        type="button"
        role="tab"
        aria-selected={active === null}
        className={`category-chip ${active === null ? 'is-active' : ''}`}
        onClick={() => onSelect(null)}
      >
        <span aria-hidden="true">🛍️</span>
        <span>All</span>
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={active === category}
          className={`category-chip ${active === category ? 'is-active' : ''}`}
          onClick={() => onSelect(active === category ? null : category)}
        >
          <span aria-hidden="true">{ICONS[category]}</span>
          <span>{category}</span>
        </button>
      ))}
    </div>
  );
}
