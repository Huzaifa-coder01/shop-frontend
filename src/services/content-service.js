import { notFound, mockRequest } from './api';

// ----------------------------------------------------------------------
// Homepage CMS — GET /homepage · PATCH /homepage/sections/:id · PUT /homepage/order
// ----------------------------------------------------------------------

const touch = (db) => {
  db.homepage.updatedAt = new Date().toISOString();
  return db.homepage;
};

export const homepageService = {
  get: () => mockRequest((db) => db.homepage),

  updateSection: (id, patch) =>
    mockRequest(
      (db) => {
        const section = db.homepage.sections.find((s) => s.id === id);
        if (!section) throw notFound('Section');
        Object.assign(section, patch, patch.content ? { content: { ...section.content, ...patch.content } } : {});
        return touch(db);
      },
      { write: true }
    ),

  /** ids: body section ids in their new order */
  reorder: (ids) =>
    mockRequest(
      (db) => {
        const position = new Map(ids.map((id, index) => [id, index + 1]));
        db.homepage.sections = db.homepage.sections.map((s) => (position.has(s.id) ? { ...s, order: position.get(s.id) } : s));
        return touch(db);
      },
      { write: true }
    ),
};

// ----------------------------------------------------------------------
// Settings — GET /settings · PATCH /settings/:group
// ----------------------------------------------------------------------

export const settingsService = {
  get: () => mockRequest((db) => db.settings),

  update: (group, values) =>
    mockRequest(
      (db) => {
        db.settings[group] = { ...db.settings[group], ...values };
        return db.settings;
      },
      { write: true }
    ),
};
