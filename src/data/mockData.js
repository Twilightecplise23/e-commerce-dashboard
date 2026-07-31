export const KPI_METRICS = [
  {
    id: 'revenue',
    title: 'Total Revenue',
    value: '$128,450.00',
    numericValue: 128450,
    change: '+14.2%',
    isPositive: true,
    period: 'vs last month',
    icon: 'DollarSign',
    color: 'var(--accent-emerald)',
    bgColor: 'var(--accent-emerald-bg)'
  },
  {
    id: 'orders',
    title: 'Total Orders',
    value: '1,420',
    numericValue: 1420,
    change: '+8.5%',
    isPositive: true,
    period: 'vs last month',
    icon: 'ShoppingBag',
    color: 'var(--accent-blue)',
    bgColor: 'var(--accent-blue-bg)'
  },
  {
    id: 'aov',
    title: 'Avg Order Value',
    value: '$90.45',
    numericValue: 90.45,
    change: '+3.1%',
    isPositive: true,
    period: 'vs last month',
    icon: 'TrendingUp',
    color: 'var(--accent-indigo)',
    bgColor: 'rgba(99, 102, 241, 0.12)'
  },
  {
    id: 'conversion',
    title: 'Conversion Rate',
    value: '3.64%',
    numericValue: 3.64,
    change: '-0.4%',
    isPositive: false,
    period: 'vs last month',
    icon: 'Percent',
    color: 'var(--accent-amber)',
    bgColor: 'var(--accent-amber-bg)'
  }
];

export const SALES_TIMELINE = {
  labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
  datasets: {
    today: [4200, 2100, 3400, 11500, 18900, 24500, 21000, 16800],
    yesterday: [3800, 1900, 2900, 9800, 16200, 21000, 19500, 14200]
  }
};

export const REVENUE_BY_CATEGORY = {
  labels: ['Luxury Apparel', 'Electronics', 'Home & Living', 'Beauty & Care', 'Footwear'],
  data: [42500, 36200, 24800, 15400, 9550],
  colors: ['#0F172A', '#3B82F6', '#10B981', '#F59E0B', '#6366F1']
};

export const RECENT_ORDERS = [
  {
    id: 'ORD-9482',
    customer: {
      name: 'Sophia Laurent',
      email: 'sophia.l@maison.fr',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
    },
    itemsCount: 3,
    total: '$420.00',
    paymentMethod: 'Apple Pay',
    status: 'Delivered',
    date: '2026-07-31 18:24',
    shippingAddress: '42 Rue du Faubourg Saint-Honoré, Paris, France'
  },
  {
    id: 'ORD-9481',
    customer: {
      name: 'Alexander Wright',
      email: 'a.wright@techcorp.io',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80'
    },
    itemsCount: 1,
    total: '$1,299.00',
    paymentMethod: 'Credit Card (Visa)',
    status: 'Processing',
    date: '2026-07-31 17:50',
    shippingAddress: '742 Evergreen Terrace, Springfield, OR'
  },
  {
    id: 'ORD-9480',
    customer: {
      name: 'Elena Rostova',
      email: 'elena@designstudio.co',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80'
    },
    itemsCount: 4,
    total: '$285.50',
    paymentMethod: 'PayPal',
    status: 'Shipped',
    date: '2026-07-31 16:12',
    shippingAddress: '120 Kensington High St, London, UK'
  },
  {
    id: 'ORD-9479',
    customer: {
      name: 'Marcus Vance',
      email: 'm.vance@studio.net',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80'
    },
    itemsCount: 2,
    total: '$89.00',
    paymentMethod: 'Credit Card (Mastercard)',
    status: 'Pending',
    date: '2026-07-31 15:40',
    shippingAddress: '88 Collins Street, Melbourne, Australia'
  },
  {
    id: 'ORD-9478',
    customer: {
      name: 'Amara Chen',
      email: 'amara.chen@global.hk',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80'
    },
    itemsCount: 5,
    total: '$650.20',
    paymentMethod: 'Apple Pay',
    status: 'Delivered',
    date: '2026-07-31 14:15',
    shippingAddress: '15 Queens Road Central, Hong Kong'
  },
  {
    id: 'ORD-9477',
    customer: {
      name: 'David Miller',
      email: 'david.m@apex.org',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80'
    },
    itemsCount: 1,
    total: '$145.00',
    paymentMethod: 'Credit Card (Amex)',
    status: 'Refunded',
    date: '2026-07-31 13:02',
    shippingAddress: '500 Madison Ave, New York, NY'
  }
];

export const TOP_PRODUCTS = [
  {
    id: 'PROD-101',
    name: 'Aura Minimalist Leather Tote',
    sku: 'LXR-TOT-01',
    category: 'Luxury Apparel',
    price: '$380.00',
    salesCount: 412,
    revenue: '$156,560.00',
    stock: 24,
    status: 'In Stock'
  },
  {
    id: 'PROD-102',
    name: 'Studio Wireless ANC Headphones',
    sku: 'AUD-WIR-09',
    category: 'Electronics',
    price: '$299.00',
    salesCount: 388,
    revenue: '$116,012.00',
    stock: 8,
    status: 'Low Stock'
  },
  {
    id: 'PROD-103',
    name: 'Nordic Ceramic Coffee Table Set',
    sku: 'HOM-TBL-04',
    category: 'Home & Living',
    price: '$450.00',
    salesCount: 215,
    revenue: '$96,750.00',
    stock: 0,
    status: 'Out of Stock'
  },
  {
    id: 'PROD-104',
    name: 'Botanical Hydrating Serum 50ml',
    sku: 'BTY-SRM-12',
    category: 'Beauty & Care',
    price: '$85.00',
    salesCount: 650,
    revenue: '$55,250.00',
    stock: 140,
    status: 'In Stock'
  }
];

export const NOTIFICATIONS = [
  {
    id: 1,
    title: 'High Volume Alert',
    message: 'Sales volume spiked +28% in the last 2 hours.',
    time: '10 mins ago',
    unread: true,
    type: 'success'
  },
  {
    id: 2,
    title: 'Stock Warning',
    message: 'Studio ANC Headphones fell below minimum threshold (8 left).',
    time: '45 mins ago',
    unread: true,
    type: 'warning'
  },
  {
    id: 3,
    title: 'Payout Processed',
    message: 'Weekly Stripe settlement of $42,890.00 transferred.',
    time: '3 hours ago',
    unread: false,
    type: 'info'
  }
];
