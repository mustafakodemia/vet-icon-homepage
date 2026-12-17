import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { STORE_CATEGORIES } from '../data/categories';
import { PLACEHOLDER_ROUTES } from '../data/navigation';
import { Reveal } from './Reveal';
import './StoreCategories.css';

export function StoreCategories({ onNavigate }) {
  return (
    <section
      id="store-categories"
      className="store-categories"
      aria-labelledby="store-categories-heading"
    >
      <div className="container">
        <Reveal variant="up" className="section-header">
          <div className="section-header__text">
            <h2 id="store-categories-heading" className="section-header__title">
              المتجر البيطري
            </h2>
            <p className="section-header__subtitle">
              تسوّق أفضل المنتجات والمستلزمات المخصصة لصحة ورعاية حيواناتك.
            </p>
          </div>

          <a
            href={PLACEHOLDER_ROUTES.store}
            className="section-header__link"
            onClick={(e) =>
              onNavigate(e, {
                label: 'تصفح المتجر البيطري',
                href: PLACEHOLDER_ROUTES.store,
              })
            }
          >
            <span>زيارة المتجر</span>
            <ArrowLeft size={16} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="store-categories__grid">
          {STORE_CATEGORIES.map((category, index) => (
            <Reveal key={category.id} variant="scale" delayMs={index * 85}>
              <a
                href={category.href}
                className="store-cat-card"
                onClick={(e) =>
                  onNavigate(e, {
                    label: category.name,
                    href: category.href,
                  })
                }
              >
                <div className="store-cat-card__media">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    className="store-cat-card__image"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="store-cat-card__body">
                  <h3 className="store-cat-card__title">{category.name}</h3>
                  <p className="store-cat-card__desc">{category.description}</p>
                  <span className="store-cat-card__link">
                    <span>تصفح القسم</span>
                    <ArrowLeft size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
