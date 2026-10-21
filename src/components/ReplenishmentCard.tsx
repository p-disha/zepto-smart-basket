import { useState } from 'react';
import { PRODUCT_MAP } from '../data/catalog';
import { useCart } from '../state/CartContext';
import ProductImage from './ProductImage';

export default function ReplenishmentCard() {
  const { visibleReminders, dismissReminder, addToCart, reminderPrefs, setRemindersEnabled } = useCart();
  const [showPrefs, setShowPrefs] = useState(false);

  if (!reminderPrefs.enabled && !showPrefs) {
    return (
      <section className="replenishment replenishment--collapsed">
        <p>Running-low reminders are turned off.</p>
        <button type="button" className="link-button" onClick={() => setRemindersEnabled(true)}>
          Turn back on
        </button>
      </section>
    );
  }

  return (
    <section className="replenishment" aria-labelledby="replenishment-heading">
      <div className="replenishment__header">
        <h2 id="replenishment-heading">Running low?</h2>
        <button
          type="button"
          className="link-button"
          onClick={() => setShowPrefs((prev) => !prev)}
          aria-expanded={showPrefs}
        >
          Manage reminders
        </button>
      </div>

      {showPrefs && (
        <div className="replenishment__prefs">
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={reminderPrefs.enabled}
              onChange={(event) => setRemindersEnabled(event.target.checked)}
            />
            <span>Show running-low reminders</span>
          </label>
          <p className="replenishment__disclaimer">
            Demo only — these suggestions are illustrative and don't reflect real consumption tracking.
          </p>
        </div>
      )}

      {reminderPrefs.enabled && visibleReminders.length === 0 && (
        <p className="replenishment__empty">No reminders right now. Enjoy browsing.</p>
      )}

      {reminderPrefs.enabled &&
        visibleReminders.map((reminder) => {
          const product = PRODUCT_MAP[reminder.productId];
          if (!product) return null;
          return (
            <div className="replenishment__item" key={reminder.id}>
              <ProductImage product={product} size={48} />
              <div className="replenishment__item-body">
                <p className="replenishment__item-name">{product.name}</p>
                <p className="replenishment__item-message">{reminder.message}</p>
              </div>
              <div className="replenishment__actions">
                <button type="button" className="add-button add-button--small" onClick={() => addToCart(product.id, 1)}>
                  Add
                </button>
                <button
                  type="button"
                  className="dismiss-button"
                  onClick={() => dismissReminder(reminder.id)}
                >
                  Dismiss
                </button>
              </div>
            </div>
          );
        })}
    </section>
  );
}
