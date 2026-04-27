import { Product, Table, Order, Reservation, User, Ingredient, Supplier, CustomerProfile, SalesData, ProductRanking } from './types';

export const MOCK_INGREDIENTS: Ingredient[] = [
  { id: 'i1', name: 'Wagyu Beef', unit: 'kg', stock: 15.5, minStock: 5, pricePerUnit: 85, category: 'Meat' },
  { id: 'i2', name: 'Truffle Oil', unit: 'ml', stock: 500, minStock: 100, pricePerUnit: 0.5, category: 'Condiments' },
  { id: 'i3', name: 'Lobster', unit: 'unit', stock: 12, minStock: 4, pricePerUnit: 15, category: 'Seafood' },
  { id: 'i4', name: 'Burrata', unit: 'unit', stock: 20, minStock: 5, pricePerUnit: 4, category: 'Dairy' },
  { id: 'i5', name: 'Aperol', unit: 'l', stock: 10, minStock: 2, pricePerUnit: 25, category: 'Alcohol' },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: 's1', name: 'Premium Meats Co.', contact: 'John Doe', email: 'john@premiummeats.com', phone: '+1 234 567 890', category: 'Meat' },
  { id: 's2', name: 'Fresh Seafood Inc.', contact: 'Jane Smith', email: 'jane@freshseafood.com', phone: '+1 098 765 432', category: 'Seafood' },
  { id: 's3', name: 'Gourmet Imports', contact: 'Robert Brown', email: 'robert@gourmet.com', phone: '+1 111 222 333', category: 'Condiments' },
];

export const MOCK_CUSTOMERS: CustomerProfile[] = [
  { id: 'c1', name: 'Alice Johnson', email: 'alice@example.com', phone: '+1 555 1234', points: 450, totalSpent: 1250, lastVisit: new Date('2026-03-25'), preferences: ['Window seat', 'No onions'] },
  { id: 'c2', name: 'Bob Smith', email: 'bob@example.com', phone: '+1 555 5678', points: 120, totalSpent: 340, lastVisit: new Date('2026-03-28'), preferences: ['Gluten free'] },
  { id: 'c3', name: 'Charlie Davis', email: 'charlie@example.com', phone: '+1 555 9012', points: 890, totalSpent: 2100, lastVisit: new Date('2026-03-30'), preferences: ['Likes red wine'] },
];

export const MOCK_SALES_DATA: SalesData[] = [
  { date: '2026-03-26', total: 1250, orders: 45 },
  { date: '2026-03-27', total: 1420, orders: 52 },
  { date: '2026-03-28', total: 2100, orders: 78 },
  { date: '2026-03-29', total: 1850, orders: 65 },
  { date: '2026-03-30', total: 1100, orders: 40 },
  { date: '2026-03-31', total: 1600, orders: 58 },
  { date: '2026-04-01', total: 2450, orders: 85 },
];

