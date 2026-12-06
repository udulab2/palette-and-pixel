import { X, Trash2 } from 'lucide-react';
import './CartDrawer.css';

const FRAME_PRICES = {
  unframed: 0,
  black: 15,
  oak: 20,
};

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateFrame,
  onClearCart,
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => {
    const frameCost = FRAME_PRICES[item.frame || 'unframed'] || 0;
    return sum + item.price + frameCost;
  }, 0);

  const handleCheckout = () => {
    alert(`Order placed! Total: $${subtotal.toFixed(2)}`);
    onClearCart();
    onClose();
  };

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Collector Cart ({cartItems.length})</h2>
          <button className="close-cart-btn" onClick={onClose} aria-label="Close cart">
            <X size={22} />
          </button>
        </div>

        <div className="cart-items-list">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
              <p style={{ fontSize: '13px', marginTop: '6px' }}>
                Explore curated artworks and add pieces to your collection.
              </p>
            </div>
          ) : (
            cartItems.map((item) => {
              const frameCost = FRAME_PRICES[item.frame || 'unframed'] || 0;
              return (
                <div className="cart-item" key={item.cartItemId}>
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-details">
                    <h4>{item.title}</h4>
                    <span className="cart-item-artist">by {item.artist}</span>

                    <select
                      className="frame-select"
                      value={item.frame || 'unframed'}
                      onChange={(e) => onUpdateFrame(item.cartItemId, e.target.value)}
                    >
                      <option value="unframed">Unframed Canvas / Print (+$0)</option>
                      <option value="black">Classic Matte Black Frame (+$15)</option>
                      <option value="oak">Natural Teak / Oak Frame (+$20)</option>
                    </select>

                    <div className="cart-item-bottom">
                      <span className="cart-item-price">
                        ${(item.price + frameCost).toFixed(2)}
                      </span>
                      <button
                        className="remove-item-btn"
                        onClick={() => onRemoveItem(item.cartItemId)}
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total-row">
              <span>Total</span>
              <span className="cart-total-amount">${subtotal.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}