import React from 'react';
import { ArrowLeft, GraduationCap } from 'lucide-react';
import academyBannerImg from '../assets/images/academy-banner.jpg';
import { PLACEHOLDER_ROUTES } from '../data/navigation';
import { Reveal } from './Reveal';
import './AcademyBanner.css';

export function AcademyBanner({ onNavigate }) {
  return (
    <section
      id="academy-banner"
      className="academy-banner"
      aria-labelledby="academy-banner-heading"
    >
      <div className="container">
        <Reveal variant="scale">
          <div className="academy-banner__card">
            <Reveal variant="start" delayMs={100} className="academy-banner__content">
              <span className="academy-banner__eyebrow">
                <GraduationCap size={17} aria-hidden="true" />
                <span>الأكاديمية البيطرية</span>
              </span>

              <h2 id="academy-banner-heading" className="academy-banner__title">
                تعلّم مع الأكاديمية البيطرية
              </h2>

              <p className="academy-banner__description">
                دورات تدريبية متخصصة ومحتوى تعليمي موجه للأطباء البيطريين والمهتمين بتطوير معارفهم في المجال البيطري.
              </p>

              <div className="academy-banner__actions">
                <a
                  href={PLACEHOLDER_ROUTES.courses}
                  className="btn btn--primary academy-banner__cta"
                  onClick={(e) =>
                    onNavigate(e, {
                      label: 'الأكاديمية البيطرية — استكشف الدورات',
                      href: PLACEHOLDER_ROUTES.courses,
                      description:
                        'صفحة الدورات والتسجيل في الأكاديمية غير متصلة بنظام تعليمي خلفي (LMS) حالياً.',
                    })
                  }
                >
                  <span>استكشف الدورات</span>
                  <ArrowLeft size={18} aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal variant="end" delayMs={160} className="academy-banner__media">
              <img
                src={academyBannerImg}
                alt="محاضر بيطري يشرح مادة تعليمية لمتدربين في بيئة أكاديمية حديثة"
                className="academy-banner__image"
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
