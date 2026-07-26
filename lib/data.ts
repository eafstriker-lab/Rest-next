import { FoodItem, Offer, Customer, Order } from './types';

export const INITIAL_FOOD_ITEMS: FoodItem[] = [
  {
    id: 'item-1',
    name: 'Tandoori Paneer & Burrata Pizza',
    description: 'Fresh hand-stretched Neapolitan crust topped with clay-oven roasted spiced paneer, creamy local burrata, organic tomato pomodoro, and wild mint chutney drizzle.',
    price: 540.00,
    category: 'Pizza',
    isVeg: true,
    rating: 4.9,
    prepTime: 12,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-1', name: 'Extra Spiced Paneer', price: 120.00 },
      { id: 'top-2', name: 'Wild Mushrooms', price: 60.00 },
      { id: 'top-3', name: 'Gluten-Free Crust', price: 90.00 }
    ]
  },
  {
    id: 'item-2',
    name: 'Gourmet Butter Chicken Burger',
    description: 'Tender tandoori chicken fillet steeped in rich, velvety makhani butter sauce, melted Swiss cheese, caramelized onions, inside a toasted artisanal brioche bun.',
    price: 480.00,
    category: 'Burger',
    isVeg: false,
    rating: 4.8,
    prepTime: 15,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-4', name: 'Avocado Slices', price: 80.00 },
      { id: 'top-5', name: 'Double Chicken Patty', price: 180.00 },
      { id: 'top-6', name: 'Aged White Cheddar', price: 50.00 }
    ]
  },
  {
    id: 'item-3',
    name: 'Cardamom Masala Chai Latte',
    description: 'Premium hand-plucked Assam tea brewed with freshly crushed cardamom, ginger, and cinnamon, steamed with organic creamy milk.',
    price: 160.00,
    category: 'Coffee',
    isVeg: true,
    rating: 4.7,
    prepTime: 5,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-7', name: 'Espresso Shot (Dirty)', price: 40.00 },
      { id: 'top-8', name: 'Vanilla Bean Extract', price: 20.00 },
      { id: 'top-9', name: 'Extra Ice', price: 0.00 }
    ]
  },
  {
    id: 'item-4',
    name: 'Kesar Rasmalai Crème Brûlée',
    description: 'Velvety saffron-infused custard base topped with a perfectly caramelized, hand-shattered sugar shell, served with sweet milk dumplings.',
    price: 280.00,
    category: 'Desserts',
    isVeg: true,
    rating: 4.9,
    prepTime: 6,
    image: 'https://images.unsplash.com/photo-1516685018646-549198525c1b?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-10', name: 'Fresh Pistachio Compote', price: 50.00 },
      { id: 'top-11', name: 'Saffron Rabdi Drizzle', price: 30.00 }
    ]
  },
  {
    id: 'item-5',
    name: 'Cold-Pressed Kokum & Hibiscus Elixir',
    description: 'Slow cold-brewed crimson hibiscus flowers infused with SPARKLING carbonated water, coastal kokum extract, fresh lime juice, and wild organic mint leaves.',
    price: 150.00,
    category: 'Drinks',
    isVeg: true,
    rating: 4.6,
    prepTime: 4,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-12', name: 'Substitute with Coconut Water', price: 40.00 },
      { id: 'top-13', name: 'Less Sweet', price: 0.00 }
    ]
  },
  {
    id: 'item-6',
    name: 'Tandoori Salmon & Quinoa Bowl',
    description: 'Clay-oven baked salmon fillet served over tri-color organic quinoa, toasted pumpkin seeds, crisp English cucumbers, and green-chilli mint crema.',
    price: 650.00,
    category: 'Meals',
    isVeg: false,
    rating: 4.9,
    prepTime: 18,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-14', name: 'Poached Organic Egg', price: 50.00 },
      { id: 'top-15', name: 'Extra Grilled Salmon Fillet', price: 250.00 },
      { id: 'top-16', name: 'Spicy Mint Dressing', price: 20.00 }
    ]
  },
  {
    id: 'item-7',
    name: 'Crispy Paneer & Avocado Wrap',
    description: 'Lightly grilled spiced paneer cubes wrapped in a fresh spinach flatbread with mashed avocado, organic heirloom tomatoes, and wild garlic hummus.',
    price: 320.00,
    category: 'Wraps',
    isVeg: true,
    rating: 4.7,
    prepTime: 10,
    image: 'https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-17', name: 'Add Smoked Chicken Strips', price: 80.00 },
      { id: 'top-18', name: 'Extra Hummus Spread', price: 20.00 }
    ]
  },
  {
    id: 'item-8',
    name: 'Hand-Cut Peri-Peri Masala Fries',
    description: 'Triple-cooked potato wedges tossed in spicy peri-peri masala, parmigiano-reggiano, and freshly chopped garden rosemary.',
    price: 190.00,
    category: 'Sides',
    isVeg: true,
    rating: 4.8,
    prepTime: 8,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80',
    isAvailable: true,
    customizationOptions: [
      { id: 'top-19', name: 'Extra Masala Mayo Dip', price: 40.00 },
      { id: 'top-20', name: 'Spicy Cajun Seasoning', price: 0.00 }
    ]
  }
];

