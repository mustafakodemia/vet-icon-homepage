import React from 'react';
import { ArrowLeft, BriefcaseMedical } from 'lucide-react';
import providerBannerImg from '../assets/images/provider-banner.jpg';
import { PLACEHOLDER_ROUTES } from '../data/navigation';
import { Reveal } from './Reveal';
import './ProviderBanner.css';

export function ProviderBanner({ onNavigate }) {
  return (
    <section
      id="provider-banner"
      className="provider-banner"
      aria-labelledby="provider-banner-heading"
    >
      <div className="container">
        <Reveal variant="scale">
          <div className="provider-banner__card">
            <div className="provider-banner__pattern" aria-hidden="true" />

            <Reveal variant="start" delayMs={100} className="provider-banner__content">
              <span className="provider-banner__badge">
                <BriefcaseMedical size={17} aria-hidden="true" />
                <span>شبكة مقدمي الخدمات البيطرية</span>
              </span>

              <h2 id="provider-banner-heading" className="provider-banner__title">
                انضم إلى فيت آيكون كمقدم خدمة
              </h2>

              <p className="provider-banner__description">
                أدرج خدماتك البيطرية وكن جزءاً من شبكة المنصة للأطباء البيطريين والعيادات والمختصين.
              </p>

              <div className="provider-banner__actions">
                <a
                  href={PLACEHOLDER_ROUTES.providerJoin}
                  className="btn provider-banner__cta"
                  onClick={(e) =>
                    onNavigate(e, {
                      label: 'الانضمام كمقدم خدمة بيطرية',
                      href: PLACEHOLDER_ROUTES.providerJoin,
                      description:
                        'نموذج تسجيل وانضمام مقدمي الخدمات البيطرية غير متصل بقاعدة بيانات بعد.',
                    })
                  }
                >
                  <span>انضم الآن</span>
                  <ArrowLeft size={18} aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal variant="end" delayMs={160} className="provider-banner__media">
              <img
                src={providerBannerImg}
                alt="فريق من الأطباء والمختصين البيطريين داخل عيادة حديثة"
                className="provider-banner__image"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
