import { FoodItem, Offer, Customer, Order } from './types';

export const INITIAL_FOOD_ITEMS: FoodItem[] = [
  {
    id: 'item-1',
    name: 'Truffle Honey & Burrata Pizza',
    description: 'Fresh hand-stretched Neapolitan crust topped with organic tomato pomodoro, creamy local burrata, white truffle glaze, and organic wildflower honey.',
    price: 24.00,
    category: 'Pizza',
    isVeg: true,
    rating: 4.9,
    prepTime: 12,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-1', name: 'Extra Burrata Cheese', price: 4.50 },
      { id: 'top-2', name: 'Wild Mushrooms', price: 2.00 },
      { id: 'top-3', name: 'Gluten-Free Crust', price: 3.00 }
    ]
  },
  {
    id: 'item-2',
    name: 'Wagyu Truffle Butter Burger',
    description: 'Aged Japanese Wagyu beef patty, melted gruyère cheese, black truffle aioli, toasted artisanal brioche bun, served with gold-dusted rosemary sea salt.',
    price: 28.00,
    category: 'Burger',
    isVeg: false,
    rating: 4.8,
    prepTime: 15,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-4', name: 'Avocado Slices', price: 2.50 },
      { id: 'top-5', name: 'Double Wagyu Patty', price: 12.00 },
      { id: 'top-6', name: 'Aged White Cheddar', price: 1.50 }
    ]
  },
  {
    id: 'item-3',
    name: 'Ceremonial Matcha Latte',
    description: 'Stone-ground Japanese Uji ceremonial grade matcha, lightly sweetened with maple, steamed with organic creamy oat milk.',
    price: 7.50,
    category: 'Coffee',
    isVeg: true,
    rating: 4.7,
    prepTime: 5,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-7', name: 'Espresso Shot (Dirty)', price: 1.50 },
      { id: 'top-8', name: 'Vanilla Bean Extract', price: 0.75 },
      { id: 'top-9', name: 'Extra Ice', price: 0.00 }
    ]
  },
  {
    id: 'item-4',
    name: 'Madagascar Vanilla Crème Brûlée',
    description: 'Rich custard base flavored with real Madagascar vanilla beans, topped with a perfectly caramelized, hand-shattered sugar shell.',
    price: 11.00,
    category: 'Desserts',
    isVeg: true,
    rating: 4.9,
    prepTime: 6,
    image: 'https://images.unsplash.com/photo-1516685018646-549198525c1b?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-10', name: 'Fresh Berries Compote', price: 2.00 },
      { id: 'top-11', name: 'Salted Caramel Drizzle', price: 1.00 }
    ]
  },
  {
    id: 'item-5',
    name: 'Cold-Pressed Hibiscus Elixir',
    description: 'Slow cold-brewed crimson hibiscus flowers infused with sparkling carbonated water, fresh lime juice, and sweet wild organic mint leaves.',
    price: 6.50,
    category: 'Drinks',
    isVeg: true,
    rating: 4.6,
    prepTime: 4,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-12', name: 'Substitute with Coconut Water', price: 1.25 },
      { id: 'top-13', name: 'Less Sweet', price: 0.00 }
    ]
  },
  {
    id: 'item-6',
    name: 'Wild-Caught Salmon & Quinoa Bowl',
    description: 'Herb-pan-seared Pacific King Salmon served over tri-color organic quinoa, toasted pumpkin seeds, crisp English cucumbers, and avocado dill crema.',
    price: 26.50,
    category: 'Meals',
    isVeg: false,
    rating: 4.9,
    prepTime: 18,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-14', name: 'Poached Organic Egg', price: 2.00 },
      { id: 'top-15', name: 'Extra Grilled Salmon Fillet', price: 10.00 },
      { id: 'top-16', name: 'Spicy Tahini Dressing', price: 0.50 }
    ]
  },
  {
    id: 'item-7',
    name: 'Crispy Halloumi & Avocado Wrap',
    description: 'Lightly grilled Cypriot halloumi cheese wrapped in a fresh spinach flatbread with mashed avocado, organic heirloom tomatoes, and wild garlic hummus.',
    price: 16.00,
    category: 'Wraps',
    isVeg: true,
    rating: 4.7,
    prepTime: 10,
    image: 'https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-17', name: 'Add Smoked Turkey Strips', price: 3.00 },
      { id: 'top-18', name: 'Extra Hummus Spread', price: 0.75 }
    ]
  },
  {
    id: 'item-8',
    name: 'Hand-Cut White Truffle Fries',
    description: 'Triple-cooked Idaho potato wedges tossed in cold-pressed white truffle oil, parmigiano-reggiano, and freshly chopped garden rosemary.',
    price: 9.50,
    category: 'Sides',
    isVeg: true,
    rating: 4.8,
    prepTime: 8,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-19', name: 'Extra Truffle Aioli Dip', price: 1.50 },
      { id: 'top-20', name: 'Spicy Cajun Seasoning', price: 0.00 }
    ]
  }
];

