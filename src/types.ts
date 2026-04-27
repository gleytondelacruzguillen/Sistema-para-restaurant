export type CustomizationOption = {
  id: string;
  name: string;
  type: 'single' | 'multiple';
  choices: { id: string; name: string; price?: number }[];
};

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  customizationOptions?: CustomizationOption[];
};

export type SelectedCustomization = {
  optionId: string;
  choiceIds: string[];
};

export type OrderItem = {
  product: Product;
  quantity: number;
  selectedCustomizations?: SelectedCustomization[];
};

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'delivered' | 'paid';

export type Order = {
  id: string;
  tableId?: string;
  items: OrderItem[];
  status: OrderStatus;
  timestamp: Date;
  total: number;
  notes?: string;
};

export type TableStatus = 'free' | 'occupied' | 'reserved' | 'active';

export type TableShape = 'round' | 'square' | 'rectangle' | 'long-rectangle' | 'dotted-round';

export type Table = {
  id: string;
  number: string;
  status: TableStatus;
  shape: TableShape;
  x: number;
  y: number;
  capacity: number;
  guests?: number;
  server?: string;
  timer?: string;
};

export type Reservation = {
  id: string;
  tableId: string;
  customerName: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'seated';
};

export type UserRole = 'admin' | 'manager' | 'server' | 'chef' | 'host';

export type UserStatus = 'active' | 'inactive';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  joinedDate: string;
};

export type View = 'pos' | 'tables' | 'kitchen' | 'dashboard' | 'reservations' | 'settings' | 'users' | 'inventory' | 'menu-editor' | 'reports' | 'hr' | 'crm' | 'customer-home' | 'customer-menu' | 'customer-cart' | 'customer-reserve';

export type Ingredient = {
  id: string;
  name: string;
  unit: 'kg' | 'g' | 'l' | 'ml' | 'unit';
  stock: number;
  minStock: number;
  pricePerUnit: number;
  category: string;
};

export type Supplier = {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  category: string;
};

export type AttendanceRecord = {
  id: string;
  userId: string;
  clockIn: Date;
  clockOut?: Date;
  totalHours?: number;
};

export type TipRecord = {
  id: string;
  userId: string;
  amount: number;
  date: Date;
  orderId?: string;
};

export type CustomerProfile = {
  id: string;
  name: string;
  email: string;
  phone: string;
  points: number;
  totalSpent: number;
  lastVisit: Date;
  preferences?: string[];
};

export type SalesData = {
  date: string;
  total: number;
  orders: number;
};

export type ProductRanking = {
  productId: string;
  name: string;
  quantity: number;
  revenue: number;
};

export interface CustomerSettings {
  enabled: boolean;
  allowMenu: boolean;
  allowOrdering: boolean;
  allowReservations: boolean;
  allowCallWaiter: boolean;
}

export type FiscalReceiptType = 'consumidor-final' | 'credito-fiscal';

export interface FiscalReceiptData {
  type: FiscalReceiptType;
  customerName: string;
  rnc: string;
  ncf: string;
  total: number;
  date: Date;
}
