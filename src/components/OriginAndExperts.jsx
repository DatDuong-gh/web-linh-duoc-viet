import React, { useState } from 'react';
import {
  MapPin,
  FlaskConical,
  Award,
  BookOpen,
  Clock,
  UserCheck,
  X,
  ArrowRight,
  Stethoscope,
} from 'lucide-react';
import { BRAND, PROCESS_PILLARS, EXPERT_ARTICLES } from '../data/catalog';

export default function OriginAndExperts({ onOpenConsultation }) {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <>
      {/* Section: Production Process & Vietnamese Herbal Origin */}
      <section id="quy-trinh" className="py-16 sm:py-24 bg-[#1B4332] text-[#FAFAF9] relative overflow-hidden">
        {/* Subtle decorative background rings */}
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full border border-[#F59E0B]/15 pointer-events-none" />
        <div className="absolute -left-24 -bottom-24 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Story */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#F59E0B]/40 text-xs font-semibold text-[#FEF3C7]">
                <MapPin className="w-4 h-4 text-[#F59E0B]" />
                <span>Vùng nguyên liệu Việt & Nhà máy GMP</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-white">
                Từ cao nguyên Lâm Đồng & Tây Ninh đến{' '}
                <span className="text-[#F59E0B] italic">chuẩn y khoa hiện đại</span>
              </h2>

              <p className="text-sm sm:text-base text-[#FAFAF9]/85 leading-relaxed">
                Linh Dược Việt kiểm soát khép kín từ khâu chọn giống nấm Cordyceps militaris thuần
                chủng, thu hái trái nhàu già đúng vụ cho đến quy trình chiết xuất tuần hoàn chân
                không dưới 55°C. Mọi lô sản phẩm đều có hồ sơ kiểm nghiệm minh bạch trước khi tới
                tay khách hàng.
              </p>

              <div className="p-5 rounded-2xl bg-[#122E22]/80 border border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <FlaskConical className="w-5 h-5 text-[#F59E0B] shrink-0" />
                  <span className="text-sm font-semibold text-white">
                    {BRAND.gmpCert}
                  </span>
                </div>
                <p className="text-xs text-[#FAFAF9]/75 leading-relaxed">
                  Vùng trồng & sản xuất: {BRAND.herbalFarmAddress}. Không chất bảo quản tổng hợp,
                  không pha trộn tân dược hay corticoid.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-sm shadow-lg transition-colors cursor-pointer"
              >
                <Stethoscope className="w-4 h-4" />
                <span>Nhờ Dược sĩ tư vấn nguồn gốc & liệu trình</span>
              </button>
            </div>

            {/* Right 3 Process Pillars + Visual Card */}
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#122E22] aspect-[16/10] relative">
                  <img
                    src="/images/hero-cordyceps.jpg"
                    alt="Chiết xuất Đông trùng hạ thảo chuẩn GMP"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">
                      Lâm Đồng • Phòng sạch 18°C
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Nuôi cấy Đông trùng hạ thảo chuẩn hóa
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#122E22] aspect-[16/10] relative">
                  <img
                    src="/images/prod-cao-tre-nhau.jpg"
                    alt="Vùng nguyên liệu trái nhàu & thảo mộc Tây Ninh"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider">
                      Tây Ninh • Vùng trồng GACP
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Trái nhàu chín cây & Lá tre gai sạch
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {PROCESS_PILLARS.map((pillar) => (
                  <div
                    key={pillar.step}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl bg-white/8 border border-white/12 hover:border-[#F59E0B]/50 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#D97706] text-white font-display text-2xl font-bold flex items-center justify-center shrink-0">
                      {pillar.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-sans text-base font-bold text-white">{pillar.title}</h3>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F59E0B]/20 text-[#FEF3C7] border border-[#F59E0B]/30">
                          <Award className="w-3 h-3" />
                          {pillar.metric}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#FAFAF9]/80 mt-1.5 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Expert Corner & Health Handbook */}
      <section id="chuyen-gia" className="py-16 sm:py-20 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#D97706]">
                <BookOpen className="w-4 h-4" />
                <span>Góc Chuyên Gia & Cẩm Nang Sức Khỏe</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-2">
                Hướng dẫn dùng thảo dược đúng cách cho người trung niên & cao tuổi
              </h2>
            </div>
            <p className="text-sm text-stone-600 max-w-md">
              Chia sẻ chuyên môn từ đội ngũ Bác sĩ, Dược sĩ cố vấn giúp cô bác sử dụng Đông trùng
              hạ thảo và Cao tre nhàu an toàn, đạt hiệu quả bền vững.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {EXPERT_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="group flex flex-col bg-white rounded-3xl border border-[#1B4332]/10 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#D97706]/40 transition-all cursor-pointer"
              >
                <div className="relative aspect-[16/10] bg-[#F5F2EB] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1B4332]/90 text-[#FEF3C7] text-xs font-semibold">
                    {article.category}
                  </span>
                </div>

                <div className="flex-1 p-6 flex flex-col">
                  <div className="flex items-center gap-3 text-xs text-stone-500 mb-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                      {article.readTime}
                    </span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#1B4332] leading-snug group-hover:text-[#D97706] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm text-stone-600 mt-3 leading-relaxed line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] truncate">
                      <UserCheck className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                      <span className="truncate">{article.author.split('—')[0].trim()}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D97706] shrink-0">
                      Đọc bài <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-[#1B4332]/15 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F2EB] hover:bg-[#1B4332] hover:text-white flex items-center justify-center text-[#1B4332] transition-colors cursor-pointer"
              aria-label="Đóng bài viết"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-bold mb-3">
              {selectedArticle.category}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1B4332] leading-snug pr-8">
              {selectedArticle.title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 mt-2 font-medium">
              {selectedArticle.author} • {selectedArticle.date}
            </p>

            <div className="my-5 rounded-2xl overflow-hidden aspect-[16/9] bg-[#F5F2EB]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#1C2420] leading-relaxed">
              {selectedArticle.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-2xl bg-[#F5F2EB] border border-[#1B4332]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-[#1B4332]">
                <strong>Cần tư vấn riêng theo thể trạng?</strong> Dược sĩ Linh Dược Việt sẵn sàng
                giải đáp miễn phí.
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onOpenConsultation();
                }}
                className="px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-xs font-semibold shrink-0 cursor-pointer"
              >
                Đặt câu hỏi cho Dược sĩ
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