export const MOCK_PRODUCT_RANKING: ProductRanking[] = [
  { productId: '1', name: 'Truffle Burger', quantity: 145, revenue: 2682.5 },
  { productId: '5', name: 'Wagyu Steak', quantity: 82, revenue: 3690 },
  { productId: '2', name: 'Lobster Roll', quantity: 64, revenue: 1536 },
  { productId: '4', name: 'Aperol Spritz', quantity: 120, revenue: 1440 },
];

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Marco Rossi',
    email: 'marco@luxurypos.com',
    role: 'admin',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    joinedDate: '2025-01-15'
  },
  {
    id: 'u2',
    name: 'Sofia Bianchi',
    email: 'sofia@luxurypos.com',
    role: 'manager',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    joinedDate: '2025-02-01'
  },
  {
    id: 'u3',
    name: 'Luca Ferrari',
    email: 'luca@luxurypos.com',
    role: 'chef',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    joinedDate: '2025-03-10'
  },
  {
    id: 'u4',
    name: 'Elena Ricci',
    email: 'elena@luxurypos.com',
    role: 'server',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    joinedDate: '2025-03-20'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Truffle Burger',
    price: 18.50,
    category: 'Main',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=400&fit=crop',
    customizationOptions: [
      {
        id: 'opt-1',
        name: 'Cooking Preference',
        type: 'single',
        choices: [
          { id: 'c1', name: 'Rare' },
          { id: 'c2', name: 'Medium Rare' },
          { id: 'c3', name: 'Medium' },
          { id: 'c4', name: 'Well Done' },
        ]
      },
      {
        id: 'opt-2',
        name: 'Extra Toppings',
        type: 'multiple',
        choices: [
          { id: 't1', name: 'Bacon', price: 2.00 },
          { id: 't2', name: 'Extra Cheese', price: 1.50 },
          { id: 't3', name: 'Avocado', price: 2.50 },
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Lobster Roll',
    price: 24.00,
    category: 'Main',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=400&fit=crop',
  },
  {
    id: '3',
    name: 'Burrata Salad',
    price: 14.00,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&h=400&fit=crop',
  },
  {
    id: '4',
    name: 'Aperol Spritz',
    price: 12.00,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?w=400&h=400&fit=crop',
  },
  {
    id: '5',
    name: 'Wagyu Steak',
    price: 45.00,
    category: 'Main',
    image: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?w=400&h=400&fit=crop',
    customizationOptions: [
      {
        id: 'opt-3',
        name: 'Doneness',
        type: 'single',
        choices: [
          { id: 'd1', name: 'Rare' },
          { id: 'd2', name: 'Medium Rare' },
          { id: 'd3', name: 'Medium' },
        ]
      },
      {
        id: 'opt-4',
        name: 'Side Dish',
        type: 'single',
        choices: [
          { id: 's1', name: 'Mashed Potatoes' },
          { id: 's2', name: 'Grilled Asparagus' },
          { id: 's3', name: 'Truffle Fries', price: 3.00 },
        ]
      }
    ]
  },
  {
    id: '6',
    name: 'Tiramisu',
    price: 9.50,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop',
  },
  {
    id: '7',
    name: 'Margarita Pizza',
    price: 16.00,
    category: 'Main',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?w=400&h=400&fit=crop',
  },
  {
    id: '8',
    name: 'Caesar Salad',
    price: 13.00,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&h=400&fit=crop',
  },
];

export const TABLES: Table[] = [
  { id: 't1', number: '01', status: 'free', shape: 'round', x: 25, y: 15, capacity: 4 },
  { id: 't2', number: '02', status: 'active', shape: 'square', x: 40, y: 15, capacity: 4, guests: 3, server: 'Marco Rossi' },
  { id: 't3', number: '03', status: 'reserved', shape: 'dotted-round', x: 55, y: 15, capacity: 4, timer: '19:30' },
  { id: 't4', number: '04', status: 'active', shape: 'round', x: 70, y: 15, capacity: 4, guests: 2 },
  { id: 't5', number: '05', status: 'free', shape: 'rectangle', x: 23, y: 35, capacity: 4 },
  { id: 't6', number: '06', status: 'free', shape: 'round', x: 40, y: 35, capacity: 2 },
  { id: 't7', number: '07', status: 'active', shape: 'long-rectangle', x: 22, y: 55, capacity: 10, guests: 8, timer: '42 MIN' },
  { id: 't8', number: '08', status: 'reserved', shape: 'dotted-round', x: 55, y: 55, capacity: 4, timer: '20:15' },
  { id: 't9', number: '09', status: 'free', shape: 'square', x: 70, y: 55, capacity: 4 },
  { id: 'b1', number: 'B1', status: 'active', shape: 'round', x: 55, y: 38, capacity: 1 },
  { id: 'b2', number: 'B2', status: 'free', shape: 'round', x: 63, y: 38, capacity: 1 },
  { id: 'b3', number: 'B3', status: 'active', shape: 'round', x: 71, y: 38, capacity: 1 },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    tableId: 't1',
    status: 'preparing',
    timestamp: new Date(),
    total: 32.50,
    items: [
      { product: PRODUCTS[0], quantity: 1 },
      { product: PRODUCTS[2], quantity: 1 },
    ]
  },
  {
    id: 'ORD-002',
    tableId: 't5',
    status: 'pending',
    timestamp: new Date(),
    total: 57.00,
    items: [
      { product: PRODUCTS[4], quantity: 1 },
      { product: PRODUCTS[3], quantity: 1 },
    ]
  },
  {
    id: 'ORD-003',
    tableId: 't8',
    status: 'ready',
    timestamp: new Date(),
    total: 25.50,
    items: [
      { product: PRODUCTS[6], quantity: 1 },
      { product: PRODUCTS[5], quantity: 1 },
    ]
  }
];

export const MOCK_PAST_ORDERS: Order[] = [
  {
    id: 'ORD-HIST-001',
    tableId: 't2',
    status: 'paid',
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    total: 45.50,
    items: [
      { product: PRODUCTS[0], quantity: 1 },
      { product: PRODUCTS[3], quantity: 1 },
      { product: PRODUCTS[5], quantity: 1 },
    ]
  },
  {
    id: 'ORD-HIST-002',
    tableId: 't2',
    status: 'paid',
    timestamp: new Date(Date.now() - 172800000), // 2 days ago
    total: 28.00,
    items: [
      { product: PRODUCTS[2], quantity: 2 },
    ]
  },
  {
    id: 'ORD-HIST-003',
    tableId: 't4',
    status: 'paid',
    timestamp: new Date(Date.now() - 3600000), // 1 hour ago
    total: 12.00,
    items: [
      { product: PRODUCTS[3], quantity: 1 },
    ]
  }
];

export const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: 'res-1',
    tableId: 't3',
    customerName: 'Maria Garcia',
    phone: '+34 600 111 222',
    guests: 2,
    date: '2026-04-01',
    time: '18:00',
    notes: 'Anniversary celebration',
    status: 'confirmed'
  },
  {
    id: 'res-2',
    tableId: 't8',
    customerName: 'Carlos Ruiz',
    phone: '+34 600 333 444',
    guests: 4,
    date: '2026-04-01',
    time: '19:30',
    status: 'confirmed'
  }
];
