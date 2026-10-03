import { notFound, createId, mockRequest } from './api';

// ----------------------------------------------------------------------
// Generic ordered CRUD used by categories, collections and banners.
// GET /{resource} · POST /{resource} · PUT /{resource}/:id · DELETE /{resource}/:id · PUT /{resource}/order
// ----------------------------------------------------------------------

const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);

function createCrudService(key, { prefix, entity, ordered = false }) {
  return {
    list: () => mockRequest((db) => (ordered ? [...db[key]].sort(byOrder) : db[key])),

    create: (data) =>
      mockRequest(
        (db) => {
          const item = { ...data, id: data.id || createId(prefix) };
          if (ordered) item.order = db[key].reduce((max, i) => Math.max(max, i.order ?? 0), 0) + 1;
          db[key].push(item);
          return item;
        },
        { write: true }
      ),

    update: (id, data) =>
      mockRequest(
        (db) => {
          const index = db[key].findIndex((i) => i.id === id);
          if (index < 0) throw notFound(entity);
          db[key][index] = { ...db[key][index], ...data, id };
          return db[key][index];
        },
        { write: true }
      ),

    remove: (id) =>
      mockRequest(
        (db) => {
          db[key] = db[key].filter((i) => i.id !== id);
          return { id };
        },
        { write: true }
      ),

    reorder: (ids) =>
      mockRequest(
        (db) => {
          const position = new Map(ids.map((id, index) => [id, index + 1]));
          db[key] = db[key].map((i) => ({ ...i, order: position.get(i.id) ?? i.order })).sort(byOrder);
          return db[key];
        },
        { write: true }
      ),
  };
}

export const categoryService = createCrudService('categories', { prefix: 'cat', entity: 'Category', ordered: true });

export const collectionService = createCrudService('collections', { prefix: 'col', entity: 'Collection', ordered: true });

export const bannerService = createCrudService('banners', { prefix: 'banner', entity: 'Banner' });

export const couponBaseService = createCrudService('coupons', { prefix: 'cpn', entity: 'Coupon' });
