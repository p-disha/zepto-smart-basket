import { useEffect, useState } from 'react';
import { useCart } from '../state/CartContext';
import CartItem from './CartItem';
import CheckoutView from './CheckoutView';
import OrderConfirmation from './OrderConfirmation';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

type Stage = 'cart' | 'checkout' | 'confirmation';

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, subtotal, placeOrder, lastOrderTotal, clearLastOrder, resetDemo } = useCart();
  const [stage, setStage] = useState<Stage>('cart');

  useEffect(() => {
    if (open && stage === 'confirmation' && lastOrderTotal === null) {
      setStage('cart');
    }
  }, [open, stage, lastOrderTotal]);

  if (!open) return null;

  const handleConfirmOrder = () => {
    placeOrder();
    setStage('confirmation');
  };

  const handleContinueShopping = () => {
    clearLastOrder();
    setStage('cart');
    onClose();
  };

  const handleResetDemo = () => {
    resetDemo();
    setStage('cart');
    onClose();
  };

  return (
    <div className="drawer-overlay" role="presentation" onClick={onClose}>
      <div
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(event) => event.stopPropagation()}
      >
        {stage === 'cart' && (
          <>
            <div className="drawer__header">
              <h2>Your cart</h2>
              <button type="button" className="icon-button" onClick={onClose} aria-label="Close cart">
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <p className="cart-empty__emoji" aria-hidden="true">
                  🧺
                </p>
                <p>Your cart is empty.</p>
                <button type="button" className="primary-button" onClick={onClose}>
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <div className="drawer__items">
                  {cart.map((line) => (
                    <CartItem line={line} key={line.productId} />
                  ))}
                </div>
                <div className="drawer__footer">
                  <div className="checkout-view__row checkout-view__row--total">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <button type="button" className="primary-button" onClick={() => setStage('checkout')}>
                    Proceed to checkout
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {stage === 'checkout' && (
          <CheckoutView onBack={() => setStage('cart')} onConfirm={handleConfirmOrder} />
        )}

        {stage === 'confirmation' && lastOrderTotal !== null && (
          <OrderConfirmation
            total={lastOrderTotal}
            onContinueShopping={handleContinueShopping}
            onResetDemo={handleResetDemo}
          />
        )}
      </div>
    </div>
  );
}
