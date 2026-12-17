import React, { useCallback, useState } from 'react';
import { AcademyBanner } from './components/AcademyBanner';
import { AnimalCategories } from './components/AnimalCategories';
import { BestSellers } from './components/BestSellers';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import {
  CartPreviewModal,
  RoutePlaceholderModal,
  SearchPreviewModal,
} from './components/InteractionModal';
import { MainServices } from './components/MainServices';
import { NewArrivals } from './components/NewArrivals';
import { ProviderBanner } from './components/ProviderBanner';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServicesOverview } from './components/ServicesOverview';
import { StatisticsBar } from './components/StatisticsBar';
import { StoreCategories } from './components/StoreCategories';
import {
  BEST_SELLERS_PRODUCTS,
  VERIFIED_STATISTICS,
} from './data/products';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [pendingRoute, setPendingRoute] = useState(null);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigate = useCallback((event, routeInfo) => {
    event.preventDefault();
    setPendingRoute(routeInfo);
  }, []);

  const handleJumpToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddToCart = useCallback((product) => {
    if (!product.inStock) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const handleRemoveFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  return (
    <div id="top" className="app-shell">
      <ScrollProgressBar />
      <a href="#main-content" className="skip-link">
        تخطي إلى المحتوى الرئيسي
      </a>

      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        <HeroSlider onNavigate={handleNavigate} />

        {/* Rendered strictly if verified statistics exist */}
        <StatisticsBar items={VERIFIED_STATISTICS} />

        <MainServices onNavigate={handleNavigate} />

        <NewArrivals
          onAddToCart={handleAddToCart}
          onNavigate={handleNavigate}
        />

        <ServicesOverview onNavigate={handleNavigate} />

        <AnimalCategories onNavigate={handleNavigate} />

        <StoreCategories onNavigate={handleNavigate} />

        {/* Rendered strictly if real sales data exists */}
        <BestSellers
          products={BEST_SELLERS_PRODUCTS}
          onAddToCart={handleAddToCart}
          onNavigate={handleNavigate}
        />

        <AcademyBanner onNavigate={handleNavigate} />

        <ProviderBanner onNavigate={handleNavigate} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <RoutePlaceholderModal
        routeInfo={pendingRoute}
        onClose={() => setPendingRoute(null)}
        onJumpToSection={handleJumpToSection}
      />

      <CartPreviewModal
        isOpen={isCartOpen}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onClose={() => setIsCartOpen(false)}
      />

      <SearchPreviewModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
