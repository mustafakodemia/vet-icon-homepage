import React, { useEffect, useState } from 'react';
import { LogIn, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { HEADER_NAV_LINKS, PLACEHOLDER_ROUTES } from '../data/navigation';
import { VetIconLogo } from './VetIconLogo';
import './Header.css';

export function Header({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onNavigate,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleLinkClick = (e, link) => {
    setIsMobileMenuOpen(false);
    if (link.id === 'home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onNavigate(e, {
      label: link.label,
      href: link.href,
      sectionId: link.sectionId,
    });
  };

  return (
    <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          href={PLACEHOLDER_ROUTES.home}
          className="site-header__brand"
          aria-label="فيت آيكون — الصفحة الرئيسية"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <VetIconLogo />
        </a>

        <nav className="site-header__nav" aria-label="التنقل الرئيسي">
          <ul className="site-header__nav-list">
            {HEADER_NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="site-header__nav-link"
                  onClick={(e) => handleLinkClick(e, link)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__icon-btn"
            aria-label="البحث في المنصة"
            onClick={onOpenSearch}
          >
            <Search size={20} strokeWidth={2} />
          </button>

          <button
            type="button"
            className="site-header__icon-btn site-header__cart-btn"
            aria-label={`سلة التسوق (${cartCount} عناصر)`}
            onClick={onOpenCart}
          >
            <ShoppingCart size={20} strokeWidth={2} />
            <span
              key={cartCount}
              className={`site-header__cart-badge ${cartCount > 0 ? 'is-popping' : ''}`}
              aria-hidden="true"
            >
              {cartCount}
            </span>
          </button>

          <a
            href={PLACEHOLDER_ROUTES.login}
            className="btn btn--primary site-header__login-btn"
            onClick={(e) =>
              onNavigate(e, {
                label: 'تسجيل الدخول',
                href: PLACEHOLDER_ROUTES.login,
                description:
                  'صفحة تسجيل الدخول وإدارة الحساب غير متصلة بخادم مصادقة (Backend) حالياً.',
              })
            }
          >
            <LogIn size={17} strokeWidth={2.2} />
            <span>تسجيل الدخول</span>
          </a>

          <button
            type="button"
            className="site-header__menu-toggle"
            aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${isMobileMenuOpen ? 'mobile-drawer--open' : ''}`}
        hidden={!isMobileMenuOpen}
      >
        <div className="container mobile-drawer__content">
          <nav aria-label="قائمة الجوال">
            <ul className="mobile-drawer__list">
              {HEADER_NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="mobile-drawer__link"
                    onClick={(e) => handleLinkClick(e, link)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href={PLACEHOLDER_ROUTES.login}
              className="btn btn--primary mobile-drawer__login"
              onClick={(e) => {
                setIsMobileMenuOpen(false);
                onNavigate(e, {
                  label: 'تسجيل الدخول',
                  href: PLACEHOLDER_ROUTES.login,
                  description:
                    'صفحة تسجيل الدخول وإدارة الحساب غير متصلة بخادم مصادقة (Backend) حالياً.',
                });
              }}
            >
              <LogIn size={18} />
              <span>تسجيل الدخول</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
