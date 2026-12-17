import React from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  BriefcaseMedical,
  FileText,
  MessageSquareHeart,
  Mic,
  Pill,
} from 'lucide-react';
import { PLATFORM_SERVICES } from '../data/services';
import { Reveal } from './Reveal';
import './ServicesOverview.css';

const OVERVIEW_ICONS = {
  MessageSquareHeart,
  Pill,
  BookOpenCheck,
  Mic,
  FileText,
  BriefcaseMedical,
};

export function ServicesOverview({ onNavigate }) {
  return (
    <section
      id="services-overview"
      className="services-overview"
      aria-labelledby="services-overview-heading"
    >
      <div className="container">
        <Reveal variant="up" className="section-header">
          <div className="section-header__text">
            <h2 id="services-overview-heading" className="section-header__title">
              استكشف خدماتنا
            </h2>
            <p className="section-header__subtitle">
              كل ما تحتاجه لرعاية حيواناتك وتوسيع معرفتك في المجال البيطري في مكان واحد.
            </p>
          </div>
        </Reveal>

        <div className="services-overview__grid">
          {PLATFORM_SERVICES.map((service, index) => {
            const Icon = OVERVIEW_ICONS[service.iconName] || Pill;
            return (
              <Reveal key={service.id} variant="up" delayMs={index * 70}>
                <a
                  href={service.href}
                  className="overview-item"
                  onClick={(e) =>
                    onNavigate(e, {
                      label: service.title,
                      href: service.href,
                    })
                  }
                >
                  <span className="overview-item__icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={2} />
                  </span>

                  <span className="overview-item__body">
                    <span className="overview-item__title">{service.title}</span>
                    <span className="overview-item__desc">{service.description}</span>
                  </span>

                  <span className="overview-item__arrow" aria-hidden="true">
                    <ArrowLeft size={18} />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
