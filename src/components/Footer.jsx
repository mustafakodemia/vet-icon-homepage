import React from 'react';
import {
  FOOTER_IMPORTANT_LINKS,
  FOOTER_SERVICE_LINKS,
} from '../data/navigation';
import { Reveal } from './Reveal';
import { VetIconLogo } from './VetIconLogo';
import './Footer.css';

export function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <Reveal variant="up" delayMs={0} className="site-footer__brand-col">
            <VetIconLogo variant="light" />
            <p className="site-footer__desc">
              منصة فيت آيكون البيطرية المتكاملة: متجر بيطري متخصص، استشارات بيطرية موثوقة، وأكاديمية للتعلم والتطوير في المجال البيطري.
            </p>
          </Reveal>

          <Reveal variant="up" delayMs={80} className="site-footer__col">
            <h3 className="site-footer__heading">الخدمات</h3>
            <ul className="site-footer__list">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="site-footer__link"
                    onClick={(e) =>
                      onNavigate(e, {
                        label: link.label,
                        href: link.href,
                      })
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="up" delayMs={160} className="site-footer__col">
            <h3 className="site-footer__heading">روابط مهمة</h3>
            <ul className="site-footer__list">
              {FOOTER_IMPORTANT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="site-footer__link"
                    onClick={(e) =>
                      onNavigate(e, {
                        label: link.label,
                        href: link.href,
                      })
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="up" delayMs={160} className="site-footer__col site-footer__col--notice">
            <h3 className="site-footer__heading">حالة الربط والتكامل</h3>
            <p className="site-footer__notice">
              روابط الصفحات الداخلية وحسابات التواصل الاجتماعي بانتظار تزويد الروابط الفعلية وربط واجهات البرمجة الخلفية (APIs) للمتجر والحجوزات.
            </p>
          </Reveal>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {currentYear} فيت آيكون (Vet Icon). جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
