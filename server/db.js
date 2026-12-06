import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { PRODUCTS } from '../src/data/catalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'linh-duoc-viet.db');

fs.mkdirSync(DATA_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA foreign_keys = ON;
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    sku TEXT NOT NULL,
    reg_number TEXT NOT NULL,
    category_id TEXT NOT NULL,
    category_name TEXT NOT NULL,
    name TEXT NOT NULL,
    short_desc TEXT NOT NULL,
    price INTEGER NOT NULL,
    original_price INTEGER NOT NULL,
    unit TEXT NOT NULL,
    badge TEXT,
    rating REAL NOT NULL DEFAULT 5.0,
    review_count INTEGER NOT NULL DEFAULT 0,
    image TEXT NOT NULL,
    highlights_json TEXT NOT NULL,
    ingredients_json TEXT NOT NULL,
    benefits_json TEXT NOT NULL,
    target_users_json TEXT NOT NULL,
    dosage_guide_json TEXT NOT NULL,
    reviews_json TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_code TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_address TEXT NOT NULL,
    note TEXT DEFAULT '',
    payment_method TEXT NOT NULL DEFAULT 'cod',
    raw_total INTEGER NOT NULL,
    discount_total INTEGER NOT NULL,
    shipping_fee INTEGER NOT NULL,
    grand_total INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL,
    product_name TEXT NOT NULL,
    tier_id TEXT NOT NULL,
    tier_label TEXT NOT NULL,
    unit_price INTEGER NOT NULL,
    tier_quantity INTEGER NOT NULL,
    discount_rate REAL NOT NULL,
    count INTEGER NOT NULL,
    line_total INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS consultations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT DEFAULT '',
    phone TEXT NOT NULL,
    concern TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL
  );
`);

/**
 * Seeds the products table from catalog.js on first run.
 */
function seedProductsIfEmpty() {
  const countRow = db.prepare('SELECT COUNT(*) AS count FROM products').get();
  if (countRow && countRow.count > 0) return;

  const insertStmt = db.prepare(`
    INSERT INTO products (
      id, sku, reg_number, category_id, category_name, name, short_desc,
      price, original_price, unit, badge, rating, review_count, image,
      highlights_json, ingredients_json, benefits_json, target_users_json,
      dosage_guide_json, reviews_json, sort_order
    ) VALUES (
      @id, @sku, @reg_number, @category_id, @category_name, @name, @short_desc,
      @price, @original_price, @unit, @badge, @rating, @review_count, @image,
      @highlights_json, @ingredients_json, @benefits_json, @target_users_json,
      @dosage_guide_json, @reviews_json, @sort_order
    )
  `);

  db.exec('BEGIN');
  try {
    PRODUCTS.forEach((p, idx) => {
      insertStmt.run({
        id: p.id,
        sku: p.sku,
        reg_number: p.regNumber,
        category_id: p.categoryId,
        category_name: p.categoryName,
        name: p.name,
        short_desc: p.shortDesc,
        price: p.price,
        original_price: p.originalPrice,
        unit: p.unit,
        badge: p.badge || '',
        rating: p.rating ?? 5,
        review_count: p.reviewCount ?? 0,
        image: p.image,
        highlights_json: JSON.stringify(p.highlights || []),
        ingredients_json: JSON.stringify(p.ingredients || []),
        benefits_json: JSON.stringify(p.benefits || []),
        target_users_json: JSON.stringify(p.targetUsers || []),
        dosage_guide_json: JSON.stringify(p.dosageGuide || []),
        reviews_json: JSON.stringify(p.reviews || []),
        sort_order: idx,
      });
    });
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

seedProductsIfEmpty();

/**
 * Maps a database row back into the frontend product shape.
 */
export function mapProductRow(row) {
  return {
    id: row.id,
    sku: row.sku,
    regNumber: row.reg_number,
    categoryId: row.category_id,
    categoryName: row.category_name,
    name: row.name,
    shortDesc: row.short_desc,
    price: row.price,
    originalPrice: row.original_price,
    unit: row.unit,
    badge: row.badge,
    rating: row.rating,
    reviewCount: row.review_count,
    image: row.image,
    highlights: JSON.parse(row.highlights_json),
    ingredients: JSON.parse(row.ingredients_json),
    benefits: JSON.parse(row.benefits_json),
    targetUsers: JSON.parse(row.target_users_json),
    dosageGuide: JSON.parse(row.dosage_guide_json),
    reviews: JSON.parse(row.reviews_json),
  };
}

export { DB_PATH };
