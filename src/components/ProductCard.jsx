import React from 'react';
import { CheckCircle2, ShoppingCart, XCircle } from 'lucide-react';
import './ProductCard.css';

export function ProductCard({ product, onAddToCart, onNavigate }) {
  const hasRealPrice = typeof product.price === 'number';
  const hasRealDiscount =
    hasRealPrice &&
    typeof product.originalPrice === 'number' &&
    product.originalPrice > product.price;

  const discountPercent = hasRealDiscount
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <article
      className={`product-card ${!product.inStock ? 'product-card--unavailable' : ''}`}
    >
      <a
        href={product.href}
        className="product-card__media"
        onClick={(e) =>
          onNavigate(e, {
            label: product.name,
            href: product.href,
            description:
              'صفحة تفاصيل المنتج ستُربط بكتالوج المتجر عند توفر الخادم الخلفي (Backend).',
          })
        }
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          className="product-card__image"
          loading="lazy"
          decoding="async"
        />

        {hasRealDiscount && (
          <span className="product-card__discount-badge">
            خصم {discountPercent}%
          </span>
        )}

        {product.isSample && (
          <span className="product-card__sample-badge">بيانات تجريبية</span>
        )}
      </a>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>

        <h3 className="product-card__title">
          <a
            href={product.href}
            onClick={(e) =>
              onNavigate(e, {
                label: product.name,
                href: product.href,
              })
            }
          >
            {product.name}
          </a>
        </h3>

        <div className="product-card__status-row">
          <span
            className={`product-card__availability ${
              product.inStock ? 'is-available' : 'is-unavailable'
            }`}
          >
            {product.inStock ? (
              <CheckCircle2 size={15} aria-hidden="true" />
            ) : (
              <XCircle size={15} aria-hidden="true" />
            )}
            <span>{product.availabilityLabel}</span>
          </span>
        </div>

        <div className="product-card__price-row">
          {hasRealPrice ? (
            <>
              <span className="product-card__price">
                {product.price.toLocaleString('ar-SA')} {product.currency}
              </span>
              {hasRealDiscount && (
                <span className="product-card__original-price">
                  {product.originalPrice.toLocaleString('ar-SA')} {product.currency}
                </span>
              )}
            </>
          ) : (
            <span className="product-card__price-placeholder">
              يُعرض السعر عند ربط المتجر
            </span>
          )}
        </div>

        <button
          type="button"
          className="btn product-card__add-btn"
          disabled={!product.inStock}
          aria-disabled={!product.inStock}
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart size={17} aria-hidden="true" />
          <span>{product.inStock ? 'أضف إلى السلة' : 'غير متوفر'}</span>
        </button>
      </div>
    </article>
  );
}
