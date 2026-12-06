import React from 'react';
import {
  CheckCircle2,
  ArrowUpRight,
  Star,
  Sparkles,
  ShoppingBag,
  Eye,
  Gift,
} from 'lucide-react';
import {
  CATEGORIES,
  FEATURED_LINES,
  PURCHASE_TIERS,
} from '../data/catalog';
import { formatVND, calculateTierPrice } from '../utils/format';

export default function FeaturedAndCatalog({
  activeCategory,
  onSelectCategory,
  products,
  searchQuery,
  onClearSearch,
  onSelectProduct,
  onQuickAdd,
}) {
  const comboTier = PURCHASE_TIERS[1]; // Combo 3 boxes (12% off)

  const handleFeaturedClick = (categoryId) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('san-pham');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Section: 3 Core Product Lines Showcase */}
      <section className="py-16 sm:py-20 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
                <Sparkles className="w-4 h-4" />
                <span>3 Dòng Sản Phẩm Chủ Lực</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-2">
                Giải pháp sức khỏe toàn diện từ thảo dược Việt
              </h2>
            </div>
            <p className="text-sm sm:text-base text-stone-600 max-w-md">
              Mỗi dòng sản phẩm được nghiên cứu chuyên biệt theo thể trạng người Việt trung niên và
              cao tuổi, dễ hấp thu và minh bạch hàm lượng dược chất.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {FEATURED_LINES.map((line) => (
              <div
                key={line.id}
                className="group flex flex-col bg-white rounded-3xl border border-[#1B4332]/10 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#D97706]/40 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F2EB]">
                  <img
                    src={line.image}
                    alt={line.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#1B4332]/90 text-[#FEF3C7] text-xs font-semibold backdrop-blur-sm">
                      {line.badge}
                    </span>
                  </div>
                </div>

                <div className="flex-1 p-6 sm:p-7 flex flex-col">
                  <h3 className="font-display text-2xl font-bold text-[#1B4332] leading-snug">
                    {line.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#D97706] mt-1.5">{line.subtitle}</p>
                  <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                    {line.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-stone-100 pt-4">
                    {line.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#1C2420]">
                        <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleFeaturedClick(line.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F5F2EB] group-hover:bg-[#1B4332] text-[#1B4332] group-hover:text-white font-semibold text-sm transition-colors cursor-pointer"
                    >
                      <span>{line.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Complete 4-Group Product Catalog */}
      <section id="san-pham" className="py-16 sm:py-20 bg-[#F5F2EB]/60 border-y border-[#1B4332]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
              Danh mục chuẩn công bố Bộ Y Tế
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-2">
              Sản phẩm bảo vệ sức khỏe Linh Dược Việt
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-2.5">
              Chọn mua lẻ trải nghiệm hoặc chọn Combo Liệu trình 3 hộp / Hộp Quà Biếu để nhận chiết
              khấu tự động lên đến 15%.
            </p>
          </div>

          {/* 4-Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1B4332] text-white shadow-md shadow-[#1B4332]/20'
                      : 'bg-white text-[#1C2420] border border-[#1B4332]/15 hover:border-[#D97706] hover:text-[#1B4332]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Active search notice */}
          {searchQuery.trim() !== '' && (
            <div className="flex items-center justify-between max-w-xl mx-auto mb-8 px-4 py-2.5 rounded-xl bg-white border border-[#D97706]/30 text-sm">
              <span>
                Kết quả tìm kiếm cho: <strong className="text-[#1B4332]">"{searchQuery}"</strong> (
                {products.length} sản phẩm)
              </span>
              <button
                type="button"
                onClick={onClearSearch}
                className="text-xs font-semibold text-[#D97706] hover:underline cursor-pointer"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}

          {/* Product Grid */}
          {products.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-[#1B4332]/10">
              <p className="text-stone-600 font-medium">
                Hiện chưa có sản phẩm phù hợp với từ khóa tìm kiếm của quý khách.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClearSearch();
                  onSelectCategory('all');
                }}
                className="mt-4 px-5 py-2.5 rounded-full bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
              >
                Xem tất cả 8 sản phẩm
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => {
                const comboInfo = calculateTierPrice(product.price, comboTier);
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col bg-white rounded-2xl border border-[#1B4332]/10 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#D97706]/50 transition-all duration-300"
                  >
                    {/* Image */}
                    <div
                      onClick={() => onSelectProduct(product)}
                      className="relative aspect-square bg-[#FAFAF9] overflow-hidden cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#1B4332]/90 text-[#FEF3C7] text-[11px] font-semibold backdrop-blur-sm">
                          {product.badge}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3">
                        <span className="px-2.5 py-1 rounded-lg bg-white/95 text-[#1B4332] text-[11px] font-semibold shadow-sm border border-[#1B4332]/10">
                          {product.regNumber}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 flex flex-col">
                      <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                        <span className="font-medium text-[#D97706]">{product.categoryName}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#1C2420]">
                          <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                          {product.rating} ({product.reviewCount})
                        </span>
                      </div>

                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="font-display text-xl font-bold text-[#1B4332] leading-snug hover:text-[#D97706] transition-colors cursor-pointer line-clamp-2"
                      >
                        {product.name}
                      </h3>

                      <p className="text-xs text-stone-600 mt-2 leading-relaxed line-clamp-2">
                        {product.shortDesc}
                      </p>

                      <div className="mt-3 text-xs text-stone-500 font-medium">
                        Quy cách: <span className="text-[#1C2420]">{product.unit}</span>
                      </div>

                      {/* Price & Combo Hint */}
                      <div className="mt-4 pt-3 border-t border-stone-100">
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-bold text-[#1B4332]">
                            {formatVND(product.price)}
                          </span>
                          <span className="text-xs text-stone-400 line-through">
                            {formatVND(product.originalPrice)}
                          </span>
                        </div>
                        <div className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#B45309] bg-[#FEF3C7]/70 px-2.5 py-1 rounded-lg">
                          <Gift className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            Combo 3 hộp chỉ {formatVND(comboInfo.perBoxPrice)}/hộp (-12%)
                          </span>
                        </div>
                      </div>

                      {/* Buttons */}
                      <div className="mt-4 grid grid-cols-5 gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="col-span-2 inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-[#1B4332]/20 text-[#1B4332] hover:bg-[#F5F2EB] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Chi tiết</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(product, PURCHASE_TIERS[0])}
                          className="col-span-3 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1B4332] hover:bg-[#122E22] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-[#F59E0B]" />
                          <span>Thêm giỏ hàng</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
