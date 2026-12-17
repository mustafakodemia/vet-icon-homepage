import React from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import { PLACEHOLDER_ROUTES } from '../data/navigation';
import { IS_SAMPLE_CATALOG, NEW_ARRIVALS_PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';
import './NewArrivals.css';

export function NewArrivals({ onAddToCart, onNavigate }) {
  return (
    <section
      id="new-arrivals"
      className="new-arrivals"
      aria-labelledby="new-arrivals-heading"
    >
      <div className="container">
        <Reveal variant="up" className="section-header">
          <div className="section-header__text">
            <h2 id="new-arrivals-heading" className="section-header__title">
              وصل حديثاً
            </h2>
            <p className="section-header__subtitle">
              اكتشف أحدث الأدوية البيطرية، والمستلزمات الطبية، ومنتجات العناية بالحيوانات.
            </p>
          </div>

          <a
            href={PLACEHOLDER_ROUTES.store}
            className="section-header__link"
            onClick={(e) =>
              onNavigate(e, {
                label: 'عرض المزيد من المنتجات',
                href: PLACEHOLDER_ROUTES.store,
              })
            }
          >
            <span>عرض المزيد</span>
            <ArrowLeft size={16} aria-hidden="true" />
          </a>
        </Reveal>

        {IS_SAMPLE_CATALOG && (
          <Reveal variant="up" delayMs={60}>
            <div className="new-arrivals__sample-note" role="note">
              <Info size={17} aria-hidden="true" />
              <span>
                نماذج عرض توضيحية لترتيب بطاقات المتجر (دون أسعار أو مخزون فعلي) لحين ربط واجهة برمجة التطبيقات للمتجر.
              </span>
            </div>
          </Reveal>
        )}

        <div className="new-arrivals__track">
          {NEW_ARRIVALS_PRODUCTS.map((product, index) => (
            <Reveal
              key={product.id}
              variant="scale"
              delayMs={index * 85}
              className="new-arrivals__item"
            >
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onNavigate={onNavigate}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
