import { PRODUCT_MAP } from '../data/catalog';
import { useCart } from '../state/CartContext';
import { getLineTotal } from '../utils/cartMath';

interface CheckoutViewProps {
  onBack: () => void;
  onConfirm: () => void;
}

const DELIVERY_FEE = 0;

export default function CheckoutView({ onBack, onConfirm }: CheckoutViewProps) {
  const { cart, subtotal } = useCart();

  return (
    <div className="checkout-view">
      <div className="drawer__header">
        <button type="button" className="icon-button" onClick={onBack} aria-label="Back to cart">
          ←
        </button>
        <h2>Review order</h2>
      </div>

      <div className="checkout-view__summary">
        {cart.map((line) => {
          const product = PRODUCT_MAP[line.productId];
          if (!product) return null;
          return (
            <div className="checkout-view__row" key={line.productId}>
              <span>
                {product.name} × {line.quantity}
              </span>
              <span>₹{getLineTotal(line, PRODUCT_MAP)}</span>
            </div>
          );
        })}
      </div>

      <div className="checkout-view__totals">
        <div className="checkout-view__row">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <div className="checkout-view__row">
          <span>Delivery fee</span>
          <span>{DELIVERY_FEE === 0 ? 'Free' : `₹${DELIVERY_FEE}`}</span>
        </div>
        <div className="checkout-view__row checkout-view__row--total">
          <span>Total</span>
          <span>₹{subtotal + DELIVERY_FEE}</span>
        </div>
      </div>

      <p className="checkout-view__disclaimer">
        This is a prototype simulation. No real payment will be collected and no real order will be placed.
      </p>

      <button type="button" className="primary-button" onClick={onConfirm} disabled={cart.length === 0}>
        Place simulated order
      </button>
    </div>
  );
}
