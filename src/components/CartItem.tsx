import type { CartLine } from '../types';
import { PRODUCT_MAP } from '../data/catalog';
import { useCart } from '../state/CartContext';
import { getLineTotal } from '../utils/cartMath';
import ProductImage from './ProductImage';

interface CartItemProps {
  line: CartLine;
}

export default function CartItem({ line }: CartItemProps) {
  const { setQty, removeFromCart } = useCart();
  const product = PRODUCT_MAP[line.productId];
  if (!product) return null;
  const lineTotal = getLineTotal(line, PRODUCT_MAP);

  return (
    <div className="cart-item">
      <ProductImage product={product} size={56} />
      <div className="cart-item__body">
        <p className="cart-item__name">{product.name}</p>
        <p className="cart-item__unit">
          {product.unit} · ₹{product.price}
        </p>
        <button
          type="button"
          className="cart-item__remove"
          onClick={() => removeFromCart(product.id)}
        >
          Remove
        </button>
      </div>
      <div className="cart-item__trailing">
        <div className="qty-stepper" role="group" aria-label={`${product.name} quantity`}>
          <button
            type="button"
            className="qty-stepper__btn"
            onClick={() => setQty(product.id, line.quantity - 1)}
            aria-label={`Decrease ${product.name} quantity`}
          >
            −
          </button>
          <span className="qty-stepper__value">{line.quantity}</span>
          <button
            type="button"
            className="qty-stepper__btn"
            onClick={() => setQty(product.id, line.quantity + 1)}
            aria-label={`Increase ${product.name} quantity`}
          >
            +
          </button>
        </div>
        <p className="cart-item__total">₹{lineTotal}</p>
      </div>
    </div>
  );
}
