import React, { useState } from 'react';
import { X, Stethoscope, CheckCircle2, PhoneCall } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { createConsultation } from '../services/api';

const CONCERNS = [
  { id: 'immunity', label: 'Tăng đề kháng & Phục hồi sau ốm (Đông trùng hạ thảo)' },
  { id: 'joints', label: 'Đau nhức xương khớp, tê bì chân tay (Cao Tre Nhàu / Xương khớp)' },
  { id: 'nutrition', label: 'Bồi bổ dinh dưỡng cho người lớn tuổi ăn kém, khó ngủ' },
  { id: 'gift', label: 'Chọn Hộp Quà Biếu cao cấp tặng cha mẹ, sếp, đối tác' },
];

export default function ConsultationModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [concern, setConcern] = useState('immunity');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      await createConsultation({
        name: name.trim(),
        phone: phone.trim(),
        concern,
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMessage(err.message || 'Không thể gửi yêu cầu. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMessage('');
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FAFAF9] rounded-3xl shadow-2xl border border-[#1B4332]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1B4332] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#F59E0B]">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold leading-tight">
                Tư vấn liệu trình chuẩn Y khoa
              </h3>
              <p className="text-xs text-[#FEF3C7]/85">
                Dược sĩ chuyên môn gọi lại tư vấn miễn phí trong 5 phút
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-display text-2xl font-bold text-[#1B4332]">
                Đã tiếp nhận yêu cầu tư vấn!
              </h4>
              <p className="text-sm text-stone-600 leading-relaxed">
                Dược sĩ {BRAND.name} sẽ liên hệ tới số <strong>{phone}</strong> để lắng nghe tình
                trạng sức khỏe và gợi ý liệu trình phù hợp nhất cho {name || 'quý khách'}.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 rounded-xl bg-[#1B4332] text-white font-semibold text-sm cursor-pointer"
              >
                Đóng cửa sổ
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1B4332] mb-2">
                  Nhu cầu sức khỏe cần tư vấn
                </label>
                <div className="space-y-2">
                  {CONCERNS.map((c) => (
                    <label
                      key={c.id}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition-all ${
                        concern === c.id
                          ? 'bg-white border-[#D97706] shadow-sm font-semibold text-[#1B4332]'
                          : 'bg-white/60 border-stone-200 text-stone-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="concern"
                        checked={concern === c.id}
                        onChange={() => setConcern(c.id)}
                        className="mt-0.5 accent-[#D97706]"
                      />
                      <span>{c.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1B4332] mb-1">
                    Họ tên / Xưng hô
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ví dụ: Chú Hùng"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-stone-300 focus:outline-none focus:border-[#D97706]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B4332] mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xx xxx xxx"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-stone-300 focus:outline-none focus:border-[#D97706]"
                  />
                </div>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
              >
                {isSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu Dược sĩ gọi lại'}
              </button>

              <div className="text-center pt-1">
                <a
                  href={`tel:${BRAND.hotlineTel}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:text-[#D97706]"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Hoặc gọi trực tiếp Hotline {BRAND.hotline} (Miễn cước tư vấn)</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
