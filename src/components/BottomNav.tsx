import { useCart } from '../state/CartContext';

export type Tab = 'home' | 'insights';

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
  onCartClick: () => void;
}

export default function BottomNav({ active, onChange, onCartClick }: BottomNavProps) {
  const { itemCount } = useCart();

  return (
    <nav className="bottom-nav" aria-label="Primary">
      <button
        type="button"
        className={`bottom-nav__item ${active === 'home' ? 'is-active' : ''}`}
        onClick={() => onChange('home')}
      >
        <span aria-hidden="true">🏠</span>
        <span>Home</span>
      </button>

      <button type="button" className="bottom-nav__item" onClick={onCartClick}>
        <span className="bottom-nav__cart-icon">
          <span aria-hidden="true">🛒</span>
          {itemCount > 0 && <span className="cart-badge cart-badge--nav">{itemCount}</span>}
        </span>
        <span>Cart</span>
      </button>

      <button
        type="button"
        className={`bottom-nav__item ${active === 'insights' ? 'is-active' : ''}`}
        onClick={() => onChange('insights')}
      >
        <span aria-hidden="true">📊</span>
        <span>Insights</span>
      </button>
    </nav>
  );
}
