export function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateTierPrice(unitPrice, tier) {
  const rawTotal = unitPrice * tier.quantity;
  const discountAmount = Math.round(rawTotal * tier.discountRate);
  const finalPrice = rawTotal - discountAmount;
  return {
    rawTotal,
    discountAmount,
    finalPrice,
    perBoxPrice: Math.round(finalPrice / tier.quantity),
  };
}
