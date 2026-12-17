import React from 'react';
import { ArrowLeft, BookOpen, GraduationCap, Stethoscope } from 'lucide-react';
import academyBannerImg from '../assets/images/academy-banner.jpg';
import { PLACEHOLDER_ROUTES } from '../data/navigation';
import { Reveal } from './Reveal';
import './AcademyBanner.css';

const ACADEMY_PILLARS = [
  {
    id: 'vets',
    icon: GraduationCap,
    text: 'مسارات تعليمية منظمة للأطباء البيطريين وطلبة التخصص',
  },
  {
    id: 'owners',
    icon: BookOpen,
    text: 'محتوى معرفي مبسّط لمربي الحيوانات الأليفة والثروة الحيوانية',
  },
  {
    id: 'practical',
    icon: Stethoscope,
    text: 'تركيز على الجوانب العملية وأساسيات الوقاية والرعاية السليمة',
  },
];

export function AcademyBanner({ onNavigate }) {
  return (
    <section
      id="academy"
      className="academy-banner"
      aria-labelledby="academy-banner-heading"
    >
      <div className="container academy-banner__layout">
        <Reveal variant="up" className="academy-banner__media-col">
          <div className="academy-banner__frame">
            <img
              src={academyBannerImg}
              alt="الأكاديمية البيطرية في فيت آيكون للتعليم والتطوير البيطري"
              className="academy-banner__image"
            />
            <div className="academy-banner__floating-tag">
              <GraduationCap size={18} strokeWidth={2.2} aria-hidden="true" />
              <span>التعلم والتطوير البيطري</span>
            </div>
          </div>
        </Reveal>

        <Reveal variant="up" delayMs={60} className="academy-banner__content">
          <span className="academy-banner__eyebrow">
            الأكاديمية البيطرية
          </span>

          <h2 id="academy-banner-heading" className="academy-banner__title">
            تعلّم مع الأكاديمية البيطرية
          </h2>

          <p className="academy-banner__description">
            منصة معرفية متكاملة تقدّم دورات علمية وتطبيقية للأطباء البيطريين
            ومربي الحيوانات لتعزيز المهارات العملية وفهم أساسيات الرعاية السليمة.
          </p>

          <ul className="academy-banner__pillars">
            {ACADEMY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li key={pillar.id} className="academy-banner__pillar">
                  <span className="academy-banner__pillar-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2.1} />
                  </span>
                  <span className="academy-banner__pillar-text">{pillar.text}</span>
                </li>
              );
            })}
          </ul>

          <div className="academy-banner__actions">
            <a
              href={PLACEHOLDER_ROUTES.courses}
              className="btn btn--primary academy-banner__cta"
              onClick={(e) =>
                onNavigate(e, {
                  label: 'الأكاديمية البيطرية',
                  href: PLACEHOLDER_ROUTES.courses,
                })
              }
            >
              <span>استكشف الدورات</span>
              <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
