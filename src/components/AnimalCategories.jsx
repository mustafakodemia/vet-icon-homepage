import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ANIMAL_CATEGORIES } from '../data/categories';
import { Reveal } from './Reveal';
import './AnimalCategories.css';

export function AnimalCategories({ onNavigate }) {
  return (
    <section
      id="animal-categories"
      className="animal-categories"
      aria-labelledby="animal-categories-heading"
    >
      <div className="container">
        <Reveal variant="up" className="section-header">
          <div className="section-header__text">
            <h2 id="animal-categories-heading" className="section-header__title">
              الحيوانات
            </h2>
            <p className="section-header__subtitle">
              محتوى وخدمات بيطرية مخصصة لمختلف أنواع الحيوانات.
            </p>
          </div>
        </Reveal>

        <div className="animal-categories__track">
          {ANIMAL_CATEGORIES.map((animal, index) => (
            <Reveal
              key={animal.id}
              variant="scale"
              delayMs={index * 65}
              className="animal-categories__reveal"
            >
              <a
                href={animal.href}
                className="animal-card"
                onClick={(e) =>
                  onNavigate(e, {
                    label: `فئة ${animal.name}`,
                    href: animal.href,
                  })
                }
              >
                <img
                  src={animal.image}
                  alt={animal.imageAlt}
                  className="animal-card__image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="animal-card__overlay" aria-hidden="true" />
                <div className="animal-card__content">
                  <h3 className="animal-card__title">{animal.name}</h3>
                  <span className="animal-card__subtitle">{animal.subtitle}</span>
                  <span className="animal-card__action">
                    <span>استعراض القسم</span>
                    <ArrowLeft size={15} aria-hidden="true" />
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
