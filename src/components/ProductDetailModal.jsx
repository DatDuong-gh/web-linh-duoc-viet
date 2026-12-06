import React, { useState } from 'react';
import {
  X,
  Star,
  CheckCircle2,
  ShieldCheck,
  Gift,
  ShoppingBag,
  Sparkles,
  FlaskConical,
  HeartPulse,
  Users,
  CalendarClock,
  MessageSquareQuote,
} from 'lucide-react';
import { PURCHASE_TIERS } from '../data/catalog';
import { formatVND, calculateTierPrice } from '../utils/format';

const TABS = [
  { id: 'ingredients', label: 'Thành phần dược liệu', icon: FlaskConical },
  { id: 'benefits', label: 'Công dụng chính', icon: HeartPulse },
  { id: 'targets', label: 'Đối tượng khuyên dùng', icon: Users },
  { id: 'dosage', label: 'Hướng dẫn liệu trình', icon: CalendarClock },
  { id: 'reviews', label: 'Đánh giá thực tế', icon: MessageSquareQuote },
];

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [selectedTierId, setSelectedTierId] = useState('combo3');
  const [activeTab, setActiveTab] = useState('ingredients');

  if (!product) return null;

  const selectedTier =
    PURCHASE_TIERS.find((t) => t.id === selectedTierId) || PURCHASE_TIERS[0];
  const priceSummary = calculateTierPrice(product.price, selectedTier);

  const handleAdd = () => {
    onAddToCart(product, selectedTier);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#FAFAF9] rounded-3xl shadow-2xl border border-[#1B4332]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Close Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-4 bg-[#FAFAF9]/95 backdrop-blur-md border-b border-[#1B4332]/10">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1B4332]">
            <ShieldCheck className="w-4 h-4 text-[#D97706]" />
            <span>{product.regNumber} • Mã SP: {product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white border border-[#1B4332]/15 hover:bg-[#1B4332] hover:text-white flex items-center justify-center text-[#1B4332] transition-colors cursor-pointer"
            aria-label="Đóng chi tiết sản phẩm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-8">
          {/* Top Split: Product Visual + Combo Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8">
            {/* Image & Key Medical Highlights */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-[#1B4332]/10 shadow-sm">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1B4332]/90 text-[#FEF3C7] text-xs font-semibold">
                  {product.badge}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#1B4332]/10 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                  Điểm nổi bật chuẩn y khoa
                </p>
                {product.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2 text-xs sm:text-sm text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info & Combo / Gift Box Selector */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-[#1B4332]/10 text-[#1B4332] font-semibold">
                  {product.categoryName}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#1C2420]">
                  <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  {product.rating} / 5 ({product.reviewCount} đánh giá thực tế)
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B4332] mt-3 leading-snug">
                {product.name}
              </h2>

              <p className="text-sm text-stone-600 mt-2.5 leading-relaxed">
                {product.shortDesc}
              </p>

              <div className="mt-3 text-xs sm:text-sm text-stone-500">
                Quy cách đóng gói: <strong className="text-[#1C2420]">{product.unit}</strong>
              </div>

              {/* Combo / Regimen Selection */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-[#1B4332] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#D97706]" />
                    Chọn gói mua hoặc Combo Liệu trình (Chiết khấu tự động)
                  </span>
                </div>

                <div className="space-y-2.5">
                  {PURCHASE_TIERS.map((tier) => {
                    const calc = calculateTierPrice(product.price, tier);
                    const isSelected = tier.id === selectedTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#D97706] bg-white shadow-md'
                            : 'border-[#1B4332]/12 bg-white/70 hover:border-[#1B4332]/30'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                isSelected ? 'border-[#D97706]' : 'border-stone-300'
                              }`}
                            >
                              {isSelected && (
                                <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                              )}
                            </span>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-sm font-bold text-[#1B4332]">
                                  {tier.label}
                                </span>
                                {tier.recommended && (
                                  <span className="px-2 py-0.5 rounded-full bg-[#D97706] text-white text-[10px] font-bold uppercase">
                                    Khuyên dùng
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-stone-500 mt-0.5">{tier.sublabel}</p>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-base sm:text-lg font-bold text-[#1B4332]">
                              {formatVND(calc.finalPrice)}
                            </div>
                            {calc.discountAmount > 0 && (
                              <div className="text-xs text-emerald-700 font-semibold">
                                Tiết kiệm {formatVND(calc.discountAmount)}
                              </div>
                            )}
                          </div>
                        </div>

                        {tier.giftNote && (
                          <div className="mt-2.5 pt-2 border-t border-stone-100 flex items-center gap-1.5 text-xs font-medium text-[#B45309]">
                            <Gift className="w-3.5 h-3.5 shrink-0" />
                            <span>{tier.giftNote}</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Summary & CTA */}
              <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#1B4332] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#FEF3C7]/85">
                    Tổng thanh toán ({selectedTier.label}):
                  </div>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="text-2xl font-bold text-[#F59E0B]">
                      {formatVND(priceSummary.finalPrice)}
                    </span>
                    {priceSummary.discountAmount > 0 && (
                      <span className="text-xs text-white/60 line-through">
                        {formatVND(priceSummary.rawTotal)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-sm shadow-lg transition-colors cursor-pointer shrink-0"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Thêm vào giỏ & Đặt hàng</span>
                </button>
              </div>
            </div>
          </div>

          {/* 5 Deep Medical Tabs */}
          <div className="bg-white rounded-3xl border border-[#1B4332]/10 overflow-hidden shadow-sm">
            <div className="flex overflow-x-auto border-b border-[#1B4332]/10 bg-[#F5F2EB]/60 px-2 sm:px-4 pt-2 gap-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-t-xl border-b-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#1B4332] border-[#D97706]'
                        : 'text-stone-600 border-transparent hover:text-[#1B4332]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-[#D97706]' : 'text-stone-400'}`} />
                    <span>{tab.label}</span>
                    {tab.id === 'reviews' && (
                      <span className="px-1.5 py-0.5 rounded-full bg-[#1B4332]/10 text-[#1B4332] text-[11px]">
                        {product.reviews.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-5 sm:p-7">
              {activeTab === 'ingredients' && (
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1B4332] mb-4">
                    Bảng thành phần dược liệu chuẩn hóa
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
                          <th className="py-3 pr-4">Thành phần thảo dược</th>
                          <th className="py-3 px-4">Hàm lượng</th>
                          <th className="py-3 pl-4">Chuẩn hóa & Vai trò</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {product.ingredients.map((ing) => (
                          <tr key={ing.name}>
                            <td className="py-3.5 pr-4 font-semibold text-[#1B4332]">{ing.name}</td>
                            <td className="py-3.5 px-4 font-bold text-[#D97706] whitespace-nowrap">
                              {ing.amount}
                            </td>
                            <td className="py-3.5 pl-4 text-stone-600">{ing.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'benefits' && (
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold text-[#1B4332] mb-3">
                    Công dụng hỗ trợ sức khỏe chính
                  </h3>
                  {product.benefits.map((b) => (
                    <div
                      key={b}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAFAF9] border border-[#1B4332]/10"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
                      <p className="text-sm text-[#1C2420] leading-relaxed">{b}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'targets' && (
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold text-[#1B4332] mb-3">
                    Đối tượng khuyên dùng
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.targetUsers.map((u) => (
                      <div
                        key={u}
                        className="flex items-start gap-2.5 p-4 rounded-xl bg-[#F5F2EB]/60 border border-[#1B4332]/10 text-sm text-[#1C2420]"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#D97706] mt-1.5 shrink-0" />
                        <span>{u}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'dosage' && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-[#1B4332]">
                    Hướng dẫn sử dụng theo liệu trình
                  </h3>
                  <div className="space-y-3">
                    {product.dosageGuide.map((step, i) => (
                      <div
                        key={step.phase}
                        className="p-4 rounded-2xl bg-[#FAFAF9] border-l-4 border-[#D97706]"
                      >
                        <div className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                          Bước {i + 1}: {step.phase}
                        </div>
                        <p className="text-sm text-[#1C2420] mt-1 leading-relaxed">
                          {step.instruction}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#1B4332]">
                      Phản hồi thực tế từ khách hàng ({product.reviewCount} lượt đánh giá)
                    </h3>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                      {product.rating}/5.0 Điểm hài lòng
                    </div>
                  </div>
                  <div className="space-y-3">
                    {product.reviews.map((rev) => (
                      <div
                        key={rev.author + rev.date}
                        className="p-4 rounded-2xl bg-[#FAFAF9] border border-[#1B4332]/10"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="font-semibold text-sm text-[#1B4332]">
                            {rev.author}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-stone-500">
                            {rev.verified && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                                Đã mua hàng
                              </span>
                            )}
                            <span>{rev.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 my-1.5">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                            />
                          ))}
                        </div>
                        <p className="text-sm text-stone-700 leading-relaxed">"{rev.comment}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
