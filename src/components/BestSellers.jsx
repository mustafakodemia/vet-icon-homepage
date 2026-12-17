import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PLACEHOLDER_ROUTES } from '../data/navigation';
import { ProductCard } from './ProductCard';
import './BestSellers.css';

/**
 * Section 10: Best Sellers
 * Renders ONLY when real sorted sales data is provided.
 * Never labels products as best sellers without supporting data.
 */
export function BestSellers({ products = [], onAddToCart, onNavigate }) {
  if (!Array.isArray(products) || products.length === 0) {
    return null;
  }

  return (
    <section
      id="best-sellers"
      className="best-sellers"
      aria-labelledby="best-sellers-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-header__text">
            <h2 id="best-sellers-heading" className="section-header__title">
              الأكثر مبيعاً
            </h2>
            <p className="section-header__subtitle">
              المنتجات الأكثر طلباً بناءً على بيانات المبيعات الفعلية في المتجر.
            </p>
          </div>

          <a
            href={PLACEHOLDER_ROUTES.store}
            className="section-header__link"
            onClick={(e) =>
              onNavigate(e, {
                label: 'عرض جميع المنتجات',
                href: PLACEHOLDER_ROUTES.store,
              })
            }
          >
            <span>عرض جميع المنتجات</span>
            <ArrowLeft size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="best-sellers__grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
