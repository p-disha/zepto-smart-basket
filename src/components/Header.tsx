import { useCart } from '../state/CartContext';

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onCartClick: () => void;
}

export default function Header({ search, onSearchChange, onCartClick }: HeaderProps) {
  const { itemCount } = useCart();

  return (
    <header className="app-header">
      <div className="app-header__top">
        <div className="brand">
          <span className="brand__mark">Z</span>
          <span className="brand__name">Zepto Basket</span>
        </div>
        <button
          type="button"
          className="icon-button cart-button"
          onClick={onCartClick}
          aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
        >
          🛒
          {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
        </button>
      </div>

      <div className="delivery-info" aria-label="Delivery location">
        <span aria-hidden="true">📍</span>
        <span>Delivery in 10 minutes · 2nd Cross, Indiranagar</span>
      </div>

      <div className="search-field">
        <span aria-hidden="true">🔍</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search for milk, bread, atta..."
          aria-label="Search products"
        />
      </div>
    </header>
  );
}