export const INITIAL_OFFERS: Offer[] = [
  {
    id: 'offer-1',
    code: 'APPLEPAY15',
    discountType: 'percent',
    value: 15,
    minOrder: 40.00,
    startDate: '2026-07-01',
    endDate: '2026-08-31',
    isActive: true
  },
  {
    id: 'offer-2',
    code: 'BITE10',
    discountType: 'fixed',
    value: 10,
    minOrder: 50.00,
    startDate: '2026-07-01',
    endDate: '2026-07-31',
    isActive: true
  },
  {
    id: 'offer-3',
    code: 'SUNDAYOATS',
    discountType: 'percent',
    value: 20,
    minOrder: 15.00,
    startDate: '2026-07-10',
    endDate: '2026-08-15',
    isActive: false
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Sarah Jenkins',
    phone: '+1 (555) 382-9481',
    email: 'sarah.jenkins@apple.com',
    totalOrders: 14,
    totalSpent: 428.50,
    favoriteItems: ['Truffle Honey & Burrata Pizza', 'Ceremonial Matcha Latte'],
    orderHistory: [
      { orderId: 'ord-101', date: '2026-07-15', total: 31.50 },
      { orderId: 'ord-98', date: '2026-07-10', total: 44.00 }
    ]
  },
  {
    id: 'cust-2',
    name: 'Michael Chen',
    phone: '+1 (555) 723-4491',
    email: 'm.chen@designstudio.co',
    totalOrders: 8,
    totalSpent: 210.00,
    favoriteItems: ['Wagyu Truffle Butter Burger', 'Hand-Cut White Truffle Fries'],
    orderHistory: [
      { orderId: 'ord-102', date: '2026-07-16', total: 37.50 }
    ]
  },
  {
    id: 'cust-3',
    name: 'Emma Watson',
    phone: '+1 (555) 198-3382',
    email: 'emma@creative-agency.com',
    totalOrders: 22,
    totalSpent: 642.00,
    favoriteItems: ['Wild-Caught Salmon & Quinoa Bowl', 'Cold-Pressed Hibiscus Elixir'],
    orderHistory: [
      { orderId: 'ord-103', date: '2026-07-17', total: 33.00 }
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '1001',
    customerName: 'Sarah Jenkins',
    customerPhone: '+1 (555) 382-9481',
    tableNumber: 'Table 4',
    isPickup: false,
    items: [
      {
        id: 'item-1-top-1',
        foodItem: INITIAL_FOOD_ITEMS[0], // Pizza
        quantity: 1,
        selectedOptions: [INITIAL_FOOD_ITEMS[0].customizationOptions![0]], // Extra Burrata
        specialInstructions: 'Please make the crust extra crispy.'
      },
      {
        id: 'item-3-top-8',
        foodItem: INITIAL_FOOD_ITEMS[2], // Matcha
        quantity: 1,
        selectedOptions: [INITIAL_FOOD_ITEMS[2].customizationOptions![1]] // Vanilla Extract
      }
    ],
    subtotal: 36.75,
    tax: 3.12,
    discount: 5.51, // 15% discount using APPLEPAY15
    total: 34.36,
    status: 'Preparing',
    notes: 'Please double-bag.',
    paymentMethod: 'apple_pay',
    paymentStatus: 'Received',
    createdAt: '2026-07-17T10:15:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-17T10:15:00Z', title: 'Payment Started', description: 'Payment successfully processed through Apple Pay.' },
      { status: 'Preparing', timestamp: '2026-07-17T10:18:00Z', title: 'Preparing Food', description: 'Kitchen started preparation.' }
    ]
  },
  {
    id: '1002',
    customerName: 'Michael Chen',
    customerPhone: '+1 (555) 723-4491',
    tableNumber: 'Table 9',
    isPickup: false,
    items: [
      {
        id: 'item-2-plain',
        foodItem: INITIAL_FOOD_ITEMS[1], // Wagyu Burger
        quantity: 1,
        selectedOptions: []
      },
      {
        id: 'item-8-top-19',
        foodItem: INITIAL_FOOD_ITEMS[7], // Truffle fries
        quantity: 1,
        selectedOptions: [INITIAL_FOOD_ITEMS[7].customizationOptions![0]] // Extra Truffle Aioli
      }
    ],
    subtotal: 39.00,
    tax: 3.32,
    discount: 0.00,
    total: 42.32,
    status: 'Pending',
    notes: 'No salt on the fries please.',
    paymentMethod: 'apple_pay',
    paymentStatus: 'Received',
    createdAt: '2026-07-17T10:28:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-17T10:28:00Z', title: 'Payment Started', description: 'Payment successfully processed through Apple Pay.' }
    ]
  },
  {
    id: '1003',
    customerName: 'Liam O\'Connor',
    customerPhone: '+1 (555) 881-2094',
    isPickup: true,
    items: [
      {
        id: 'item-6-plain',
        foodItem: INITIAL_FOOD_ITEMS[5], // Salmon bowl
        quantity: 2,
        selectedOptions: []
      }
    ],
    subtotal: 53.00,
    tax: 4.51,
    discount: 10.00, // BITE10
    total: 47.51,
    status: 'Ready',
    paymentMethod: 'card',
    paymentStatus: 'Received',
    createdAt: '2026-07-17T09:45:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-17T09:45:00Z', title: 'Payment Started', description: 'Payment accepted via credit card terminal.' },
      { status: 'Preparing', timestamp: '2026-07-17T09:50:00Z', title: 'Preparing Food', description: 'Kitchen started preparation.' },
      { status: 'Ready', timestamp: '2026-07-17T10:05:00Z', title: 'Food Ready', description: 'Order packaged and ready at pickup counter.' }
    ]
  }
];
