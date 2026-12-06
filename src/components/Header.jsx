import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  PhoneCall,
  Menu,
  X,
  Leaf,
  ChevronRight,
} from 'lucide-react';
import { BRAND, CATEGORIES } from '../data/catalog';
import { formatVND } from '../utils/format';

export default function Header({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectProduct,
  cartCount,
  onOpenCart,
  onOpenConsultation,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navCategories = CATEGORIES.filter((c) => c.id !== 'all');

  const handleCategoryClick = (catId) => {
    onSelectCategory(catId);
    setMobileMenuOpen(false);
    const el = document.getElementById('san-pham');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1B4332]/10 bg-[#FAFAF9]/95 backdrop-blur-md">
      {/* Top medical trust announcement bar */}
      <div className="bg-[#1B4332] text-[#FAFAF9] text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 font-medium tracking-wide">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
            <span>Nhà máy chuẩn GMP — Kiểm định Bộ Y Tế — Giao hàng kiểm tra trước khi thanh toán</span>
          </p>
          <div className="hidden sm:flex items-center gap-4 text-[#FAFAF9]/85">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="hover:text-[#F59E0B] transition-colors underline underline-offset-2 cursor-pointer"
            >
              Đặt lịch Dược sĩ tư vấn miễn phí
            </button>
            <span>•</span>
            <span>Hotline: {BRAND.hotline}</span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-3.5">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 shrink-0 group"
          >
            <div className="w-11 h-11 rounded-xl bg-[#1B4332] flex items-center justify-center shadow-sm border border-[#D97706]/40 group-hover:bg-[#122E22] transition-colors">
              <Leaf className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold tracking-tight text-[#1B4332] leading-none">
                {BRAND.name}
              </div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#D97706] font-semibold mt-0.5">
                Dược Liệu Chuẩn GMP
              </div>
            </div>
          </a>

          {/* Quick Search Bar (Desktop) */}
          <div className="relative flex-1 max-w-md hidden md:block mx-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#1B4332]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm Đông trùng hạ thảo, Cao Tre Nhàu, Xương khớp..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#1B4332]/15 rounded-full focus:outline-none focus:border-[#D97706] focus:ring-2 focus:ring-[#D97706]/15 transition-all placeholder:text-stone-400"
              />
            </div>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-[#1B4332]/10 overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-stone-100 max-h-80 overflow-y-auto">
                    {searchResults.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onMouseDown={() => onSelectProduct(p)}
                        className="w-full flex items-center gap-3 p-3 text-left hover:bg-[#F5F2EB] transition-colors cursor-pointer"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#1B4332] truncate">{p.name}</p>
                          <p className="text-xs text-stone-500">{p.categoryName}</p>
                        </div>
                        <span className="text-sm font-bold text-[#D97706] shrink-0">
                          {formatVND(p.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-sm text-stone-500 text-center">
                    Không tìm thấy sản phẩm khớp với "{searchQuery}".
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Actions: Hotline + Cart + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={`tel:${BRAND.hotlineTel}`}
              className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-[#1B4332]/20 bg-white hover:border-[#D97706] hover:bg-[#FEF3C7]/40 transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-[#1B4332]/10 flex items-center justify-center text-[#1B4332]">
                <PhoneCall className="w-4 h-4" />
              </div>
              <div className="text-left leading-tight">
                <div className="text-[10px] uppercase tracking-wider text-stone-500 font-semibold">
                  Hotline Dược Sĩ
                </div>
                <div className="text-sm font-bold text-[#1B4332]">{BRAND.hotline}</div>
              </div>
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1B4332] hover:bg-[#122E22] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
              aria-label="Mở giỏ hàng"
            >
              <ShoppingBag className="w-4 h-4 text-[#F59E0B]" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#D97706] text-white text-xs font-bold">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2.5 rounded-xl border border-[#1B4332]/15 bg-white text-[#1B4332] cursor-pointer"
              aria-label="Mở menu danh mục"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Category Navigation Bar (4 Main Groups) */}
        <nav className="hidden lg:flex items-center justify-between border-t border-[#1B4332]/10 py-2.5 text-sm">
          <div className="flex items-center gap-2">
            {navCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`px-4 py-1.5 rounded-full font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1B4332] text-white shadow-sm'
                      : 'text-[#1C2420] hover:bg-[#F5F2EB] hover:text-[#1B4332]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-5 text-xs font-medium text-stone-600">
            <a href="#quy-trinh" className="hover:text-[#1B4332] transition-colors">
              Vùng nguyên liệu & GMP
            </a>
            <a href="#chuyen-gia" className="hover:text-[#1B4332] transition-colors">
              Góc chuyên gia
            </a>
          </div>
        </nav>
      </div>

      {/* Mobile Search + Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#1B4332]/10 bg-white px-4 py-4 space-y-4 shadow-lg">
          <div className="relative">
            <Search className="w-4 h-4 text-[#1B4332]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm sản phẩm thảo dược..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAFAF9] border border-[#1B4332]/15 rounded-xl focus:outline-none focus:border-[#D97706]"
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 px-1">
              Danh mục sức khỏe
            </p>
            {navCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.id)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm font-medium bg-[#FAFAF9] hover:bg-[#F5F2EB] text-[#1B4332]"
              >
                <span>{cat.name}</span>
                <ChevronRight className="w-4 h-4 text-[#D97706]" />
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100">
            <a
              href={`tel:${BRAND.hotlineTel}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold"
            >
              <PhoneCall className="w-4 h-4 text-[#F59E0B]" />
              <span>{BRAND.hotline}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="py-2.5 rounded-xl border border-[#D97706] text-[#D97706] text-sm font-semibold"
            >
              Tư vấn liệu trình
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
