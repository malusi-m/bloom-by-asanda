import React, { useState } from 'react';
import './product-card.css';
import type { Product, ColorOption } from '../../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, color?: ColorOption) => void;
  onQuickView: (product: Product) => void;
}

const formatPrice = (value: number) => `R${value.toFixed(2)}`;

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickView }) => {
  const { name, image, price, compareAtPrice, badge, colors } = product;
  const [selectedColor, setSelectedColor] = useState<ColorOption | undefined>(colors[0]);

  return (
    <div className="product-card">
      <div
        className="product-card__image-wrap"
        onClick={() => onQuickView(product)}
        role="button"
        tabIndex={0}
        aria-label={`Quick view ${name}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onQuickView(product);
        }}
      >
        {badge && <span className={`product-card__badge product-card__badge--${badge.toLowerCase().replace(/\s+/g, '-')}`}>{badge}</span>}
        <img src={image} alt={name} className="product-card__image" />
        <button
          type="button"
          className="product-card__quick-view"
          onClick={() => onQuickView(product)}
        >
          Quick View
        </button>
        {/* Compact icon button — mobile only, full text buttons take over on desktop */}
        <button
          type="button"
          className="product-card__add-icon"
          aria-label={`Add ${name} to cart`}
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product, selectedColor);
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </button>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">{name}</h3>

        <div className="product-card__price-row">
          <span className="product-card__price">{formatPrice(price)}</span>
          {compareAtPrice && (
            <span className="product-card__compare-price">{formatPrice(compareAtPrice)}</span>
          )}
        </div>

        {colors.length > 0 && (
          <div className="product-card__colors" role="group" aria-label={`Colour for ${name}`}>
            {colors.map((color) => (
              <button
                key={color.name}
                type="button"
                className={`product-card__color-dot ${selectedColor?.name === color.name ? 'is-selected' : ''}`}
                style={{ backgroundColor: color.hex }}
                aria-label={`Select ${color.name}`}
                aria-pressed={selectedColor?.name === color.name}
                onClick={() => setSelectedColor(color)}
              />
            ))}
            <span className="product-card__color-name">{selectedColor?.name}</span>
          </div>
        )}

        <div className="product-card__actions">
          <button type="button" className="product-card__btn product-card__btn--ghost" onClick={() => onQuickView(product)}>
            Quick View
          </button>
          <button
            type="button"
            className="product-card__btn product-card__btn--solid"
            onClick={() => onAddToCart(product, selectedColor)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