export const INITIAL_OFFERS: Offer[] = [
  {
    id: 'offer-1',
    code: 'BISTRO15',
    discountType: 'percent',
    value: 15,
    minOrder: 1000.00,
    startDate: '2026-07-01',
    endDate: '2026-08-31',
    isActive: true
  },
  {
    id: 'offer-2',
    code: 'BITE100',
    discountType: 'fixed',
    value: 100,
    minOrder: 1200.00,
    startDate: '2026-07-01',
    endDate: '2026-07-31',
    isActive: true
  },
  {
    id: 'offer-3',
    code: 'SUNDAYOATS',
    discountType: 'percent',
    value: 20,
    minOrder: 400.00,
    startDate: '2026-07-10',
    endDate: '2026-08-15',
    isActive: false
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Ananya Sharma',
    phone: '+91 98765 43210',
    email: 'ananya.sharma@bistro.com',
    totalOrders: 16,
    totalSpent: 9846.00,
    favoriteItems: ['Tandoori Paneer & Burrata Pizza', 'Cardamom Masala Chai Latte'],
    orderHistory: [
      { orderId: 'ord-101', date: '2026-07-15', total: 720.00 },
      { orderId: 'ord-98', date: '2026-07-10', total: 980.00 }
    ]
  },
  {
    id: 'cust-2',
    name: 'Rahul Verma',
    phone: '+91 91234 56789',
    email: 'rahul.verma@bistro.com',
    totalOrders: 10,
    totalSpent: 6299.00,
    favoriteItems: ['Gourmet Butter Chicken Burger', 'Hand-Cut Peri-Peri Masala Fries'],
    orderHistory: [
      { orderId: 'ord-102', date: '2026-07-16', total: 850.00 }
    ]
  },
  {
    id: 'cust-3',
    name: 'Priya Patel',
    phone: '+91 99887 76655',
    email: 'priya.patel@bistro.com',
    totalOrders: 24,
    totalSpent: 14312.00,
    favoriteItems: ['Tandoori Salmon & Quinoa Bowl', 'Cold-Pressed Kokum & Hibiscus Elixir'],
    orderHistory: [
      { orderId: 'ord-103', date: '2026-07-17', total: 680.00 }
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '994',
    customerName: 'Priya Patel',
    customerPhone: '+91 99887 76655',
    isPickup: true,
    items: [
      {
        id: 'item-6-plain',
        foodItem: INITIAL_FOOD_ITEMS[5],
        quantity: 1,
        selectedOptions: []
      },
      {
        id: 'item-5-plain',
        foodItem: INITIAL_FOOD_ITEMS[4],
        quantity: 1,
        selectedOptions: []
      }
    ],
    subtotal: 800.00,
    tax: 40.00,
    discount: 0.00,
    total: 840.00,
    status: 'Completed',
    paymentMethod: 'app',
    paymentStatus: 'Received',
    createdAt: '2026-07-15T12:30:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-15T12:30:00Z', title: 'Payment Confirmed', description: 'Payment of ₹840.00 received via UPI.' },
      { status: 'Preparing', timestamp: '2026-07-15T12:32:00Z', title: 'Preparing', description: 'Kitchen prepared fresh ingredients.' },
      { status: 'Ready', timestamp: '2026-07-15T12:45:00Z', title: 'Ready', description: 'Order packaged for pickup.' },
      { status: 'Completed', timestamp: '2026-07-15T12:50:00Z', title: 'Handed Over', description: 'Enjoy your meal!' }
    ]
  },
  {
    id: '995',
    customerName: 'Rahul Verma',
    customerPhone: '+91 91234 56789',
    isPickup: false,
    tableNumber: 'Table 9',
    items: [
      {
        id: 'item-2-plain',
        foodItem: INITIAL_FOOD_ITEMS[1],
        quantity: 2,
        selectedOptions: []
      },
      {
        id: 'item-8-top-19',
        foodItem: INITIAL_FOOD_ITEMS[7],
        quantity: 2,
        selectedOptions: [INITIAL_FOOD_ITEMS[7].customizationOptions![0]]
      }
    ],
    subtotal: 1340.00,
    tax: 67.00,
    discount: 100.00,
    total: 1307.00,
    status: 'Completed',
    paymentMethod: 'app',
    paymentStatus: 'Received',
    createdAt: '2026-07-15T18:45:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-15T18:45:00Z', title: 'Payment Confirmed', description: 'Payment of ₹1307.00 received via UPI.' },
      { status: 'Preparing', timestamp: '2026-07-15T18:48:00Z', title: 'Preparing', description: 'Kitchen prepared 2 butter chicken burgers.' },
      { status: 'Ready', timestamp: '2026-07-15T19:05:00Z', title: 'Ready', description: 'Food ready.' },
      { status: 'Completed', timestamp: '2026-07-15T19:10:00Z', title: 'Handed Over', description: 'Enjoy your meal!' }
    ]
  },
  {
    id: '996',
    customerName: 'Ananya Sharma',
    customerPhone: '+91 98765 43210',
    isPickup: false,
    tableNumber: 'Table 4',
    items: [
      {
        id: 'item-1-plain',
        foodItem: INITIAL_FOOD_ITEMS[0],
        quantity: 1,
        selectedOptions: []
      },
      {
        id: 'item-3-plain',
        foodItem: INITIAL_FOOD_ITEMS[2],
        quantity: 1,
        selectedOptions: []
      }
    ],
    subtotal: 700.00,
    tax: 35.00,
    discount: 0.00,
    total: 735.00,
    status: 'Completed',
    paymentMethod: 'counter',
    paymentStatus: 'Received',
    createdAt: '2026-07-16T13:20:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-16T13:20:00Z', title: 'Order Received', description: 'Order submitted.' },
      { status: 'Preparing', timestamp: '2026-07-16T13:22:00Z', title: 'Preparing', description: 'Kitchen cooked.' },
      { status: 'Ready', timestamp: '2026-07-16T13:35:00Z', title: 'Ready', description: 'Ready.' },
      { status: 'Completed', timestamp: '2026-07-16T13:40:00Z', title: 'Completed', description: 'Paid at counter.' }
    ]
  },
  {
    id: '997',
    customerName: 'Aditya Nair',
    customerPhone: '+91 95432 10987',
    isPickup: true,
    items: [
      {
        id: 'item-7-plain',
        foodItem: INITIAL_FOOD_ITEMS[6],
        quantity: 2,
        selectedOptions: []
      },
      {
        id: 'item-8-plain',
        foodItem: INITIAL_FOOD_ITEMS[7],
        quantity: 1,
        selectedOptions: []
      }
    ],
    subtotal: 830.00,
    tax: 41.50,
    discount: 0.00,
    total: 871.50,
    status: 'Completed',
    paymentMethod: 'app',
    paymentStatus: 'Received',
    createdAt: '2026-07-17T14:15:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-17T14:15:00Z', title: 'Paid', description: 'Paid' },
      { status: 'Completed', timestamp: '2026-07-17T14:35:00Z', title: 'Completed', description: 'Completed' }
    ]
  },
  {
    id: '998',
    customerName: 'Priya Patel',
    customerPhone: '+91 99887 76655',
    isPickup: false,
    tableNumber: 'Table 1',
    items: [
      {
        id: 'item-1-plain',
        foodItem: INITIAL_FOOD_ITEMS[0],
        quantity: 2,
        selectedOptions: []
      }
    ],
    subtotal: 1080.00,
    tax: 54.00,
    discount: 162.00,
    total: 972.00,
    status: 'Completed',
    paymentMethod: 'app',
    paymentStatus: 'Received',
    createdAt: '2026-07-18T19:30:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-18T19:30:00Z', title: 'Paid', description: 'Paid' },
      { status: 'Completed', timestamp: '2026-07-18T19:55:00Z', title: 'Completed', description: 'Completed' }
    ]
  },
  {
    id: '999',
    customerName: 'Rahul Verma',
    customerPhone: '+91 91234 56789',
    isPickup: false,
    tableNumber: 'Table 2',
    items: [
      {
        id: 'item-2-plain',
        foodItem: INITIAL_FOOD_ITEMS[1],
        quantity: 1,
        selectedOptions: []
      },
      {
        id: 'item-8-plain',
        foodItem: INITIAL_FOOD_ITEMS[7],
        quantity: 1,
        selectedOptions: []
      },
      {
        id: 'item-3-plain',
        foodItem: INITIAL_FOOD_ITEMS[2],
        quantity: 1,
        selectedOptions: []
      }
    ],
    subtotal: 830.00,
    tax: 41.50,
    discount: 0.00,
    total: 871.50,
    status: 'Completed',
    paymentMethod: 'app',
    paymentStatus: 'Received',
    createdAt: '2026-07-19T13:10:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-19T13:10:00Z', title: 'Paid', description: 'Paid' },
      { status: 'Completed', timestamp: '2026-07-19T13:30:00Z', title: 'Completed', description: 'Completed' }
    ]
  },
  {
    id: '1000',
    customerName: 'Ananya Sharma',
    customerPhone: '+91 98765 43210',
    isPickup: false,
    tableNumber: 'Table 5',
    items: [
      {
        id: 'item-1-plain',
        foodItem: INITIAL_FOOD_ITEMS[0],
        quantity: 1,
        selectedOptions: []
      },
      {
        id: 'item-4-plain',
        foodItem: INITIAL_FOOD_ITEMS[3],
        quantity: 1,
        selectedOptions: []
      }
    ],
    subtotal: 820.00,
    tax: 41.00,
    discount: 0.00,
    total: 861.00,
    status: 'Completed',
    paymentMethod: 'app',
    paymentStatus: 'Received',
    createdAt: '2026-07-20T20:15:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-20T20:15:00Z', title: 'Paid', description: 'Paid' },
      { status: 'Completed', timestamp: '2026-07-20T20:40:00Z', title: 'Completed', description: 'Completed' }
    ]
  },
  {
    id: '1001',
    customerName: 'Ananya Sharma',
    customerPhone: '+91 98765 43210',
    tableNumber: 'Table 4',
    isPickup: false,
    items: [
      {
        id: 'item-1-top-1',
        foodItem: INITIAL_FOOD_ITEMS[0],
        quantity: 1,
        selectedOptions: [INITIAL_FOOD_ITEMS[0].customizationOptions![0]],
        specialInstructions: 'Please make the paneer extra soft.'
      },
      {
        id: 'item-3-top-8',
        foodItem: INITIAL_FOOD_ITEMS[2],
        quantity: 1,
        selectedOptions: [INITIAL_FOOD_ITEMS[2].customizationOptions![1]]
      }
    ],
    subtotal: 840.00,
    tax: 42.00,
    discount: 126.00,
    total: 756.00,
    status: 'Preparing',
    notes: 'Serve with extra green chutney.',
    paymentMethod: 'app',
    paymentStatus: 'Received',
    createdAt: '2026-07-21T10:15:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-21T10:15:00Z', title: 'Payment Confirmed', description: 'Payment of ₹756.00 successfully authorized via UPI (Razorpay).' },
      { status: 'Preparing', timestamp: '2026-07-21T10:18:00Z', title: 'Preparing Food', description: 'Kitchen started preparation.' }
    ]
  },
  {
    id: '1002',
    customerName: 'Rahul Verma',
    customerPhone: '+91 91234 56789',
    tableNumber: 'Table 9',
    isPickup: false,
    items: [
      {
        id: 'item-2-plain',
        foodItem: INITIAL_FOOD_ITEMS[1],
        quantity: 1,
        selectedOptions: []
      },
      {
        id: 'item-8-top-19',
        foodItem: INITIAL_FOOD_ITEMS[7],
        quantity: 1,
        selectedOptions: [INITIAL_FOOD_ITEMS[7].customizationOptions![0]]
      }
    ],
    subtotal: 710.00,
    tax: 35.50,
    discount: 0.00,
    total: 745.50,
    status: 'Pending',
    notes: 'No salt on the fries please.',
    paymentMethod: 'app',
    paymentStatus: 'Received',
    createdAt: '2026-07-21T10:28:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-21T10:28:00Z', title: 'Payment Confirmed', description: 'Payment of ₹745.50 successfully authorized via UPI (Razorpay).' }
    ]
  },
  {
    id: '1003',
    customerName: 'Aditya Nair',
    customerPhone: '+91 95432 10987',
    isPickup: true,
    items: [
      {
        id: 'item-6-plain',
        foodItem: INITIAL_FOOD_ITEMS[5],
        quantity: 2,
        selectedOptions: []
      }
    ],
    subtotal: 1300.00,
    tax: 65.00,
    discount: 100.00,
    total: 1265.00,
    status: 'Ready',
    paymentMethod: 'card',
    paymentStatus: 'Received',
    createdAt: '2026-07-21T09:45:00Z',
    timeline: [
      { status: 'Pending', timestamp: '2026-07-21T09:45:00Z', title: 'Payment Started', description: 'Payment accepted via credit card terminal.' },
      { status: 'Preparing', timestamp: '2026-07-21T09:50:00Z', title: 'Preparing Food', description: 'Kitchen started preparation.' },
      { status: 'Ready', timestamp: '2026-07-21T10:05:00Z', title: 'Food Ready', description: 'Order packaged and ready at pickup counter.' }
    ]
  }
];
