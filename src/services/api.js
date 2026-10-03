import { CONFIG } from 'src/config-global';

import { MOCK_ORDERS } from 'src/data/mock-orders';
import { MOCK_BANNERS } from 'src/data/mock-banners';
import { MOCK_PRODUCTS } from 'src/data/mock-products';
import { MOCK_SETTINGS } from 'src/data/mock-settings';
import { MOCK_HOMEPAGE } from 'src/data/mock-homepage';
import { MOCK_CUSTOMERS } from 'src/data/mock-customers';
import { MOCK_CATEGORIES } from 'src/data/mock-categories';
import { MOCK_KPI_SNAPSHOT } from 'src/data/mock-kpi-history';
import { MOCK_COLLECTIONS } from 'src/data/mock-collections';
import { MOCK_COUPONS, MOCK_REVIEWS, MOCK_MESSAGES } from 'src/data/mock-marketing';

// ----------------------------------------------------------------------
// Mock backend.
// Every service in this folder goes through `mockRequest`, which simulates latency
// and returns deep copies so callers can never mutate the "database" directly.
// Data persists in localStorage so admin changes survive reloads.
//
// To switch to a real API, re-implement the service functions with axios
// (see src/utils/axios.js) — the RTK Query layer and UI stay unchanged.
// ----------------------------------------------------------------------

const DB_KEY = 'nich-mock-db';

const clone = (value) => (value === undefined ? value : JSON.parse(JSON.stringify(value)));

const SEED_JSON = JSON.stringify({
  products: MOCK_PRODUCTS,
  categories: MOCK_CATEGORIES,
  collections: MOCK_COLLECTIONS,
  orders: MOCK_ORDERS,
  customers: MOCK_CUSTOMERS,
  coupons: MOCK_COUPONS,
  reviews: MOCK_REVIEWS,
  messages: MOCK_MESSAGES,
  banners: MOCK_BANNERS,
  homepage: MOCK_HOMEPAGE,
  settings: MOCK_SETTINGS,
  kpiSnapshot: MOCK_KPI_SNAPSHOT,
});

// Fingerprint of the seed files: editing anything in src/data replaces the
// browser's stored copy automatically (admin changes are reset at that point).
function fingerprint(text) {
  let hash = 7;
  for (let i = 0; i < text.length; i += 1) hash = (Math.imul(hash, 31) + text.charCodeAt(i)) | 0;
  return hash.toString(36);
}

const DB_VERSION = fingerprint(SEED_JSON);

// Always a fresh deep copy, so mutations never leak back into the seed modules
const createSeed = () => ({ version: DB_VERSION, ...JSON.parse(SEED_JSON) });

let cache = null;

function load() {
  if (cache) return cache;
  try {
    const stored = JSON.parse(window.localStorage.getItem(DB_KEY));
    cache = stored?.version === DB_VERSION ? { ...createSeed(), ...stored } : createSeed();
  } catch {
    cache = createSeed();
  }
  return cache;
}

function persist() {
  try {
    window.localStorage.setItem(DB_KEY, JSON.stringify(cache));
  } catch (error) {
    // Most likely the quota was exceeded by uploaded images
    throw new ApiError('Could not save changes: browser storage is full. Try using smaller images.', 507);
  }
}

export class ApiError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

const wait = (ms) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Runs `handler(db)` against the mock database after a simulated delay.
 * Pass `{ write: true }` to persist whatever the handler changed.
 */
export async function mockRequest(handler, { write = false } = {}) {
  await wait(CONFIG.shop.mockLatency);
  const db = load();
  const result = handler(db);
  if (write) persist();
  return clone(result);
}

export const notFound = (entity) => new ApiError(`${entity} not found`, 404);

export const createId = (prefix) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function resetMockDatabase() {
  cache = createSeed();
  persist();
}
