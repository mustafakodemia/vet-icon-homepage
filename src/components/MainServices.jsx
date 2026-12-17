import React from 'react';
import {
  ArrowLeft,
  GraduationCap,
  Newspaper,
  ShoppingBag,
  Stethoscope,
} from 'lucide-react';
import { MAIN_SERVICES } from '../data/services';
import { Reveal } from './Reveal';
import './MainServices.css';

const SERVICE_ICON_MAP = {
  ShoppingBag,
  Newspaper,
  GraduationCap,
  Stethoscope,
};

export function MainServices({ onNavigate }) {
  return (
    <section
      id="main-services"
      className="main-services"
      aria-labelledby="main-services-heading"
    >
      <div className="container">
        <Reveal variant="up" className="section-header">
          <div className="section-header__text">
            <h2 id="main-services-heading" className="section-header__title">
              خدمات المنصة الرئيسية
            </h2>
            <p className="section-header__subtitle">
              مسارات متكاملة تجمع بين التسوق البيطري، المعرفة، والتواصل مع المختصين.
            </p>
          </div>
        </Reveal>

        <div className="main-services__grid">
          {MAIN_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICON_MAP[service.iconName] || ShoppingBag;
            return (
              <Reveal
                key={service.id}
                variant="scale"
                delayMs={index * 90}
              >
                <article
                  className={`service-card service-card--${service.colorTheme}`}
                >
                  <div className="service-card__icon-wrap" aria-hidden="true">
                    <Icon size={26} strokeWidth={2} />
                  </div>

                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__description">{service.description}</p>

                  <div className="service-card__footer">
                    <a
                      href={service.href}
                      className="service-card__cta"
                      onClick={(e) =>
                        onNavigate(e, {
                          label: service.title,
                          href: service.href,
                        })
                      }
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
