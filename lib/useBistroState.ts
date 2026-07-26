'use client';

import { useState, useEffect, useCallback } from 'react';
import { FoodItem, Order, Offer, Customer, Notification } from './types';
import { INITIAL_FOOD_ITEMS, INITIAL_ORDERS, INITIAL_OFFERS, INITIAL_CUSTOMERS } from './data';

export function useBistroState() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  const [foodItems, setFoodItems] = useState<FoodItem[]>(INITIAL_FOOD_ITEMS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [offers, setOffers] = useState<Offer[]>(INITIAL_OFFERS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Load from localStorage on mount (Client-side only)
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const CURRENT_VERSION = 'v2_inr';
        const savedVersion = localStorage.getItem('bite_bistro_version');
        
        if (savedVersion !== CURRENT_VERSION) {
          localStorage.removeItem('bite_food_items');
          localStorage.removeItem('bite_orders');
          localStorage.removeItem('bite_offers');
          localStorage.removeItem('bite_customers');
          localStorage.removeItem('bite_notifications');
          localStorage.setItem('bite_bistro_version', CURRENT_VERSION);
        }

        const savedFood = localStorage.getItem('bite_food_items');
        if (savedFood) {
          setFoodItems(JSON.parse(savedFood));
        } else {
          localStorage.setItem('bite_food_items', JSON.stringify(INITIAL_FOOD_ITEMS));
        }

        const savedOrders = localStorage.getItem('bite_orders');
        if (savedOrders) {
          setOrders(JSON.parse(savedOrders));
        } else {
          localStorage.setItem('bite_orders', JSON.stringify(INITIAL_ORDERS));
        }

        const savedOffers = localStorage.getItem('bite_offers');
        if (savedOffers) {
          setOffers(JSON.parse(savedOffers));
        } else {
          localStorage.setItem('bite_offers', JSON.stringify(INITIAL_OFFERS));
        }

        const savedCustomers = localStorage.getItem('bite_customers');
        if (savedCustomers) {
          setCustomers(JSON.parse(savedCustomers));
        } else {
          localStorage.setItem('bite_customers', JSON.stringify(INITIAL_CUSTOMERS));
        }

        const savedNotifs = localStorage.getItem('bite_notifications');
        const initialNotifs = [
          {
            id: 'notif-1',
            type: 'new_order' as const,
            title: 'Bite Platform Ready',
            message: 'System loaded. Access customer experience at /user and the Bistro dashboard at /admin.',
            timestamp: 'Just now',
            isRead: false
          }
        ];
        if (savedNotifs) {
          setNotifications(JSON.parse(savedNotifs));
        } else {
          localStorage.setItem('bite_notifications', JSON.stringify(initialNotifs));
          setNotifications(initialNotifs);
        }
      } catch (err) {
        console.error('Error loading or initializing localStorage:', err);
        // Fallback safety to default data if anything corrupts
        setFoodItems(INITIAL_FOOD_ITEMS);
        setOrders(INITIAL_ORDERS);
        setOffers(INITIAL_OFFERS);
        setCustomers(INITIAL_CUSTOMERS);
        setNotifications([
          {
            id: 'notif-1',
            type: 'new_order' as const,
            title: 'Bite Platform Ready',
            message: 'System loaded. Access customer experience at /user and the Bistro dashboard at /admin.',
            timestamp: 'Just now',
            isRead: false
          }
        ]);
      } finally {
        setIsLoaded(true);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('bite_food_items', JSON.stringify(foodItems));
  }, [foodItems, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('bite_orders', JSON.stringify(orders));
  }, [orders, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('bite_offers', JSON.stringify(offers));
  }, [offers, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('bite_customers', JSON.stringify(customers));
  }, [customers, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem('bite_notifications', JSON.stringify(notifications));
  }, [notifications, isLoaded]);

  // Real-time synchronization across different tabs/windows using the 'storage' event!
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (!e.newValue) return;
      try {
        if (e.key === 'bite_food_items') setFoodItems(JSON.parse(e.newValue));
        if (e.key === 'bite_orders') setOrders(JSON.parse(e.newValue));
        if (e.key === 'bite_offers') setOffers(JSON.parse(e.newValue));
        if (e.key === 'bite_customers') setCustomers(JSON.parse(e.newValue));
        if (e.key === 'bite_notifications') setNotifications(JSON.parse(e.newValue));
      } catch (err) {
        console.error('Error syncing localStorage:', err);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const placeOrder = useCallback((newOrder: Order) => {
    setOrders(prev => {
      const updated = [newOrder, ...prev];
      localStorage.setItem('bite_orders', JSON.stringify(updated));
      return updated;
    });

    const newAlert: Notification = {
      id: Math.random().toString(),
      type: 'new_order',
      title: 'New Order Received',
      message: `Order #${newOrder.id} for ₹${newOrder.total.toFixed(2)} placed by ${newOrder.customerName}.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false,
      orderId: newOrder.id
    };

    setNotifications(prev => {
      const updated = [newAlert, ...prev];
      localStorage.setItem('bite_notifications', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addNotification = useCallback((newNotif: Notification) => {
    setNotifications(prev => {
      const updated = [newNotif, ...prev];
      localStorage.setItem('bite_notifications', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const markNotificationsAsRead = useCallback(() => {
    setNotifications(prev => {
      const updated = prev.map(n => ({ ...n, isRead: true }));
      localStorage.setItem('bite_notifications', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return {
    isLoaded,
    foodItems,
    setFoodItems,
    orders,
    setOrders,
    offers,
    setOffers,
    customers,
    setCustomers,
    notifications,
    setNotifications,
    placeOrder,
    addNotification,
    markNotificationsAsRead
  };
}
