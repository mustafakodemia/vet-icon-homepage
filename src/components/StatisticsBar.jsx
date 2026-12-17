import React, { useEffect, useRef, useState } from 'react';
import { Award, Building2, ShoppingBag, Stethoscope, Users } from 'lucide-react';
import './StatisticsBar.css';

const STAT_ICONS = {
  Users,
  Stethoscope,
  ShoppingBag,
  Building2,
  Award,
};

function CountUpNumber({ target, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);
  const ref = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplayValue(target);
      return undefined;
    }

    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(target * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="stats-bar__value">
      {displayValue.toLocaleString('ar-SA')}
      {suffix}
    </span>
  );
}

/**
 * Section 4: Statistics Bar
 * Renders strictly when verified statistics are provided.
 * If `items` is empty or omitted, this section is omitted per data integrity rules.
 */
export function StatisticsBar({ items = [] }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="stats-bar" aria-label="إحصائيات المنصة">
      <div className="container">
        <div className="stats-bar__grid">
          {items.map((item) => {
            const Icon = STAT_ICONS[item.iconName] || Award;
            return (
              <div key={item.id} className="stats-bar__item">
                <span className="stats-bar__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2} />
                </span>
                <div className="stats-bar__meta">
                  <CountUpNumber target={item.value} suffix={item.suffix || ''} />
                  <span className="stats-bar__label">{item.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
