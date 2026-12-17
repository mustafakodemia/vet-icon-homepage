import React, { useEffect, useState } from 'react';
import { Info, Search, ShoppingCart, Trash2, X } from 'lucide-react';
import { ANIMAL_CATEGORIES, STORE_CATEGORIES } from '../data/categories';
import { PLATFORM_SERVICES } from '../data/services';
import './InteractionModal.css';

export function RoutePlaceholderModal({ routeInfo, onClose, onJumpToSection }) {
  useEffect(() => {
    if (!routeInfo) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [routeInfo, onClose]);

  if (!routeInfo) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="route-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-panel__header">
          <h3 id="route-modal-title" className="modal-panel__title">
            {routeInfo.label}
          </h3>
          <button
            type="button"
            className="modal-panel__close"
            aria-label="إغلاق النافذة"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-panel__body">
          <div className="modal-notice">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>مسار وجهة مؤقت (Placeholder Route)</strong>
              <p>
                {routeInfo.description ||
                  'هذه الوجهة مهيأة للربط مع الصفحات الداخلية والخادم الخلفي (Backend) عند توفر المسارات الفعلية.'}
              </p>
            </div>
          </div>

          <div className="modal-route-box">
            <span className="modal-route-box__label">المسار المخصص:</span>
            <code className="modal-route-box__code" dir="ltr">
              {routeInfo.href}
            </code>
          </div>
        </div>

        <div className="modal-panel__footer">
          {routeInfo.sectionId && (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                onJumpToSection(routeInfo.sectionId);
                onClose();
              }}
            >
              الانتقال إلى القسم في الصفحة الرئيسية
            </button>
          )}
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}

export function CartPreviewModal({ isOpen, items, onRemoveItem, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-panel__header">
          <h3 id="cart-modal-title" className="modal-panel__title">
            <ShoppingCart size={20} aria-hidden="true" />
            <span>سلة التسوق (معاينة واجهة)</span>
          </h3>
          <button
            type="button"
            className="modal-panel__close"
            aria-label="إغلاق سلة التسوق"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-panel__body">
          <div className="modal-notice">
            <Info size={18} aria-hidden="true" />
            <p>
              هذه السلة تعرض تجربة الواجهة فقط باستخدام عناصر تجريبية، وليست متصلة بنظام دفع أو مخزون فعلي بعد.
            </p>
          </div>

          {items.length === 0 ? (
            <p className="cart-empty">
              السلة فارغة حالياً. يمكنك إضافة أي عنصر متاح من قسم «وصل حديثاً» لتجربة التفاعل.
            </p>
          ) : (
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-list__item">
                  <div>
                    <p className="cart-list__name">{item.name}</p>
                    <span className="cart-list__meta">
                      {item.category} • الكمية: {item.quantity}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="cart-list__remove"
                    aria-label={`إزالة ${item.name}`}
                    onClick={() => onRemoveItem(item.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="modal-panel__footer">
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}

export function SearchPreviewModal({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const searchableItems = [
    ...PLATFORM_SERVICES.map((s) => ({ label: s.title, type: 'خدمة', href: s.href })),
    ...STORE_CATEGORIES.map((c) => ({ label: c.name, type: 'قسم متجر', href: c.href })),
    ...ANIMAL_CATEGORIES.map((a) => ({ label: a.name, type: 'فئة حيوان', href: a.href })),
  ];

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? searchableItems.filter((item) => item.label.toLowerCase().includes(normalized))
    : searchableItems.slice(0, 6);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-panel__header">
          <h3 id="search-modal-title" className="modal-panel__title">
            <Search size={20} aria-hidden="true" />
            <span>البحث السريع في المنصة</span>
          </h3>
          <button
            type="button"
            className="modal-panel__close"
            aria-label="إغلاق البحث"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-panel__body">
          <label htmlFor="vet-search-input" className="sr-only">
            ابحث في الخدمات والأقسام
          </label>
          <input
            id="vet-search-input"
            type="search"
            className="search-input"
            placeholder="ابحث عن خدمة، فئة حيوان، أو قسم في المتجر..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />

          <ul className="search-results">
            {matches.length === 0 ? (
              <li className="search-results__empty">
                لا توجد نتائج مطابقة ضمن أقسام الصفحة الرئيسية الحالية.
              </li>
            ) : (
              matches.map((item) => (
                <li key={`${item.type}-${item.label}`}>
                  <a
                    href={item.href}
                    className="search-results__item"
                    onClick={(e) => {
                      onClose();
                      onNavigate(e, { label: item.label, href: item.href });
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="search-results__type">{item.type}</span>
                  </a>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
