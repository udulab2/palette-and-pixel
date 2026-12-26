import { useState } from 'react';
import { X, ShoppingCart } from 'lucide-react';
import './ArtworkModal.css';

const FRAME_OPTIONS = [
  { value: 'unframed', label: 'Unframed', extra: 0 },
  { value: 'black', label: 'Matte Black', extra: 35 },
  { value: 'walnut', label: 'Walnut Wood', extra: 45 },
  { value: 'gold', label: 'Gallery Gold', extra: 55 },
];

export default function ArtworkModal({ artwork, onClose, onAddToCart }) {
  const [selectedFrame, setSelectedFrame] = useState('unframed');

  if (!artwork) return null;

  const currentFrame = FRAME_OPTIONS.find((f) => f.value === selectedFrame) || FRAME_OPTIONS[0];
  const totalPrice = Number(artwork.price || 0) + currentFrame.extra;

  const handleAdd = () => {
    onAddToCart(artwork, selectedFrame);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="artwork-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Left: Live Frame Preview */}
        <div className="modal-preview-area">
          <div className={`frame-preview frame-${selectedFrame}`}>
            <img src={artwork.image} alt={artwork.title} />
          </div>
        </div>

        {/* Right: Artwork Details & Frame Selector */}
        <div className="modal-details-area">
          <span className="modal-category">{artwork.category || 'Original Artwork'}</span>
          <h2 className="modal-title">{artwork.title}</h2>
          <p className="modal-artist">by {artwork.artist_name || artwork.artist || 'Independent Artist'}</p>

          {artwork.description && (
            <p className="modal-description">{artwork.description}</p>
          )}

          <div className="frame-selector">
            <label>Choose Frame Style:</label>
            <div className="frame-buttons">
              {FRAME_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`frame-btn ${selectedFrame === opt.value ? 'active' : ''}`}
                  onClick={() => setSelectedFrame(opt.value)}
                >
                  <span className={`swatch swatch-${opt.value}`} />
                  <span>{opt.label}</span>
                  <small>{opt.extra > 0 ? `+$${opt.extra}` : 'Free'}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <div className="modal-price">
              <span>Total Price</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>

            <button className="modal-add-btn" onClick={handleAdd}>
              <ShoppingCart size={18} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
