import { z as zod } from 'zod';

// ----------------------------------------------------------------------

// 03XX-XXXXXXX or +92 3XX XXXXXXX (spaces/dashes allowed)
const PK_MOBILE = /^(?:\+92|0092|0)3\d{2}[\s-]?\d{7}$/;

export const CheckoutSchema = zod.object({
  fullName: zod.string().trim().min(3, 'Please enter your full name'),
  phone: zod
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .refine((value) => PK_MOBILE.test(value.replace(/\s+/g, '')), 'Enter a valid Pakistani mobile number, e.g. 0300-1234567'),
  email: zod.union([zod.literal(''), zod.string().trim().email('Enter a valid email address')]),
  city: zod.string().trim().min(2, 'Please select or type your city'),
  address: zod.string().trim().min(10, 'Please enter your complete address (house, street, area)'),
  notes: zod.string().max(300, 'Keep notes under 300 characters').optional(),
  shippingMethod: zod.enum(['standard', 'nationwide']),
  paymentMethod: zod.enum(['COD', 'Online']),
  rememberMe: zod.boolean(),
});

export const EMPTY_CHECKOUT = {
  fullName: '',
  phone: '',
  email: '',
  city: '',
  address: '',
  notes: '',
  shippingMethod: 'standard',
  paymentMethod: 'COD',
  rememberMe: true,
};
