import type { Product } from '../types';
import { useCart } from '../state/CartContext';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
  reason?: string;
  compact?: boolean;
}

export default function ProductCard({ product, reason, compact }: ProductCardProps) {
  const { getQty, addToCart, setQty } = useCart();
  const quantity = getQty(product.id);

  return (
    <div className={`product-card ${compact ? 'product-card--compact' : ''}`}>
      <ProductImage product={product} size={compact ? 56 : 72} />
      <div className="product-card__body">
        <p className="product-card__name">{product.name}</p>
        <p className="product-card__unit">{product.unit}</p>
        {reason && <p className="product-card__reason">{reason}</p>}
        <p className="product-card__price">₹{product.price}</p>
      </div>

      {quantity === 0 ? (
        <button
          type="button"
          className="add-button"
          onClick={() => addToCart(product.id, 1)}
        >
          Add
        </button>
      ) : (
        <div className="qty-stepper" role="group" aria-label={`${product.name} quantity`}>
          <button
            type="button"
            className="qty-stepper__btn"
            onClick={() => setQty(product.id, quantity - 1)}
            aria-label={`Decrease ${product.name} quantity`}
          >
            −
          </button>
          <span className="qty-stepper__value">{quantity}</span>
          <button
            type="button"
            className="qty-stepper__btn"
            onClick={() => setQty(product.id, quantity + 1)}
            aria-label={`Increase ${product.name} quantity`}
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}
