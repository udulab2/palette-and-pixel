import { useState } from 'react';
import { X, Trash2 } from 'lucide-react';
import './CartDrawer.css';

const API_BASE = 'http://127.0.0.1:8000/api';

const FRAME_OPTIONS = [
  { value: 'unframed', label: 'Unframed', extra: 0 },
  { value: 'black', label: 'Matte Black Frame', extra: 35 },
  { value: 'walnut', label: 'Walnut Wood Frame', extra: 45 },
  { value: 'gold', label: 'Gallery Gold Frame', extra: 55 },
];

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onRemoveItem,
  onUpdateFrame,
  onClearCart,
  onNavigate,
}) {
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const getFrameExtra = (frameValue) => {
    const found = FRAME_OPTIONS.find((f) => f.value === frameValue);
    return found ? found.extra : 0;
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) + getFrameExtra(item.frame),
    0
  );

  const handleCheckout = async () => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      alert('Please sign in to place an order.');
      onClose();
      if (onNavigate) onNavigate('login');
      return;
    }

    setSubmitting(true);
    try {
      const payloadItems = cartItems.map((item) => ({
        title: item.title,
        image: item.image || '',
        frame: item.frame || 'unframed',
        price: Number(item.price || 0) + getFrameExtra(item.frame),
      }));

      const res = await fetch(`${API_BASE}/orders/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          items: payloadItems,
          total_amount: subtotal,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Checkout failed.');
        setSubmitting(false);
        return;
      }

      alert(`Order #${data.order_id} placed successfully!`);
      onClearCart();
      onClose();
      if (onNavigate) onNavigate('profile');
    } catch (err) {
      alert('Could not connect to server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart ({cartItems.length})</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close Cart">
            <X size={20} />
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => {
              const itemTotal = Number(item.price || 0) + getFrameExtra(item.frame);
              return (
                <div key={item.cartItemId} className="cart-item">
                  {item.image && (
                    <img src={item.image} alt={item.title} className="cart-item-img" />
                  )}
                  <div className="cart-item-details">
                    <h4>{item.title}</h4>
                    <p className="cart-item-price">${itemTotal.toFixed(2)}</p>

                    <select
                      className="frame-select"
                      value={item.frame || 'unframed'}
                      onChange={(e) => onUpdateFrame(item.cartItemId, e.target.value)}
                    >
                      {FRAME_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label} {opt.extra > 0 ? `(+$${opt.extra})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => onRemoveItem(item.cartItemId)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <button
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={submitting}
            >
              {submitting ? 'Placing Order...' : 'Proceed to Checkout'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
