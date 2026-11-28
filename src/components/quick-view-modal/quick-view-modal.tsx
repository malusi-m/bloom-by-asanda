import React, { useState } from 'react';
import './quick-view-modal.css';
import type { Product, ColorOption } from '../../data/products';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number, color?: ColorOption) => void;
}

const formatPrice = (value: number) => `R${value.toFixed(2)}`;

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose, onAddToCart }) => {
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState<ColorOption | undefined>(product?.colors[0]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, qty, selectedColor);
    setQty(1);
  };

  return (
    <div className="quick-view__overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="quick-view__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="quick-view__close" onClick={onClose} aria-label="Close quick view">
          ×
        </button>

        <div className="quick-view__image-wrap">
          <img src={product.image} alt={product.name} className="quick-view__image" />
        </div>

        <div className="quick-view__details">
          {product.badge && <span className="quick-view__badge">{product.badge}</span>}
          <h2 className="quick-view__name">{product.name}</h2>

          <div className="quick-view__price-row">
            <span className="quick-view__price">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="quick-view__compare-price">{formatPrice(product.compareAtPrice)}</span>
            )}
          </div>

          <p className="quick-view__description">{product.description}</p>

          {product.colors.length > 0 && (
            <div className="quick-view__colors">
              <span className="quick-view__colors-label">
                Colour{selectedColor ? `: ${selectedColor.name}` : ''}
              </span>
              <div className="quick-view__colors-list" role="group" aria-label={`Colour for ${product.name}`}>
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`quick-view__color-dot ${selectedColor?.name === color.name ? 'is-selected' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.name}`}
                    aria-pressed={selectedColor?.name === color.name}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="quick-view__qty-row">
            <span className="quick-view__qty-label">Quantity</span>
            <div className="quick-view__qty-stepper">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                −
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                +
              </button>
            </div>
          </div>

          <button type="button" className="quick-view__add-btn" onClick={handleAdd}>
            Add to Cart — {formatPrice(product.price * qty)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
