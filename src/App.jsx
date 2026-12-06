import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS, PURCHASE_TIERS } from './data/catalog';
import { fetchProducts } from './services/api';
import Header from './components/Header';
import HeroAndTrust from './components/HeroAndTrust';
import FeaturedAndCatalog from './components/FeaturedAndCatalog';
import OriginAndExperts from './components/OriginAndExperts';
import ProductDetailModal from './components/ProductDetailModal';
import CartCheckoutDrawer from './components/CartCheckoutDrawer';
import ConsultationModal from './components/ConsultationModal';
import FooterAndFloating from './components/FooterAndFloating';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Pre-seed or start clean; let's start clean with easy 1-click add
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState(PRODUCTS);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((dbProducts) => {
        if (active && Array.isArray(dbProducts) && dbProducts.length > 0) {
          setProducts(dbProducts);
        }
      })
      .catch(() => {
        // Fallback silently to bundled catalog when running static preview without API
      });
    return () => {
      active = false;
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCategory = activeCategory === 'all' || p.categoryId === activeCategory;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.count, 0),
    [cartItems]
  );

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2600);
  };

  const handleAddToCart = (product, tier = PURCHASE_TIERS[0], openDrawer = true) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.tier.id === tier.id
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], count: next[idx].count + 1 };
        return next;
      }
      return [...prev, { product, tier, count: 1 }];
    });
    if (openDrawer) {
      setCartOpen(true);
    } else {
      showToast(`Đã thêm "${product.name}" (${tier.label}) vào giỏ hàng`);
    }
  };

  const handleUpdateQty = (productId, tierId, nextCount) => {
    if (nextCount <= 0) {
      handleRemoveItem(productId, tierId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.tier.id === tierId
          ? { ...item, count: nextCount }
          : item
      )
    );
  };

  const handleRemoveItem = (productId, tierId) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.tier.id === tierId))
    );
  };

  const handleExploreProducts = () => {
    const el = document.getElementById('san-pham');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#1C2420]">
      <Header
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onSelectProduct={(p) => setSelectedProduct(p)}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenConsultation={() => setConsultOpen(true)}
      />

      <main className="flex-1">
        <HeroAndTrust
          onExploreProducts={handleExploreProducts}
          onOpenConsultation={() => setConsultOpen(true)}
        />

        <FeaturedAndCatalog
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          products={filteredProducts}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onQuickAdd={(product, tier) => handleAddToCart(product, tier, false)}
        />

        <OriginAndExperts onOpenConsultation={() => setConsultOpen(true)} />
      </main>

      <FooterAndFloating onSelectCategory={setActiveCategory} products={products} />

      {/* Product Detail Modal with 5 Tabs + Combo Selector */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, tier) => handleAddToCart(product, tier, true)}
      />

      {/* Slide-over Cart & One-Page Checkout */}
      <CartCheckoutDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Regimen Consultation Modal */}
      <ConsultationModal
        isOpen={consultOpen}
        onClose={() => setConsultOpen(false)}
      />

      {/* Quick Add Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#1B4332] text-white text-xs sm:text-sm font-semibold shadow-xl border border-[#F59E0B]/40 flex items-center gap-3">
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage('');
              setCartOpen(true);
            }}
            className="text-[#F59E0B] underline cursor-pointer"
          >
            Xem giỏ hàng
          </button>
        </div>
      )}
    </div>
  );
}
