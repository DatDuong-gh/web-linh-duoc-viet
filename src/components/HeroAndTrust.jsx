import React from 'react';
import {
  ArrowRight,
  Stethoscope,
  Leaf,
  Factory,
  ShieldCheck,
  Truck,
  Award,
} from 'lucide-react';
import { TRUST_BADGES } from '../data/catalog';

const ICON_MAP = {
  leaf: Leaf,
  factory: Factory,
  shield: ShieldCheck,
  truck: Truck,
};

export default function HeroAndTrust({ onExploreProducts, onOpenConsultation }) {
  return (
    <section id="top">
      {/* Luxury Hero Banner */}
      <div className="relative overflow-hidden bg-[#1B4332] text-[#FAFAF9]">
        {/* Background photography with editorial dark moss gradient overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-cordyceps.jpg"
            alt="Tinh hoa nước uống Đông trùng hạ thảo Linh Dược Việt"
            className="w-full h-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#122E22] via-[#1B4332]/90 to-[#1B4332]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#122E22]/80 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#F59E0B]/40 backdrop-blur-sm text-xs sm:text-sm font-medium text-[#FEF3C7] mb-6">
              <Award className="w-4 h-4 text-[#F59E0B]" />
              <span>Thực phẩm bảo vệ sức khỏe sản xuất tại Việt Nam • Chuẩn GMP-WHO</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-white mb-6">
              Tinh hoa dược liệu Việt{' '}
              <span className="text-[#F59E0B] italic font-semibold">
                – Nâng tầm sức khỏe chủ động
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#FAFAF9]/90 leading-relaxed mb-8 max-w-xl font-light">
              Kết hợp tri thức Y học Cổ truyền Việt Nam và công nghệ chiết xuất chân không nhiệt độ
              thấp hiện đại. Chuẩn hóa hàm lượng hoạt chất tự nhiên cho người trung niên, cao tuổi
              và quà biếu sức khỏe trang trọng.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-base shadow-lg shadow-black/20 transition-all cursor-pointer"
              >
                <span>Xem sản phẩm</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base backdrop-blur-sm transition-all cursor-pointer"
              >
                <Stethoscope className="w-5 h-5 text-[#F59E0B]" />
                <span>Nhận tư vấn liệu trình</span>
              </button>
            </div>

            {/* Subtle medical metrics */}
            <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#F59E0B]">100%</div>
                <div className="text-xs sm:text-sm text-white/80 mt-0.5">Dược liệu Việt sạch</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#F59E0B]">GMP</div>
                <div className="text-xs sm:text-sm text-white/80 mt-0.5">Nhà máy Bộ Y Tế</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#F59E0B]">48.000+</div>
                <div className="text-xs sm:text-sm text-white/80 mt-0.5">Gia đình tin dùng</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Quality Trust Badges */}
      <div className="bg-white border-b border-[#1B4332]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {TRUST_BADGES.map((badge) => {
              const Icon = ICON_MAP[badge.iconKey] || ShieldCheck;
              return (
                <div
                  key={badge.title}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAFAF9] border border-[#1B4332]/10 hover:border-[#D97706]/50 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#1B4332] text-[#F59E0B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-sans text-sm font-bold text-[#1B4332] leading-snug">
                      {badge.title}
                    </h2>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">{badge.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
