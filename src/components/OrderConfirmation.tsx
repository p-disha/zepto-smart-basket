interface OrderConfirmationProps {
  total: number;
  onContinueShopping: () => void;
  onResetDemo: () => void;
}

export default function OrderConfirmation({ total, onContinueShopping, onResetDemo }: OrderConfirmationProps) {
  const orderId = `DEMO-${Math.floor(total * 7 + 1000)}`;

  return (
    <div className="order-confirmation">
      <div className="order-confirmation__icon" aria-hidden="true">
        ✅
      </div>
      <h2>Order simulated successfully</h2>
      <p className="order-confirmation__detail">
        This is a mock confirmation for prototype purposes only — no real order was placed and no
        payment was collected.
      </p>
      <div className="order-confirmation__card">
        <div className="checkout-view__row">
          <span>Demo order ID</span>
          <span>{orderId}</span>
        </div>
        <div className="checkout-view__row checkout-view__row--total">
          <span>Total paid (simulated)</span>
          <span>₹{total}</span>
        </div>
      </div>
      <button type="button" className="primary-button" onClick={onContinueShopping}>
        Continue shopping
      </button>
      <button type="button" className="link-button" onClick={onResetDemo}>
        Reset demo state
      </button>
    </div>
  );
}
