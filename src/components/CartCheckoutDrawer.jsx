import React, { useState, useMemo } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Truck,
  QrCode,
  CheckCircle2,
  ShieldCheck,
  Gift,
  Copy,
  Check,
} from 'lucide-react';
import { BRAND } from '../data/catalog';
import { formatVND, calculateTierPrice } from '../utils/format';
import { createOrder } from '../services/api';

export default function CartCheckoutDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [orderSubmitted, setOrderSubmitted] = useState(null);
  const [copiedStk, setCopiedStk] = useState(false);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const orderCode = useMemo(
    () => `LDV${Math.floor(100000 + Math.random() * 899999)}`,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cartItems.length]
  );

  if (!isOpen) return null;

  const totals = cartItems.reduce(
    (acc, item) => {
      const calc = calculateTierPrice(item.product.price, item.tier);
      acc.rawTotal += calc.rawTotal * item.count;
      acc.discount += calc.discountAmount * item.count;
      acc.final += calc.finalPrice * item.count;
      acc.totalBoxes += item.tier.quantity * item.count;
      return acc;
    },
    { rawTotal: 0, discount: 0, final: 0, totalBoxes: 0 }
  );

  const freeShipping = totals.final >= 800000 || totals.totalBoxes >= 2;
  const shippingFee = totals.final === 0 || freeShipping ? 0 : 30000;
  const grandTotal = totals.final + shippingFee;

  const handleCopyStk = () => {
    navigator.clipboard?.writeText('190063689988');
    setCopiedStk(true);
    setTimeout(() => setCopiedStk(false), 1800);
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setFormError('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng.');
      return;
    }
    setFormError('');
    setIsSubmitting(true);
    try {
      const savedOrder = await createOrder({
        orderCode,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerAddress: customerAddress.trim(),
        note: note.trim(),
        paymentMethod,
        items: cartItems.map((item) => ({
          productId: item.product.id,
          tierId: item.tier.id,
          count: item.count,
        })),
      });
      setOrderSubmitted(savedOrder);
      onClearCart();
    } catch (err) {
      setFormError(err.message || 'Không thể lưu đơn hàng. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setOrderSubmitted(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl h-full bg-[#FAFAF9] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-[#1B4332] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F59E0B]" />
            <div>
              <h2 className="font-display text-xl font-bold leading-none">
                Giỏ hàng & Đặt hàng nhanh
              </h2>
              <p className="text-[11px] text-[#FEF3C7]/85 mt-1">
                Kiểm tra hàng chính hãng GMP trước khi thanh toán
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            aria-label="Đóng giỏ hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {orderSubmitted ? (
            <div className="bg-white rounded-3xl border border-[#1B4332]/15 p-6 sm:p-7 text-center space-y-5 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
                  Đặt hàng thành công
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1B4332] mt-1">
                  Cảm ơn {orderSubmitted.name}!
                </h3>
                <p className="text-sm text-stone-600 mt-2">
                  Mã đơn hàng <strong className="text-[#1B4332]">{orderSubmitted.code}</strong> đã
                  được ghi nhận. Dược sĩ {BRAND.name} sẽ gọi xác nhận qua số{' '}
                  <strong>{orderSubmitted.phone}</strong> trong ít phút.
                </p>
              </div>

              <div className="text-left p-4 rounded-2xl bg-[#FAFAF9] border border-stone-200 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500">Địa chỉ nhận:</span>
                  <span className="font-medium text-right max-w-[65%]">
                    {orderSubmitted.address}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Hình thức:</span>
                  <span className="font-semibold text-[#1B4332]">
                    {orderSubmitted.paymentMethod === 'cod'
                      ? 'Thanh toán khi nhận hàng (COD)'
                      : 'Chuyển khoản QR'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-stone-200">
                  <span className="font-bold text-[#1B4332]">Tổng thanh toán:</span>
                  <span className="font-bold text-lg text-[#D97706]">
                    {formatVND(orderSubmitted.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3.5 rounded-xl bg-[#1B4332] text-white font-semibold text-sm cursor-pointer"
              >
                Tiếp tục xem sản phẩm
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-[#1B4332]/10 p-6">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <p className="font-display text-2xl font-bold text-[#1B4332]">
                Giỏ hàng đang trống
              </p>
              <p className="text-sm text-stone-500 mt-2">
                Quý khách vui lòng chọn sản phẩm Đông trùng hạ thảo, Cao Tre Nhàu hoặc Thức uống
                dinh dưỡng để đặt hàng nhanh.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 px-6 py-3 rounded-full bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
              >
                Khám phá sản phẩm ngay
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="space-y-3">
                {cartItems.map((item) => {
                  const calc = calculateTierPrice(item.product.price, item.tier);
                  const lineTotal = calc.finalPrice * item.count;
                  return (
                    <div
                      key={`${item.product.id}-${item.tier.id}`}
                      className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#1B4332]/10 shadow-sm"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 rounded-xl object-cover border border-stone-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#1B4332] leading-snug line-clamp-2">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.tier.id)}
                            className="text-stone-400 hover:text-red-600 p-1 cursor-pointer"
                            aria-label="Xóa sản phẩm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] text-[11px] font-semibold">
                          {item.tier.giftNote && <Gift className="w-3 h-3" />}
                          <span>{item.tier.label}</span>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-stone-200 bg-[#FAFAF9]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(item.product.id, item.tier.id, item.count - 1)
                              }
                              className="p-1.5 text-[#1B4332] hover:bg-stone-200/60 rounded-l-lg cursor-pointer"
                              aria-label="Giảm số lượng"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-bold text-[#1B4332]">
                              {item.count}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(item.product.id, item.tier.id, item.count + 1)
                              }
                              className="p-1.5 text-[#1B4332] hover:bg-stone-200/60 rounded-r-lg cursor-pointer"
                              aria-label="Tăng số lượng"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <div className="text-sm font-bold text-[#1B4332]">
                              {formatVND(lineTotal)}
                            </div>
                            {calc.discountAmount > 0 && (
                              <div className="text-[11px] text-emerald-700 font-medium">
                                Đã giảm {formatVND(calc.discountAmount * item.count)}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Price Summary Box */}
              <div className="p-4 rounded-2xl bg-white border border-[#1B4332]/12 space-y-2 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Tạm tính ({totals.totalBoxes} hộp):</span>
                  <span>{formatVND(totals.rawTotal)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Chiết khấu Combo / Quà biếu:</span>
                    <span>-{formatVND(totals.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Phí vận chuyển toàn quốc:</span>
                  <span className={shippingFee === 0 ? 'text-emerald-700 font-semibold' : ''}>
                    {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-stone-100">
                  <span className="font-bold text-[#1B4332]">Tổng thanh toán:</span>
                  <span className="text-xl font-bold text-[#D97706]">
                    {formatVND(grandTotal)}
                  </span>
                </div>
              </div>

              {/* One-page Checkout Form */}
              <form
                onSubmit={handleSubmitOrder}
                className="bg-white rounded-3xl border border-[#1B4332]/15 p-5 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-[#1B4332]">
                    Thông tin nhận hàng nhanh
                  </h3>
                  <span className="text-[11px] text-stone-500 font-medium">1 bước duy nhất</span>
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {formError}
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#1B4332] mb-1">
                      Họ và tên người nhận *
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ví dụ: Cô Nguyễn Thị Lan"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-none focus:border-[#D97706]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1B4332] mb-1">
                      Số điện thoại liên hệ *
                    </label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Ví dụ: 0909 xxx xxx"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-none focus:border-[#D97706]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1B4332] mb-1">
                      Địa chỉ giao hàng chi tiết *
                    </label>
                    <input
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Số nhà, tên đường, Phường/Xã, Quận/Huyện, Tỉnh/TP"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-none focus:border-[#D97706]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1B4332] mb-1">
                      Ghi chú (tùy chọn — ví dụ: Ghi thiệp quà biếu)
                    </label>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Giao giờ hành chính, xuất hóa đơn hoặc viết thiệp..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-none focus:border-[#D97706]"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="pt-2 space-y-2.5">
                  <span className="block text-xs font-semibold text-[#1B4332]">
                    Phương thức thanh toán
                  </span>

                  <label
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-[#D97706] bg-[#FEF3C7]/30'
                        : 'border-stone-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 accent-[#D97706]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-sm font-bold text-[#1B4332]">
                        <Truck className="w-4 h-4 text-[#D97706]" />
                        <span>Thanh toán khi nhận hàng (COD)</span>
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Được kiểm tra tem chống giả Bộ Y Tế & hạn sử dụng trước khi trả tiền.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'qr'
                        ? 'border-[#D97706] bg-[#FEF3C7]/30'
                        : 'border-stone-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'qr'}
                      onChange={() => setPaymentMethod('qr')}
                      className="mt-1 accent-[#D97706]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-sm font-bold text-[#1B4332]">
                        <QrCode className="w-4 h-4 text-[#D97706]" />
                        <span>Chuyển khoản nhanh qua mã QR</span>
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Quét mã VietQR bằng ứng dụng ngân hàng bất kỳ, xác nhận tự động.
                      </p>
                    </div>
                  </label>

                  {paymentMethod === 'qr' && (
                    <div className="p-4 rounded-2xl bg-[#FAFAF9] border border-[#1B4332]/15 flex flex-col sm:flex-row items-center gap-4">
                      {/* Crisp vector QR preview */}
                      <div className="w-28 h-28 rounded-xl bg-white p-2 border border-stone-200 shrink-0 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-full h-full text-[#1B4332]">
                          <rect x="6" y="6" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                          <rect x="14" y="14" width="10" height="10" fill="currentColor" />
                          <rect x="68" y="6" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                          <rect x="76" y="14" width="10" height="10" fill="currentColor" />
                          <rect x="6" y="68" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                          <rect x="14" y="76" width="10" height="10" fill="currentColor" />
                          <rect x="40" y="10" width="8" height="8" fill="currentColor" />
                          <rect x="52" y="16" width="8" height="8" fill="currentColor" />
                          <rect x="42" y="38" width="16" height="16" fill="#D97706" rx="2" />
                          <rect x="10" y="42" width="10" height="8" fill="currentColor" />
                          <rect x="26" y="48" width="8" height="10" fill="currentColor" />
                          <rect x="68" y="42" width="10" height="10" fill="currentColor" />
                          <rect x="82" y="50" width="10" height="8" fill="currentColor" />
                          <rect x="44" y="66" width="10" height="10" fill="currentColor" />
                          <rect x="62" y="72" width="12" height="8" fill="currentColor" />
                          <rect x="78" y="78" width="14" height="14" fill="currentColor" />
                          <rect x="44" y="84" width="10" height="8" fill="currentColor" />
                        </svg>
                      </div>
                      <div className="flex-1 text-xs space-y-1.5 w-full">
                        <div className="font-bold text-[#1B4332] text-sm">
                          Ngân hàng TMCP Kỹ Thương (Techcombank)
                        </div>
                        <div className="text-stone-600">
                          Chủ TK: <strong>CTY CP LINH DUOC VIET</strong>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-stone-600">
                            Số TK: <strong className="text-[#1B4332]">190063689988</strong>
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyStk}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F5F2EB] text-[#1B4332] font-semibold cursor-pointer"
                          >
                            {copiedStk ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            {copiedStk ? 'Đã chép' : 'Chép'}
                          </button>
                        </div>
                        <div className="text-stone-600">
                          Nội dung CK: <strong className="text-[#D97706]">{orderCode}</strong>
                        </div>
                        <div className="text-stone-600">
                          Số tiền: <strong className="text-[#1B4332]">{formatVND(grandTotal)}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-base shadow-lg transition-colors cursor-pointer"
                >
                  {isSubmitting
                    ? 'Đang lưu đơn hàng...'
                    : `Xác nhận đặt hàng • ${formatVND(grandTotal)}`}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
                  <ShieldCheck className="w-4 h-4 text-[#1B4332]" />
                  <span>Bảo mật thông tin tuyệt đối • Đổi trả miễn phí trong 15 ngày</span>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
