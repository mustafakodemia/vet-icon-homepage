import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/heroSlides';
import './HeroSlider.css';

const AUTOPLAY_INTERVAL_MS = 4500;
const SWIPE_THRESHOLD_PX = 40;

export function HeroSlider({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [scrollParallax, setScrollParallax] = useState(0);

  const pointerStartX = useRef(null);
  const pointerStartY = useRef(null);
  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Subtle scroll-linked parallax effect on hero media/atmosphere
  useEffect(() => {
    if (prefersReducedMotion) {
      setScrollParallax(0);
      return undefined;
    }

    let rafId = null;
    const updateParallax = () => {
      rafId = null;
      const clamped = Math.min(window.scrollY, 640);
      setScrollParallax(clamped);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  const isAutoplayActive = !isUserPaused && !isDragging && !prefersReducedMotion;

  // Automatic slide advancement
  useEffect(() => {
    if (!isAutoplayActive) return undefined;

    const timer = window.setInterval(goToNext, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoplayActive, goToNext, activeIndex]);

  const handlePointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
    setIsDragging(true);
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) {
      setIsDragging(false);
      return;
    }

    const deltaX = e.clientX - pointerStartX.current;
    const deltaY = e.clientY - pointerStartY.current;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      // RTL: dragging right-to-left (negative deltaX) advances to Next slide
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }

    pointerStartX.current = null;
    pointerStartY.current = null;
    setIsDragging(false);
  };

  const handlePointerCancel = () => {
    pointerStartX.current = null;
    pointerStartY.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToPrev();
    }
  };

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="أبرز خدمات فيت آيكون"
      onKeyDown={handleKeyDown}
    >
      <div
        className={`hero-slider__frame ${isDragging ? 'is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {/* Decorative ambient glow with scroll parallax */}
        <div
          className="hero-slider__bg-glow"
          aria-hidden="true"
          style={{
            transform: `translate3d(0, ${scrollParallax * 0.14}px, 0)`,
          }}
        />

        {/* Full-Width Slides Viewport */}
        <div className="hero-slider__viewport" aria-live="polite">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const isPrevious =
              index === (activeIndex - 1 + totalSlides) % totalSlides;

            return (
              <article
                key={slide.id}
                className={[
                  'hero-slide',
                  `hero-slide--${slide.accentTheme}`,
                  isActive ? 'is-active' : '',
                  isPrevious && !isActive ? 'is-prev' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-hidden={!isActive}
                aria-roledescription="slide"
                aria-label={`شريحة ${index + 1} من ${totalSlides}: ${slide.badge}`}
              >
                {/* Full-bleed edge-to-edge background visual on desktop */}
                <div
                  className="hero-slide__media-bleed"
                  style={{
                    transform: `translate3d(0, ${scrollParallax * 0.09}px, 0)`,
                  }}
                >
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    className="hero-slide__image"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                  />
                  <div className="hero-slide__scrim" aria-hidden="true" />
                </div>

                {/* Inner content stays aligned cleanly with page grid */}
                <div className="container hero-slide__container">
                  <div className="hero-slide__content">
                    <span className="hero-slide__badge">
                      <Sparkles size={15} strokeWidth={2.2} aria-hidden="true" />
                      <span>{slide.badge}</span>
                    </span>

                    {index === 0 ? (
                      <h1 className="hero-slide__title">{slide.headline}</h1>
                    ) : (
                      <h2 className="hero-slide__title">{slide.headline}</h2>
                    )}

                    <p className="hero-slide__description">{slide.description}</p>

                    <div className="hero-slide__actions">
                      <a
                        href={slide.ctaHref}
                        tabIndex={isActive ? 0 : -1}
                        className="btn btn--primary hero-slide__cta"
                        onClick={(e) =>
                          onNavigate(e, {
                            label: `${slide.badge} — ${slide.ctaLabel}`,
                            href: slide.ctaHref,
                            sectionId: slide.fallbackSectionId,
                          })
                        }
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Controls Bar aligned inside container over full-width hero */}
        <div className="hero-slider__controls-wrap">
          <div className="container hero-slider__controls">
            <div className="hero-slider__arrows">
              <button
                type="button"
                className="hero-slider__arrow-btn"
                aria-label="الشريحة السابقة"
                onClick={goToPrev}
              >
                <ChevronRight size={20} strokeWidth={2.3} />
              </button>
              <button
                type="button"
                className="hero-slider__arrow-btn"
                aria-label="الشريحة التالية"
                onClick={goToNext}
              >
                <ChevronLeft size={20} strokeWidth={2.3} />
              </button>
              <button
                type="button"
                className="hero-slider__arrow-btn hero-slider__pause-btn"
                aria-label={isUserPaused ? 'تشغيل العرض التلقائي' : 'إيقاف العرض التلقائي'}
                aria-pressed={isUserPaused}
                onClick={() => setIsUserPaused((prev) => !prev)}
              >
                {isUserPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            </div>

            <div className="hero-slider__dots" role="tablist" aria-label="اختيار شريحة العرض">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`الانتقال إلى ${slide.badge}`}
                    className={`hero-slider__dot ${isActive ? 'is-active' : ''}`}
                    onClick={() => goToSlide(index)}
                  >
                    {isActive && isAutoplayActive && (
                      <span
                        key={`progress-${activeIndex}`}
                        className="hero-slider__dot-progress"
                        style={{ animationDuration: `${AUTOPLAY_INTERVAL_MS}ms` }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="hero-slider__dot-label">{slide.badge}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-width bottom live autoplay progress bar */}
        {isAutoplayActive && (
          <div className="hero-slider__progress-track" aria-hidden="true">
            <div
              key={`bar-${activeIndex}`}
              className="hero-slider__progress-fill"
              style={{ animationDuration: `${AUTOPLAY_INTERVAL_MS}ms` }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
