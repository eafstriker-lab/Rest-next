export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  rating: number;
  prepTime: number; // in minutes
  image: string;
  isAvailable: boolean;
  customizationOptions?: CustomizationOption[];
}

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string; // combination of item.id and selected options to handle duplicates with different customizations
  foodItem: FoodItem;
  quantity: number;
  selectedOptions: CustomizationOption[];
  specialInstructions?: string;
}

export type OrderStatus = 'Pending' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled';

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  title: string;
  description: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  tableNumber?: string;
  isPickup: boolean;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  notes?: string;
  paymentMethod: 'app' | 'counter' | 'apple_pay' | 'card';
  paymentStatus: 'Pending' | 'Received';
  createdAt: string;
  timeline: OrderTimelineEvent[];
}

export interface Offer {
  id: string;
  code: string;
  discountType: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  favoriteItems: string[]; // names of items
  orderHistory: { orderId: string; date: string; total: number }[];
}

export interface Notification {
  id: string;
  type: 
    | 'new_order' 
    | 'order_cancelled' 
    | 'payment_received' 
    | 'out_of_stock' 
    | 'customer_message' 
    | 'order_accepted' 
    | 'preparing' 
    | 'ready' 
    | 'completed';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  orderId?: string;
}
