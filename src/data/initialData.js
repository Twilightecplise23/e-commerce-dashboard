export const INITIAL_PRODUCTS = [
  {
    id: 'PROD-101',
    name: 'Aura Minimalist Leather Tote',
    sku: 'LXR-TOT-01',
    category: 'Luxury Apparel',
    price: 380.00,
    salesCount: 412,
    stock: 24,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80',
    description: 'Handcrafted full-grain Italian leather tote bag with magnetic clasp.'
  },
  {
    id: 'PROD-102',
    name: 'Studio Wireless ANC Headphones',
    sku: 'AUD-WIR-09',
    category: 'Electronics',
    price: 299.00,
    salesCount: 388,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80',
    description: 'Active noise-canceling over-ear headphones with 40-hour battery life.'
  },
  {
    id: 'PROD-103',
    name: 'Nordic Ceramic Coffee Table Set',
    sku: 'HOM-TBL-04',
    category: 'Home & Living',
    price: 450.00,
    salesCount: 215,
    stock: 0,
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=300&q=80',
    description: 'Minimalist matte white ceramic nesting tables designed in Copenhagen.'
  },
  {
    id: 'PROD-104',
    name: 'Botanical Hydrating Serum 50ml',
    sku: 'BTY-SRM-12',
    category: 'Beauty & Care',
    price: 85.00,
    salesCount: 650,
    stock: 140,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=300&q=80',
    description: 'Organic hyaluronic acid facial serum enriched with wild rosehip oil.'
  },
  {
    id: 'PROD-105',
    name: 'Monochrome Chronograph Watch',
    sku: 'WTC-CHRN-02',
    category: 'Luxury Apparel',
    price: 620.00,
    salesCount: 145,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80',
    description: 'Swiss movement stainless steel watch with sapphire crystal glass.'
  },
  {
    id: 'PROD-106',
    name: 'Ergonomic Mesh Executive Chair',
    sku: 'OFF-CHR-88',
    category: 'Home & Living',
    price: 520.00,
    salesCount: 94,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=300&q=80',
    description: 'High-back lumbar support office chair with 4D adjustable armrests.'
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-9482',
    customerName: 'Sophia Laurent',
    customerEmail: 'sophia.l@maison.fr',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    itemsCount: 3,
    total: 420.00,
    paymentMethod: 'Apple Pay',
    status: 'Delivered',
    date: '2026-07-31 18:24',
    shippingAddress: '42 Rue du Faubourg Saint-Honoré, Paris, France',
    items: [
      { name: 'Aura Minimalist Leather Tote', price: 380.00, qty: 1 },
      { name: 'Botanical Hydrating Serum 50ml', price: 40.00, qty: 1 }
    ]
  },
  {
    id: 'ORD-9481',
    customerName: 'Alexander Wright',
    customerEmail: 'a.wright@techcorp.io',
    customerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    itemsCount: 1,
    total: 1299.00,
    paymentMethod: 'Credit Card (Visa)',
    status: 'Processing',
    date: '2026-07-31 17:50',
    shippingAddress: '742 Evergreen Terrace, Springfield, OR',
    items: [
      { name: 'Monochrome Chronograph Watch', price: 620.00, qty: 2 }
    ]
  },
  {
    id: 'ORD-9480',
    customerName: 'Elena Rostova',
    customerEmail: 'elena@designstudio.co',
    customerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    itemsCount: 4,
    total: 285.50,
    paymentMethod: 'PayPal',
    status: 'Shipped',
    date: '2026-07-31 16:12',
    shippingAddress: '120 Kensington High St, London, UK',
    items: [
      { name: 'Botanical Hydrating Serum 50ml', price: 85.00, qty: 3 }
    ]
  },
  {
    id: 'ORD-9479',
    customerName: 'Marcus Vance',
    customerEmail: 'm.vance@studio.net',
    customerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    itemsCount: 2,
    total: 89.00,
    paymentMethod: 'Credit Card (Mastercard)',
    status: 'Pending',
    date: '2026-07-31 15:40',
    shippingAddress: '88 Collins Street, Melbourne, Australia',
    items: [
      { name: 'Botanical Hydrating Serum 50ml', price: 85.00, qty: 1 }
    ]
  },
  {
    id: 'ORD-9478',
    customerName: 'Amara Chen',
    customerEmail: 'amara.chen@global.hk',
    customerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    itemsCount: 5,
    total: 650.20,
    paymentMethod: 'Apple Pay',
    status: 'Delivered',
    date: '2026-07-31 14:15',
    shippingAddress: '15 Queens Road Central, Hong Kong',
    items: [
      { name: 'Ergonomic Mesh Executive Chair', price: 520.00, qty: 1 },
      { name: 'Botanical Hydrating Serum 50ml', price: 85.00, qty: 1.5 }
    ]
  },
  {
    id: 'ORD-9477',
    customerName: 'David Miller',
    customerEmail: 'david.m@apex.org',
    customerAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    itemsCount: 1,
    total: 145.00,
    paymentMethod: 'Credit Card (Amex)',
    status: 'Refunded',
    date: '2026-07-31 13:02',
    shippingAddress: '500 Madison Ave, New York, NY',
    items: [
      { name: 'Studio Wireless ANC Headphones', price: 145.00, qty: 1 }
    ]
  }
];

