// Seed store settings (GET /settings).

export const MOCK_SETTINGS = {
  store: {
    name: 'New Insaf Cloth House',
    phone: '+92 316 0735200',
    whatsapp: '+92 316 0735200',
    email: 'hello@newinsafclothhouse.pk',
    address: 'Shop 14, Anarkali Bazaar, Lahore, Pakistan',
    hours: 'Mon – Sat, 10:00 AM – 9:00 PM',
  },
  shipping: {
    standardFee: 200,
    nationwideFee: 250,
    freeShippingThreshold: 5000,
    standardDays: '2-3 working days',
    nationwideDays: '3-5 working days',
  },
  payment: {
    codEnabled: true,
    onlineEnabled: false,
    bankTransferEnabled: true,
    bankDetails: 'Meezan Bank · New Insaf Cloth House · PK00 MEZN 0000 0000 0000',
  },
  tax: {
    enabled: false,
    rate: 0,
    pricesIncludeTax: true,
  },
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
    youtube: '',
  },
  seo: {
    title: 'New Insaf Cloth House | Unstitched Ladies Suits in Pakistan',
    description: 'Shop premium unstitched lawn, cotton, chiffon, khaddar, linen and reshmi suits. Cash on delivery nationwide.',
    keywords: 'lawn suits, unstitched, khaddar, 3 piece, pakistani fashion',
  },
  notifications: {
    newOrderEmail: true,
    lowStockAlert: true,
    reviewAlert: true,
    dailySummary: false,
    notificationEmail: 'orders@newinsafclothhouse.pk',
  },
};
