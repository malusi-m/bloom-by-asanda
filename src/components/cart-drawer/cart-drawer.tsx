import React, { useEffect, useState } from 'react';
import './cart-drawer.css';
import { useCart, type CartItem } from '../../context/cart-context';
import { Link } from 'react-router-dom';
import { BUSINESS } from '../../config/site';

const formatPrice = (value: number) => `R${value.toFixed(2)}`;

interface CheckoutDetails {
  name: string;
  deliveryPoint: string;
  notes: string;
}

// Only name + delivery point are remembered across visits — these stay the
// same for a repeat customer. Notes are order-specific (e.g. "gift wrap
// this one") so each new order should start with a blank notes field
// rather than silently resending an old note.
const DETAILS_STORAGE_KEY = 'bloom-checkout-details';

type StoredDetails = Pick<CheckoutDetails, 'name' | 'deliveryPoint'>;

const loadStoredDetails = (): StoredDetails => {
  if (typeof window === 'undefined') return { name: '', deliveryPoint: '' };
  try {
    const raw = window.localStorage.getItem(DETAILS_STORAGE_KEY);
    if (!raw) return { name: '', deliveryPoint: '' };
    const parsed = JSON.parse(raw);
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      deliveryPoint: typeof parsed.deliveryPoint === 'string' ? parsed.deliveryPoint : '',
    };
  } catch {
    return { name: '', deliveryPoint: '' };
  }
};

const buildWhatsAppMessage = (
  items: CartItem[],
  total: number,
  details: CheckoutDetails
) => {
  const lines = items.map(
    (item) =>
      `• ${item.name}${item.color ? ` (${item.color.name})` : ''} x${item.qty} — ${formatPrice(item.price * item.qty)}`
  );
  const message = [
    'Hi Bloom! I would like to order:',
    '',
    ...lines,
    '',
    `Total: ${formatPrice(total)}`,
    '',
    `Name: ${details.name}`,
    `Delivery / PAXI pickup point: ${details.deliveryPoint}`,
    ...(details.notes ? [`Notes: ${details.notes}`] : []),
  ].join('\n');
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, removeFromCart, updateQty, cartTotal } = useCart();
  const [details, setDetails] = useState<CheckoutDetails>(() => ({
    ...loadStoredDetails(),
    notes: '',
  }));

  // Remember name + delivery point so a repeat customer doesn't retype them
  // on their next order. Notes deliberately excluded — see comment above.
  useEffect(() => {
    try {
      const toStore: StoredDetails = { name: details.name, deliveryPoint: details.deliveryPoint };
      window.localStorage.setItem(DETAILS_STORAGE_KEY, JSON.stringify(toStore));
    } catch {
      // Storage can fail (private browsing, quota) — not fatal, details just
      // won't be remembered next visit.
    }
  }, [details.name, details.deliveryPoint]);

  const canCheckout = details.name.trim().length > 0 && details.deliveryPoint.trim().length > 0;

  const handleChange = (field: keyof CheckoutDetails) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setDetails((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <>
      <div
        className={`cart-drawer__overlay ${isOpen ? 'open' : ''}`}
        onClick={closeCart}
        aria-hidden={!isOpen}
      />
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <div className="cart-drawer__header">
          <h2>Your Bag</h2>
          <button type="button" className="cart-drawer__close" onClick={closeCart} aria-label="Close cart">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <p>Your bag is empty.</p>
            <Link to="/shop" className="cart-drawer__shop-link" onClick={closeCart}>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-drawer__body">
            <ul className="cart-drawer__items">
              {items.map((item) => (
                <li key={item.lineId} className="cart-drawer__item">
                  <img src={item.image} alt={item.name} className="cart-drawer__item-image" />
                  <div className="cart-drawer__item-details">
                    <p className="cart-drawer__item-name">{item.name}</p>
                    {item.color && (
                      <p className="cart-drawer__item-color">
                        <span
                          className="cart-drawer__item-color-dot"
                          style={{ backgroundColor: item.color.hex }}
                          aria-hidden="true"
                        />
                        {item.color.name}
                      </p>
                    )}
                    <p className="cart-drawer__item-price">{formatPrice(item.price)}</p>
                    <div className="cart-drawer__item-qty">
                      <button type="button" onClick={() => updateQty(item.lineId, item.qty - 1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => updateQty(item.lineId, item.qty + 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-drawer__item-remove"
                    onClick={() => removeFromCart(item.lineId)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-drawer__footer">
              <div className="cart-drawer__subtotal">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>

              <div className="cart-drawer__details-form">
                <label className="cart-drawer__details-field">
                  <span>Name*</span>
                  <input
                    type="text"
                    value={details.name}
                    onChange={handleChange('name')}
                    placeholder="Your full name"
                    required
                  />
                </label>
                <label className="cart-drawer__details-field">
                  <span>Delivery address / PAXI pickup point*</span>
                  <input
                    type="text"
                    value={details.deliveryPoint}
                    onChange={handleChange('deliveryPoint')}
                    placeholder="e.g. PEP Gateway Mall, Umhlanga"
                    required
                  />
                </label>
                <label className="cart-drawer__details-field">
                  <span>Notes (optional)</span>
                  <textarea
                    value={details.notes}
                    onChange={handleChange('notes')}
                    placeholder="Anything else we should know"
                    rows={2}
                  />
                </label>
              </div>

              <p className="cart-drawer__note">Payment (EFT) and final delivery cost confirmed via WhatsApp.</p>

              {canCheckout ? (
                <a
                  href={buildWhatsAppMessage(items, cartTotal, details)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cart-drawer__checkout-btn"
                >
                  Checkout via WhatsApp
                </a>
              ) : (
                <button type="button" className="cart-drawer__checkout-btn is-disabled" disabled>
                  Add your name & delivery point to checkout
                </button>
              )}

              <Link to="/shop" className="cart-drawer__shop-link" onClick={closeCart}>
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
