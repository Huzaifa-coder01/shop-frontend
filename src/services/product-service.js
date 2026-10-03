import { ApiError, notFound, mockRequest } from './api';

// ----------------------------------------------------------------------
// Products
// GET /products · GET /products/:id · POST /products · PUT /products/:id · DELETE /products/:id
// ----------------------------------------------------------------------

const nextId = (products) => products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;

const assertUniqueSku = (products, sku, ignoreId) => {
  const clash = products.find((p) => p.sku.toLowerCase() === sku.trim().toLowerCase() && String(p.id) !== String(ignoreId));
  if (clash) throw new ApiError(`SKU "${sku}" is already used by "${clash.name}".`, 409);
};

// A product's main collection should also list the product
const syncCollection = (db, product) => {
  const collection = product.collection && db.collections.find((c) => c.id === product.collection);
  if (collection && !collection.productIds.some((pid) => String(pid) === String(product.id))) collection.productIds.unshift(product.id);
};

export const productService = {
  list: ({ includeDrafts = false } = {}) => mockRequest((db) => (includeDrafts ? db.products : db.products.filter((p) => p.status === 'Active'))),

  get: (id) =>
    mockRequest((db) => {
      const product = db.products.find((p) => String(p.id) === String(id));
      if (!product) throw notFound('Product');
      return product;
    }),

  create: (data) =>
    mockRequest(
      (db) => {
        assertUniqueSku(db.products, data.sku);
        const product = {
          rating: 0,
          reviewCount: 0,
          soldCount: 0,
          images: [],
          artwork: { base: '#F3EAD8', accent: '#6B1F2B', motif: 'floral' },
          ...data,
          id: nextId(db.products),
          createdAt: new Date().toISOString(),
        };
        db.products.unshift(product);
        syncCollection(db, product);
        return product;
      },
      { write: true }
    ),

  update: (id, data) =>
    mockRequest(
      (db) => {
        const index = db.products.findIndex((p) => String(p.id) === String(id));
        if (index < 0) throw notFound('Product');
        if (data.sku) assertUniqueSku(db.products, data.sku, id);
        db.products[index] = { ...db.products[index], ...data, id: db.products[index].id, updatedAt: new Date().toISOString() };
        syncCollection(db, db.products[index]);
        return db.products[index];
      },
      { write: true }
    ),

  bulkUpdate: (ids, patch) =>
    mockRequest(
      (db) => {
        const idSet = new Set(ids.map(String));
        db.products = db.products.map((p) => (idSet.has(String(p.id)) ? { ...p, ...patch } : p));
        return { updated: ids.length };
      },
      { write: true }
    ),

  duplicate: (id) =>
    mockRequest(
      (db) => {
        const source = db.products.find((p) => String(p.id) === String(id));
        if (!source) throw notFound('Product');
        let sku = `${source.sku}-COPY`;
        let n = 2;
        while (db.products.some((p) => p.sku === sku)) {
          sku = `${source.sku}-COPY${n}`;
          n += 1;
        }
        const copy = {
          ...source,
          id: nextId(db.products),
          sku,
          name: `${source.name} (Copy)`,
          status: 'Draft',
          featured: false,
          soldCount: 0,
          reviewCount: 0,
          createdAt: new Date().toISOString(),
        };
        db.products.unshift(copy);
        return copy;
      },
      { write: true }
    ),

  remove: (ids) =>
    mockRequest(
      (db) => {
        const idSet = new Set([].concat(ids).map(String));
        db.products = db.products.filter((p) => !idSet.has(String(p.id)));
        db.collections = db.collections.map((c) => ({ ...c, productIds: c.productIds.filter((pid) => !idSet.has(String(pid))) }));
        return { removed: idSet.size };
      },
      { write: true }
    ),
};
