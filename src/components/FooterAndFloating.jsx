import React from 'react';
import {
  Leaf,
  PhoneCall,
  MessageCircle,
  ShieldAlert,
  MapPin,
  Mail,
  FileCheck2,
  RotateCcw,
} from 'lucide-react';
import { BRAND, PRODUCTS, CATEGORIES } from '../data/catalog';

export default function FooterAndFloating({ onSelectCategory, products = PRODUCTS }) {
  const navCats = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <>
      <footer className="bg-[#122E22] text-[#FAFAF9] border-t border-[#D97706]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand & Manufacturing Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#1B4332] border border-[#D97706]/50 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-white leading-none">
                    {BRAND.name}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#F59E0B] font-semibold mt-0.5">
                    {BRAND.tagline}
                  </div>
                </div>
              </div>

              <p className="text-sm font-semibold text-white">{BRAND.companyName}</p>
              <div className="space-y-2 text-xs sm:text-sm text-[#FAFAF9]/80 leading-relaxed">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>Nhà máy GMP: {BRAND.factoryAddress}</span>
                </p>
                <p className="flex items-start gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>GPKD: {BRAND.businessLicense}</span>
                </p>
                <p className="flex items-start gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{BRAND.gmpCert}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span>{BRAND.email}</span>
                </p>
              </div>
            </div>

            {/* Categories & Return Policy */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-[#F59E0B]">
                Danh mục sản phẩm
              </h3>
              <ul className="space-y-2 text-sm text-[#FAFAF9]/85">
                {navCats.map((cat) => (
                  <li key={cat.id}>
                    <a
                      href="#san-pham"
                      onClick={() => onSelectCategory(cat.id)}
                      className="hover:text-[#F59E0B] transition-colors"
                    >
                      {cat.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-white/10 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F59E0B] flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5" />
                  Chính sách đổi trả
                </h4>
                <p className="text-xs text-[#FAFAF9]/75 leading-relaxed">
                  Đổi mới 100% hoặc hoàn tiền trong 15 ngày nếu sản phẩm vỡ hỏng do vận chuyển, lỗi
                  niêm phong hoặc không đúng mô tả. Hỗ trợ kiểm tra hàng trước khi thanh toán.
                </p>
              </div>
            </div>

            {/* Official Product Registration Numbers */}
            <div className="lg:col-span-4 space-y-3">
              <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-[#F59E0B]">
                Số công bố sản phẩm (Bộ Y Tế)
              </h3>
              <div className="p-4 rounded-2xl bg-[#1B4332]/70 border border-white/10 space-y-2 max-h-56 overflow-y-auto">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 text-xs border-b border-white/10 pb-1.5 last:border-none last:pb-0"
                  >
                    <span className="text-[#FAFAF9]/90 truncate">{p.name}</span>
                    <span className="text-[#F59E0B] font-semibold shrink-0">
                      {p.regNumber.replace('Số ĐKSP: ', '')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mandatory Ministry of Health Disclaimer */}
          <div className="mt-10 pt-6 border-t border-white/15">
            <div className="flex items-start sm:items-center justify-center gap-2.5 p-4 rounded-2xl bg-[#1B4332] border border-[#F59E0B]/40 text-center">
              <ShieldAlert className="w-5 h-5 text-[#F59E0B] shrink-0" />
              <p className="text-xs sm:text-sm font-semibold text-[#FEF3C7]">
                Khuyến cáo của Bộ Y Tế: "{BRAND.disclaimer}"
              </p>
            </div>
            <p className="text-center text-xs text-[#FAFAF9]/50 mt-4">
              © 2026 {BRAND.companyName}. Bản quyền thuộc về {BRAND.name}.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Hotline & Zalo Buttons (Accessible for Elderly Customers) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
        {/* Zalo Chat Button */}
        <a
          href={BRAND.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 pl-4 pr-4 py-3 rounded-full bg-[#0068FF] hover:bg-[#0054CC] text-white shadow-xl shadow-blue-900/25 transition-all hover:scale-105"
          aria-label="Chat tư vấn qua Zalo"
        >
          <MessageCircle className="w-5 h-5 fill-white/20" />
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-blue-100 font-medium">
              Tư vấn ngay
            </div>
            <div className="text-xs sm:text-sm font-bold">Chat Zalo Dược sĩ</div>
          </div>
        </a>

        {/* Direct Hotline Call Button */}
        <a
          href={`tel:${BRAND.hotlineTel}`}
          className="group flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white shadow-xl shadow-amber-900/30 border-2 border-[#FEF3C7]/60 transition-all hover:scale-105"
          aria-label="Gọi Hotline tư vấn trực tiếp"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
          </span>
          <PhoneCall className="w-5 h-5" />
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-[#FEF3C7] font-semibold">
              Gọi Dược Sĩ
            </div>
            <div className="text-sm sm:text-base font-bold tracking-wide">{BRAND.hotline}</div>
          </div>
        </a>
      </div>
    </>
  );
}