export const INITIAL_CUSTOMERS = [
  {
    id: 'CUST-301',
    name: 'Sophia Laurent',
    email: 'sophia.l@maison.fr',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    location: 'Paris, France',
    totalSpent: 4280.00,
    ordersCount: 14,
    status: 'VIP Customer',
    joinedDate: '2025-03-12'
  },
  {
    id: 'CUST-302',
    name: 'Alexander Wright',
    email: 'a.wright@techcorp.io',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    location: 'Springfield, OR, USA',
    totalSpent: 3850.00,
    ordersCount: 8,
    status: 'VIP Customer',
    joinedDate: '2025-06-18'
  },
  {
    id: 'CUST-303',
    name: 'Elena Rostova',
    email: 'elena@designstudio.co',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    location: 'London, UK',
    totalSpent: 1420.50,
    ordersCount: 5,
    status: 'Active',
    joinedDate: '2025-09-04'
  },
  {
    id: 'CUST-304',
    name: 'Marcus Vance',
    email: 'm.vance@studio.net',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    location: 'Melbourne, Australia',
    totalSpent: 620.00,
    ordersCount: 2,
    status: 'Active',
    joinedDate: '2026-01-20'
  },
  {
    id: 'CUST-305',
    name: 'Amara Chen',
    email: 'amara.chen@global.hk',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    location: 'Hong Kong',
    totalSpent: 2980.00,
    ordersCount: 9,
    status: 'VIP Customer',
    joinedDate: '2025-04-11'
  }
];

export const INITIAL_PROMOTIONS = [
  {
    id: 'PROMO-01',
    code: 'SUMMER20',
    discount: '20% OFF',
    type: 'Percentage',
    usageCount: 428,
    status: 'Active',
    expiresDate: '2026-08-31'
  },
  {
    id: 'PROMO-02',
    code: 'VIP50',
    discount: '$50.00 OFF',
    type: 'Fixed Amount',
    usageCount: 194,
    status: 'Active',
    expiresDate: '2026-12-31'
  },
  {
    id: 'PROMO-03',
    code: 'FREESHIP',
    discount: 'Free Shipping',
    type: 'Shipping',
    usageCount: 1250,
    status: 'Active',
    expiresDate: '2026-09-15'
  },
  {
    id: 'PROMO-04',
    code: 'WELCOME10',
    discount: '10% OFF',
    type: 'Percentage',
    usageCount: 3820,
    status: 'Expired',
    expiresDate: '2026-06-01'
  }
];

export const INITIAL_SETTINGS = {
  storeName: 'Maison Retail Group',
  storeEmail: 'support@maisonretail.com',
  currency: 'USD ($)',
  taxRate: 8.5,
  lowStockThreshold: 10,
  orderNotifications: true,
  stockAlerts: true,
  dailyReports: true
};
