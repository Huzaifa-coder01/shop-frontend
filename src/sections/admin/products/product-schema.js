import { z as zod } from 'zod';

import { colorHex, SEASONS, SUIT_TYPES, FABRIC_TYPES, PRODUCT_STATUSES } from 'src/utils/constants';

// ----------------------------------------------------------------------

const lines = (text = '') =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

export const ProductSchema = zod
  .object({
    name: zod.string().trim().min(3, 'Product name is required (at least 3 characters)'),
    subtitle: zod.string().trim().max(60, 'Keep the design name under 60 characters').optional(),
    sku: zod
      .string()
      .trim()
      .min(1, 'SKU is required')
      .regex(/^[A-Za-z0-9-]+$/, 'Use letters, numbers and dashes only'),
    shortDescription: zod.string().trim().max(160, 'Keep the short description under 160 characters').optional(),
    description: zod.string().trim().optional(),
    season: zod.enum(SEASONS, { errorMap: () => ({ message: 'Season is required' }) }),
    suitType: zod.enum(SUIT_TYPES, { errorMap: () => ({ message: 'Suit type is required' }) }),
    fabricType: zod.enum(FABRIC_TYPES, { errorMap: () => ({ message: 'Fabric type is required' }) }),
    collection: zod.string().optional(),
    price: zod.number({ invalid_type_error: 'Enter a valid price' }).positive('Price must be greater than 0'),
    salePrice: zod.number({ invalid_type_error: 'Enter a valid sale price' }).min(0, 'Sale price cannot be negative'),
    stock: zod.number({ invalid_type_error: 'Enter a valid stock quantity' }).int('Stock must be a whole number').min(0, 'Stock cannot be negative'),
    lowStockThreshold: zod.number().int('Must be a whole number').min(0, 'Cannot be negative'),
    colors: zod.array(zod.string()).min(1, 'Choose at least one colour'),
    tags: zod.array(zod.string()),
    images: zod.array(zod.string()),
    whatsIncluded: zod.string().optional(),
    fabricDetails: zod.string().optional(),
    careInstructions: zod.string().optional(),
    featured: zod.boolean(),
    newArrival: zod.boolean(),
    bestseller: zod.boolean(),
    status: zod.enum(PRODUCT_STATUSES),
  })
  .refine((data) => !data.salePrice || data.salePrice < data.price, {
    message: 'Sale price must be lower than the regular price',
    path: ['salePrice'],
  });

export const EMPTY_PRODUCT = {
  name: '',
  subtitle: '',
  sku: '',
  shortDescription: '',
  description: '',
  season: '',
  suitType: '',
  fabricType: '',
  collection: '',
  price: 0,
  salePrice: 0,
  stock: 0,
  lowStockThreshold: 10,
  colors: [],
  tags: [],
  images: [],
  whatsIncluded: '',
  fabricDetails: '',
  careInstructions: '',
  featured: false,
  newArrival: true,
  bestseller: false,
  status: 'Active',
};

/** Product entity -> form values */
export const toFormValues = (product) => ({
  ...EMPTY_PRODUCT,
  ...product,
  subtitle: product.subtitle ?? '',
  collection: product.collection ?? '',
  salePrice: product.salePrice ?? 0,
  whatsIncluded: (product.whatsIncluded ?? []).join('\n'),
  careInstructions: (product.careInstructions ?? []).join('\n'),
  fabricDetails: product.fabricDetails ?? '',
});

const defaultIncluded = (suitType, fabric) =>
  suitType === '3 Piece' ? [`Shirt: printed ${fabric}`, 'Dupatta', 'Trouser: dyed fabric'] : [`Shirt: printed ${fabric}`, 'Trouser: dyed fabric'];

/** Form values -> product payload for the API */
export const toPayload = (values, existing) => ({
  ...values,
  sku: values.sku.trim().toUpperCase(),
  subtitle: values.subtitle || '',
  collection: values.collection || null,
  salePrice: values.salePrice > 0 ? values.salePrice : null,
  color: values.colors[0],
  whatsIncluded: lines(values.whatsIncluded).length ? lines(values.whatsIncluded) : defaultIncluded(values.suitType, values.fabricType),
  careInstructions: lines(values.careInstructions),
  shortDescription: values.shortDescription || `Unstitched ${values.suitType.toLowerCase()} ${values.fabricType.toLowerCase()} suit.`,
  // Placeholder artwork follows the main colour until real photos are uploaded
  artwork: existing?.artwork ?? { base: colorHex(values.colors[0]), accent: '#F3EAD8', motif: 'floral' },
});
