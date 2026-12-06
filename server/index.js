import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, DB_PATH, mapProductRow } from './db.js';
import { PURCHASE_TIERS } from '../src/data/catalog.js';
import { calculateTierPrice } from '../src/utils/format.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 3001;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > 1024 * 1024) {
        reject(new Error('Request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function listProducts() {
  const rows = db.prepare('SELECT * FROM products ORDER BY sort_order ASC').all();
  return rows.map(mapProductRow);
}

function listOrders() {
  const orders = db
    .prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 100')
    .all();
  const itemStmt = db.prepare('SELECT * FROM order_items WHERE order_id = ?');
  return orders.map((order) => ({
    ...order,
    items: itemStmt.all(order.id),
  }));
}

function createOrder(body) {
  const customerName = String(body.customerName || '').trim();
  const customerPhone = String(body.customerPhone || '').trim();
  const customerAddress = String(body.customerAddress || '').trim();
  const note = String(body.note || '').trim();
  const paymentMethod = body.paymentMethod === 'qr' ? 'qr' : 'cod';
  const rawItems = Array.isArray(body.items) ? body.items : [];

  if (!customerName || !customerPhone || !customerAddress) {
    return { error: 'Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng.', status: 400 };
  }
  if (rawItems.length === 0) {
    return { error: 'Giỏ hàng không có sản phẩm nào.', status: 400 };
  }

  const productStmt = db.prepare('SELECT id, name, price FROM products WHERE id = ?');
  const tierMap = new Map(PURCHASE_TIERS.map((t) => [t.id, t]));

  let rawTotal = 0;
  let discountTotal = 0;
  let finalTotal = 0;
  let totalBoxes = 0;
  const resolvedItems = [];

  for (const entry of rawItems) {
    const productId = String(entry.productId || '');
    const tierId = String(entry.tierId || 'single');
    const count = Math.max(1, Math.floor(Number(entry.count) || 0));

    const product = productStmt.get(productId);
    const tier = tierMap.get(tierId);
    if (!product || !tier) {
      return { error: 'Sản phẩm hoặc gói mua không hợp lệ.', status: 400 };
    }

    const calc = calculateTierPrice(product.price, tier);
    const lineTotal = calc.finalPrice * count;
    rawTotal += calc.rawTotal * count;
    discountTotal += calc.discountAmount * count;
    finalTotal += lineTotal;
    totalBoxes += tier.quantity * count;

    resolvedItems.push({
      productId: product.id,
      productName: product.name,
      tierId: tier.id,
      tierLabel: tier.label,
      unitPrice: product.price,
      tierQuantity: tier.quantity,
      discountRate: tier.discountRate,
      count,
      lineTotal,
    });
  }

  const freeShipping = finalTotal >= 800000 || totalBoxes >= 2;
  const shippingFee = finalTotal === 0 || freeShipping ? 0 : 30000;
  const grandTotal = finalTotal + shippingFee;
  const requestedCode = String(body.orderCode || '').trim();
  const orderCode =
    requestedCode && /^LDV\d{6}$/.test(requestedCode)
      ? requestedCode
      : `LDV${Math.floor(100000 + Math.random() * 899999)}`;
  const createdAt = new Date().toISOString();

  const insertOrderStmt = db.prepare(`
    INSERT INTO orders (
      order_code, customer_name, customer_phone, customer_address,
      note, payment_method, raw_total, discount_total, shipping_fee,
      grand_total, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)
  `);

  const insertItemStmt = db.prepare(`
    INSERT INTO order_items (
      order_id, product_id, product_name, tier_id, tier_label,
      unit_price, tier_quantity, discount_rate, count, line_total
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  db.exec('BEGIN');
  try {
    const result = insertOrderStmt.run(
      orderCode,
      customerName,
      customerPhone,
      customerAddress,
      note,
      paymentMethod,
      rawTotal,
      discountTotal,
      shippingFee,
      grandTotal,
      createdAt
    );
    const orderId = Number(result.lastInsertRowid);

    for (const item of resolvedItems) {
      insertItemStmt.run(
        orderId,
        item.productId,
        item.productName,
        item.tierId,
        item.tierLabel,
        item.unitPrice,
        item.tierQuantity,
        item.discountRate,
        item.count,
        item.lineTotal
      );
    }

    db.exec('COMMIT');

    return {
      status: 201,
      data: {
        id: orderId,
        code: orderCode,
        name: customerName,
        phone: customerPhone,
        address: customerAddress,
        note,
        paymentMethod,
        shippingFee,
        total: grandTotal,
        items: resolvedItems,
        createdAt,
      },
    };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function listConsultations() {
  return db
    .prepare('SELECT * FROM consultations ORDER BY id DESC LIMIT 100')
    .all();
}

function createConsultation(body) {
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const concern = String(body.concern || 'immunity').trim();

  if (!phone) {
    return { error: 'Vui lòng nhập số điện thoại để Dược sĩ liên hệ.', status: 400 };
  }

  const createdAt = new Date().toISOString();
  const result = db
    .prepare(
      'INSERT INTO consultations (name, phone, concern, status, created_at) VALUES (?, ?, ?, ?, ?)'
    )
    .run(name, phone, concern, 'pending', createdAt);

  return {
    status: 201,
    data: {
      id: Number(result.lastInsertRowid),
      name,
      phone,
      concern,
      status: 'pending',
      createdAt,
    },
  };
}

function serveStaticFile(reqPath, res) {
  if (!fs.existsSync(DIST_DIR)) {
    sendJson(res, 404, { error: 'Not found' });
    return;
  }

  const safePath = path.normalize(reqPath === '/' ? '/index.html' : reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath);
  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
}

export function createApiServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const { pathname } = url;

    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      });
      res.end();
      return;
    }

    try {
      if (pathname === '/api/health' && req.method === 'GET') {
        sendJson(res, 200, { ok: true, dbPath: DB_PATH });
        return;
      }

      if (pathname === '/api/products' && req.method === 'GET') {
        sendJson(res, 200, { products: listProducts() });
        return;
      }

      if (pathname === '/api/orders' && req.method === 'GET') {
        sendJson(res, 200, { orders: listOrders() });
        return;
      }

      if (pathname === '/api/orders' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const result = createOrder(body);
        if (result.error) {
          sendJson(res, result.status, { error: result.error });
          return;
        }
        sendJson(res, result.status, { order: result.data });
        return;
      }

      if (pathname === '/api/consultations' && req.method === 'GET') {
        sendJson(res, 200, { consultations: listConsultations() });
        return;
      }

      if (pathname === '/api/consultations' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const result = createConsultation(body);
        if (result.error) {
          sendJson(res, result.status, { error: result.error });
          return;
        }
        sendJson(res, result.status, { consultation: result.data });
        return;
      }

      if (pathname.startsWith('/api/')) {
        sendJson(res, 404, { error: 'API endpoint not found' });
        return;
      }

      serveStaticFile(pathname, res);
    } catch (err) {
      console.error('[server error]', err);
      sendJson(res, 500, { error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại.' });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createApiServer();
  server.listen(PORT, () => {
    console.log(`[Linh Duoc Viet API] http://localhost:${PORT} (SQLite: ${DB_PATH})`);
  });
}
