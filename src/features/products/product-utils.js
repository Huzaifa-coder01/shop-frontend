// ----------------------------------------------------------------------
// Pure product helpers shared by the store, admin and service layer.
// ----------------------------------------------------------------------

export const getEffectivePrice = (product) => (product?.salePrice && product.salePrice < product.price ? product.salePrice : product?.price ?? 0);

export const isOnSale = (product) => Boolean(product?.salePrice && product.salePrice < product.price);

export const isLowStock = (product) => product.stock > 0 && product.stock <= (product.lowStockThreshold ?? 10);

export const isPublished = (product) => product?.status === 'Active';

/** Status shown in admin tables: Draft > Out of Stock > Low Stock > Active */
export function getProductStatus(product) {
  if (product.status === 'Draft') return 'Draft';
  if (product.stock <= 0) return 'Out of Stock';
  if (isLowStock(product)) return 'Low Stock';
  return 'Active';
}

/** Primary badge for store cards, in priority order */
export function getProductBadge(product) {
  if (product.stock <= 0) return null;
  if (isOnSale(product)) return 'Sale';
  if (product.newArrival) return 'New';
  if (product.bestseller) return 'Bestseller';
  if (isLowStock(product)) return 'Limited Stock';
  return null;
}

export const getStockLabel = (product) => {
  if (product.stock <= 0) return { label: 'Out of Stock', color: 'error' };
  if (isLowStock(product)) return { label: `Only ${product.stock} left`, color: 'warning' };
  return { label: 'In Stock', color: 'success' };
};
