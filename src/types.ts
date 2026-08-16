export type UserRole = 'student' | 'kitchen_admin' | 'delivery_partner';

export type StudentScreen = 
  | 'verification' 
  | 'home' 
  | 'search' 
  | 'product_detail' 
  | 'checkout' 
  | 'tracking' 
  | 'history' 
  | 'profile';

export type AdminTab = 
  | 'orders_cards' 
  | 'live_queue' 
  | 'menu' 
  | 'inventory' 
  | 'analytics' 
  | 'settings';

export type DeliveryTab = 
  | 'tasks' 
  | 'active_delivery' 
  | 'earnings' 
  | 'profile';

export interface MenuItem {
  id: string;
  name: string;
  category: 'Burgers' | 'Pizza' | 'Maggi' | 'Momos' | 'Coffee' | 'Combos' | 'Desserts';
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  image: string;
  isVeg: boolean;
  isBestSeller?: boolean;
  inStock: boolean;
  customizationOptions?: CustomizationOption[];
}

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  selectedCustomizations: CustomizationOption[];
}

export type OrderStatus = 
  | 'new' 
  | 'accepted' 
  | 'preparing' 
  | 'ready' 
  | 'on_the_way' 
  | 'delivered' 
  | 'cancelled';

export interface OrderItemSummary {
  name: string;
  quantity: number;
  notes?: string;
  price: number;
}

export interface Order {
  id: string;
  displayId: string; // e.g. #ORD-4921, #TC-2099
  customerName: string;
  customerPhone: string;
  customerRoll: string;
  customerHostel: string;
  customerRoom: string;
  orderType: 'delivery' | 'pickup' | 'dine_in';
  items: OrderItemSummary[];
  itemTotal: number;
  deliveryFee: number;
  tax: number;
  grandTotal: number;
  status: OrderStatus;
  placedAt: string;
  estimatedMinutes: number;
  courierName?: string;
  courierPhone?: string;
  courierRating?: number;
  deliveryEarnings?: number;
  pickupOutlet?: string;
}

export interface DeliveryTask {
  id: string;
  orderCode: string;
  payout: number;
  pickupLocation: string;
  dropOffLocation: string;
  customerName: string;
  customerPhone: string;
  itemsSummary: string;
  status: 'available' | 'accepted' | 'picked_up' | 'arrived' | 'delivered' | 'rejected';
  estimatedDistance: string;
}

export interface StudentUser {
  name: string;
  email: string;
  rollNumber: string;
  hostel: string;
  roomNumber: string;
  isVerified: boolean;
  phone: string;
}
