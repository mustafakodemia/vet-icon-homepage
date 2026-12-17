import React from 'react';
import { ArrowLeft, BriefcaseMedical } from 'lucide-react';
import providerBannerImg from '../assets/images/provider-banner.jpg';
import { PLACEHOLDER_ROUTES } from '../data/navigation';
import './ProviderBanner.css';

const PROVIDER_ROLES = [
  'أطباء بيطريون',
  'عيادات ومراكز بيطرية',
  'استشارات وتوجيه متخصص',
];

export function ProviderBanner({ onNavigate }) {
  return (
    <section
      id="provider-join"
      className="provider-banner"
      aria-labelledby="provider-banner-heading"
    >
      <div className="container">
        <div className="provider-banner__card">
          <div className="provider-banner__backdrop" aria-hidden="true">
            <img
              src={providerBannerImg}
              alt=""
              className="provider-banner__bg-image"
            />
            <div className="provider-banner__scrim" />
          </div>

          <div className="provider-banner__center">
            <span className="provider-banner__badge">
              <BriefcaseMedical size={16} strokeWidth={2.2} aria-hidden="true" />
              <span>شبكة مقدمي الخدمات البيطرية</span>
            </span>

            <h2 id="provider-banner-heading" className="provider-banner__title">
              انضم كمقدم خدمة بيطرية
            </h2>

            <p className="provider-banner__description">
              هل أنت طبيب بيطري أو تدير عيادة أو مركزاً للرعاية البيطرية؟ انضم إلى
              شبكة فيت آيكون لتقديم خدماتك واستشاراتك والوصول إلى أصحاب الحيوانات والمربين.
            </p>

            <ul className="provider-banner__roles" aria-label="الفئات المستهدفة">
              {PROVIDER_ROLES.map((role) => (
                <li key={role} className="provider-banner__role-chip">
                  {role}
                </li>
              ))}
            </ul>

            <a
              href={PLACEHOLDER_ROUTES.providerJoin}
              className="btn provider-banner__cta"
              onClick={(e) =>
                onNavigate(e, {
                  label: 'انضم كمقدم خدمة بيطرية',
                  href: PLACEHOLDER_ROUTES.providerJoin,
                })
              }
            >
              <span>انضم الآن</span>
              <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
