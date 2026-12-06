async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Không thể kết nối tới máy chủ. Vui lòng thử lại.');
  }
  return data;
}

export async function fetchProducts() {
  const data = await requestJson('/api/products');
  return data.products || [];
}

export async function createOrder(payload) {
  const data = await requestJson('/api/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.order;
}

export async function createConsultation(payload) {
  const data = await requestJson('/api/consultations', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.consultation;
}
