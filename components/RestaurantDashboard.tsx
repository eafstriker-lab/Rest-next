import React, { useState, useMemo } from 'react';
import { 
  DollarSign, ShoppingBag, Users, Bell, AlertTriangle, Check, X, Clock, Play, CheckCircle2, ChevronRight,
  TrendingUp, Award, Utensils, MessageSquare, Plus, Edit, Trash, Percent, Tag, Search, Filter, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { FoodItem, Order, Offer, Customer, Notification, OrderStatus } from '@/lib/types';

function generateUniqueId(): string {
  return `${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
}

interface RestaurantDashboardProps {
  foodItems: FoodItem[];
  onUpdateFoodItems: (items: FoodItem[]) => void;
  orders: Order[];
  onUpdateOrders: (orders: Order[]) => void;
  offers: Offer[];
  onUpdateOffers: (offers: Offer[]) => void;
  customers: Customer[];
  onUpdateCustomers: (customers: Customer[]) => void;
  notifications: Notification[];
  onMarkNotificationsAsRead: () => void;
  onAddNotification: (notif: Notification) => void;
}

export default function RestaurantDashboard({
  foodItems,
  onUpdateFoodItems,
  orders,
  onUpdateOrders,
  offers,
  onUpdateOffers,
  customers,
  onUpdateCustomers,
  notifications,
  onMarkNotificationsAsRead,
  onAddNotification
}: RestaurantDashboardProps) {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'menu' | 'promos' | 'crm'>('dashboard');

  // Filters
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('All');
  const [menuSearchQuery, setMenuSearchQuery] = useState<string>('');
  const [crmSearchQuery, setCrmSearchQuery] = useState<string>('');
  const [orderSearchQuery, setOrderSearchQuery] = useState<string>('');

  // Modals state
  const [isNewItemModalOpen, setIsNewItemModalOpen] = useState<boolean>(false);
  const [isNewOfferModalOpen, setIsNewOfferModalOpen] = useState<boolean>(false);
  const [activeOrderDetails, setActiveOrderDetails] = useState<Order | null>(null);

  // New Item Form state
  const [newItemName, setNewItemName] = useState<string>('');
  const [newItemDesc, setNewItemDesc] = useState<string>('');
  const [newItemPrice, setNewItemPrice] = useState<number>(10);
  const [newItemCategory, setNewItemCategory] = useState<string>('Pizza');
  const [newItemVeg, setNewItemVeg] = useState<boolean>(true);
  const [newItemPrepTime, setNewItemPrepTime] = useState<number>(10);
  const [newItemImage, setNewItemImage] = useState<string>('');

  // New Promo Form state
  const [newOfferCode, setNewOfferCode] = useState<string>('');
  const [newOfferType, setNewOfferType] = useState<'percent' | 'fixed'>('percent');
  const [newOfferValue, setNewOfferValue] = useState<number>(15);
  const [newOfferMinOrder, setNewOfferMinOrder] = useState<number>(40);
  const [newOfferStart, setNewOfferStart] = useState<string>('2026-07-20');
  const [newOfferEnd, setNewOfferEnd] = useState<string>('2026-08-31');

  // Filtered lists
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesStatus = orderStatusFilter === 'All' ? true :
                            orderStatusFilter === 'Active' ? ['Pending', 'Preparing', 'Ready'].includes(order.status) :
                            order.status === orderStatusFilter;
      
      const query = orderSearchQuery.toLowerCase().trim();
      const matchesSearch = query === '' || 
                            order.id.toLowerCase().includes(query) ||
                            order.customerName.toLowerCase().includes(query) ||
                            order.customerPhone.includes(query) ||
                            (order.tableNumber && order.tableNumber.toLowerCase().includes(query)) ||
                            order.items.some(it => it.foodItem.name.toLowerCase().includes(query));
      
      return matchesStatus && matchesSearch;
    });
  }, [orders, orderStatusFilter, orderSearchQuery]);

  const filteredMenuItems = useMemo(() => {
    return foodItems.filter(item => 
      item.name.toLowerCase().includes(menuSearchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(menuSearchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(menuSearchQuery.toLowerCase())
    );
  }, [foodItems, menuSearchQuery]);

  const filteredCustomers = useMemo(() => {
    return customers.filter(cust => 
      cust.name.toLowerCase().includes(crmSearchQuery.toLowerCase()) ||
      cust.phone.includes(crmSearchQuery) ||
      cust.email.toLowerCase().includes(crmSearchQuery.toLowerCase())
    );
  }, [customers, crmSearchQuery]);

  // Analytics Calculations
  const metrics = useMemo(() => {
    const completedOrders = orders.filter(o => o.status === 'Completed');
    const totalRevenue = completedOrders.reduce((sum, o) => sum + o.total, 0);
    const totalTax = completedOrders.reduce((sum, o) => sum + o.tax, 0);
    const netRevenue = totalRevenue - totalTax;
    
    // Average Order Value
    const aov = completedOrders.length > 0 ? (totalRevenue / completedOrders.length) : 0;
    
    // Total items sold
    const itemsSold = completedOrders.reduce((sum, o) => 
      sum + o.items.reduce((acc, i) => acc + i.quantity, 0)
    , 0);

    return {
      grossRevenue: totalRevenue,
      netRevenue: netRevenue,
      aov: aov,
      itemsSold: itemsSold,
      completedCount: completedOrders.length,
      activeCount: orders.filter(o => ['Pending', 'Preparing', 'Ready'].includes(o.status)).length
    };
  }, [orders]);

  // Chart: Revenue trend (grouped by day)
  const revenueChartData = useMemo(() => {
    const groups: { [key: string]: number } = {};
    orders.filter(o => o.status === 'Completed').forEach(order => {
      const date = order.createdAt.split('T')[0] || '2026-07-17';
      const formattedDate = new Date(date).toLocaleDateString([], { month: 'short', day: 'numeric' });
      groups[formattedDate] = (groups[formattedDate] || 0) + order.total;
    });

    // Sort or map
    return Object.keys(groups).map(day => ({
      name: day,
      revenue: Number(groups[day].toFixed(2))
    }));
  }, [orders]);

  // Chart: Best-selling categories (grouped by categories)
  const categoryChartData = useMemo(() => {
    const groups: { [key: string]: number } = {};
    orders.filter(o => o.status === 'Completed').forEach(order => {
      order.items.forEach(cartItem => {
        const cat = cartItem.foodItem.category;
        groups[cat] = (groups[cat] || 0) + cartItem.quantity;
      });
    });

    return Object.keys(groups).map(cat => ({
      name: cat,
      sales: groups[cat]
    }));
  }, [orders]);

  // Top selling individual dishes list
  const topSellingDishes = useMemo(() => {
    const groups: { [key: string]: { name: string, count: number, img: string, price: number } } = {};
    orders.filter(o => o.status === 'Completed').forEach(order => {
      order.items.forEach(cartItem => {
        const item = cartItem.foodItem;
        if (!groups[item.id]) {
          groups[item.id] = { name: item.name, count: 0, img: item.image, price: item.price };
        }
        groups[item.id].count += cartItem.quantity;
      });
    });

    return Object.values(groups).sort((a, b) => b.count - a.count).slice(0, 5);
  }, [orders]);

  // ORDER STATE ACTIONS
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    // Generate notification for customer
    let timelineTitle = 'Order Updated';
    let timelineDesc = `Chef has updated order state to: ${newStatus}`;
    let notificationType: Notification['type'] = 'preparing';

    if (newStatus === 'Preparing') {
      timelineTitle = 'Preparing Food';
      timelineDesc = 'Kitchen started cooking your fresh meal.';
      notificationType = 'preparing';
    } else if (newStatus === 'Ready') {
      timelineTitle = 'Food Ready';
      timelineDesc = 'Your order is packaged and hot. Collect from pickup counter.';
      notificationType = 'ready';
    } else if (newStatus === 'Completed') {
      timelineTitle = 'Order Handed Over';
      timelineDesc = 'Enjoy your fresh meal. Come back soon!';
      notificationType = 'completed';
    } else if (newStatus === 'Cancelled') {
      timelineTitle = 'Order Cancelled';
      timelineDesc = 'Bistro team had to cancel. Refund requested.';
      notificationType = 'order_cancelled';
    }

    const updatedOrders = orders.map(order => {
      if (order.id === orderId) {
        const updatedTimeline = [
          ...order.timeline,
          { status: newStatus, timestamp: new Date().toISOString(), title: timelineTitle, description: timelineDesc }
        ];
        return { ...order, status: newStatus, timeline: updatedTimeline };
      }
      return order;
    });

    onUpdateOrders(updatedOrders);

    // Sync CRM Customer totalSpent and totalOrders on Completed
    if (newStatus === 'Completed') {
      const completedOrder = orders.find(o => o.id === orderId);
      if (completedOrder) {
        const updatedCustomers = customers.map(cust => {
          if (cust.name === completedOrder.customerName || cust.phone === completedOrder.customerPhone) {
            return {
              ...cust,
              totalOrders: cust.totalOrders + 1,
              totalSpent: cust.totalSpent + completedOrder.total,
              orderHistory: [
                ...cust.orderHistory,
                { orderId: completedOrder.id, date: new Date().toISOString().split('T')[0], total: completedOrder.total }
              ]
            };
          }
          return cust;
        });
        onUpdateCustomers(updatedCustomers);
      }
    }

    // Add notification back to list
    const actionNotif: Notification = {
      id: generateUniqueId(),
      type: notificationType,
      title: timelineTitle,
      message: `Order #${orderId} status changed to ${newStatus}.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false,
      orderId: orderId
    };
    onAddNotification(actionNotif);

    if (activeOrderDetails?.id === orderId) {
      setActiveOrderDetails(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  // MENU INVENTORY ACTIONS
  const handleToggleAvailability = (itemId: string) => {
    const updated = foodItems.map(item => {
      if (item.id === itemId) {
        const nextState = !item.isAvailable;
        if (!nextState) {
          // Out of stock trigger
          onAddNotification({
            id: Math.random().toString(),
            type: 'out_of_stock',
            title: 'Item Out of Stock',
            message: `${item.name} has been marked Unavailable by Manager.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isRead: false
          });
        }
        return { ...item, isAvailable: nextState };
      }
      return item;
    });
    onUpdateFoodItems(updated);
  };

  const handleCreateFoodItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName) return;

    const fallbackImage = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
    const createdItem: FoodItem = {
      id: `item-${foodItems.length + 101}`,
      name: newItemName,
      description: newItemDesc || 'Chef curated handcrafted artisanal bistro special.',
      price: newItemPrice,
      category: newItemCategory,
      isVeg: newItemVeg,
      rating: 4.8,
      prepTime: newItemPrepTime,
      image: newItemImage.trim() || fallbackImage,
      isAvailable: true,
      customizationOptions: newItemCategory === 'Pizza' || newItemCategory === 'Burger' ? [
        { id: `top-${generateUniqueId()}`, name: 'Extra Premium Cheese', price: 3.50 },
        { id: `top-${generateUniqueId()}`, name: 'Aged Double Bacon', price: 4.00 }
      ] : []
    };

    onUpdateFoodItems([createdItem, ...foodItems]);
    setIsNewItemModalOpen(false);

    // Reset Form
    setNewItemName('');
    setNewItemDesc('');
    setNewItemPrice(10);
    setNewItemPrepTime(10);
    setNewItemImage('');

    onAddNotification({
      id: generateUniqueId(),
      type: 'new_order',
      title: 'Dishes Menu Updated',
      message: `${createdItem.name} published successfully to customer app!`,
      timestamp: 'Just now',
      isRead: false
    });
  };

  const handleDeleteFoodItem = (id: string) => {
    if (confirm('Are you sure you want to delete this dish from the menu?')) {
      onUpdateFoodItems(foodItems.filter(item => item.id !== id));
    }
  };

  // OFFER CAMPAIGN ACTIONS
  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOfferCode) return;

    const createdOffer: Offer = {
      id: `offer-${offers.length + 101}`,
      code: newOfferCode.trim().toUpperCase(),
      discountType: newOfferType,
      value: newOfferValue,
      minOrder: newOfferMinOrder,
      startDate: newOfferStart,
      endDate: newOfferEnd,
      isActive: true
    };

    onUpdateOffers([createdOffer, ...offers]);
    setIsNewOfferModalOpen(false);

    // Reset Form
    setNewOfferCode('');
    setNewOfferValue(15);
    setNewOfferMinOrder(40);

    onAddNotification({
      id: Math.random().toString(),
      type: 'new_order',
      title: 'Promo Campaign Launched',
      message: `Coupon code ${createdOffer.code} is now live and claimable.`,
      timestamp: 'Just now',
      isRead: false
    });
  };

  const handleToggleOfferState = (id: string) => {
    onUpdateOffers(offers.map(o => o.id === id ? { ...o, isActive: !o.isActive } : o));
  };

  const handleDeleteOffer = (id: string) => {
    if (confirm('Are you sure you want to retire this discount offer?')) {
      onUpdateOffers(offers.filter(o => o.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-apple-gray font-sans pb-12 overflow-x-hidden" id="restaurant-dashboard-root">
      
      {/* GLOBAL BANNER NOTIFICATION BAR */}
      <nav className="glass-effect sticky top-0 z-40 border-b border-gray-200/50 px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 bg-apple-dark rounded-xl flex items-center justify-center text-white">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-heading font-extrabold text-lg text-apple-dark tracking-tight">Bistro Dashboard</h1>
              <span className="bg-red-50 text-apple-error text-[9px] font-poppins font-bold px-2 py-0.5 rounded-full border border-red-100 flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-apple-error animate-ping mr-1" />
                Live Hub
              </span>
            </div>
            <p className="text-xs text-gray-500 font-poppins">Cupertino HQ Branch #101</p>
          </div>
        </div>

        {/* TOP TABS NAVIGATION BAR */}
        <div className="flex space-x-1 bg-gray-200/50 p-1.5 rounded-2xl md:self-center">
          {(['dashboard', 'orders', 'menu', 'promos', 'crm'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 rounded-xl text-xs font-poppins font-semibold transition-all uppercase tracking-wide whitespace-nowrap ${
                activeTab === tab 
                  ? 'bg-white text-apple-dark shadow-sm' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              {tab === 'promos' ? 'Coupons' : tab}
            </button>
          ))}
        </div>

        {/* ALERTS / SYSTEM NOTIFICATION BOX */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button 
              onClick={onMarkNotificationsAsRead}
              className="w-11 h-11 bg-white hover:scale-105 active:scale-95 border border-gray-100 rounded-full flex items-center justify-center apple-shadow-sm transition-transform relative"
              title="System Notifications Feed"
            >
              <Bell className="w-5 h-5 text-gray-500 stroke-[1.8]" />
              {notifications.filter(n => !n.isRead).length > 0 && (
                <span className="absolute top-1 right-1 bg-apple-error text-white font-mono text-[9px] font-bold w-5 h-5 rounded-full border-2 border-white flex items-center justify-center animate-bounce">
                  {notifications.filter(n => !n.isRead).length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* WORKSPACE STAGE */}
      <main className="max-w-7xl mx-auto px-8 pt-8 space-y-8">
        
        {/* TAB 1: EXECUTIVE DASHBOARD REPORT */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in" id="dashboard-tab">
            
            {/* BIG METRICS BENTO GRID */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white p-6 rounded-3xl border border-gray-100 apple-shadow space-y-4">
                <div className="flex justify-between items-start">
                  <div className="bg-green-50 p-3 rounded-2xl text-apple-success">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-apple-success bg-green-50 px-2 py-1 rounded-full">+18.2%</span>
                </div>
                <div>
                  <p className="text-gray-400 font-poppins text-[10px] font-bold uppercase tracking-wider">Gross Sales</p>
                  <h3 className="font-heading font-extrabold text-2xl text-apple-dark mt-1">₹{metrics.grossRevenue.toFixed(2)}</h3>
                  <p className="text-[11px] text-gray-400 mt-1">Net Income: ₹{(metrics.netRevenue).toFixed(2)}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 apple-shadow space-y-4">
                <div className="flex justify-between items-start">
                  <div className="bg-blue-50 p-3 rounded-2xl text-apple-blue">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-apple-blue bg-blue-50 px-2 py-1 rounded-full">+12.5%</span>
                </div>
                <div>
                  <p className="text-gray-400 font-poppins text-[10px] font-bold uppercase tracking-wider">Completed Orders</p>
                  <h3 className="font-heading font-extrabold text-2xl text-apple-dark mt-1">{metrics.completedCount}</h3>
                  <p className="text-[11px] text-gray-400 mt-1">{metrics.activeCount} orders active in kitchen</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 apple-shadow space-y-4">
                <div className="flex justify-between items-start">
                  <div className="bg-amber-50 p-3 rounded-2xl text-apple-warning">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-apple-warning bg-amber-50 px-2 py-1 rounded-full">+4.3%</span>
                </div>
                <div>
                  <p className="text-gray-400 font-poppins text-[10px] font-bold uppercase tracking-wider">Avg Order Value</p>
                  <h3 className="font-heading font-extrabold text-2xl text-apple-dark mt-1">₹{metrics.aov.toFixed(2)}</h3>
                  <p className="text-[11px] text-gray-400 mt-1">Average spent per ticket</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 apple-shadow space-y-4">
                <div className="flex justify-between items-start">
                  <div className="bg-red-50 p-3 rounded-2xl text-apple-error">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-apple-error bg-red-50 px-2 py-1 rounded-full">+9.0%</span>
                </div>
                <div>
                  <p className="text-gray-400 font-poppins text-[10px] font-bold uppercase tracking-wider">Total Items Sold</p>
                  <h3 className="font-heading font-extrabold text-2xl text-apple-dark mt-1">{metrics.itemsSold}</h3>
                  <p className="text-[11px] text-gray-400 mt-1">Dishes served and completed</p>
                </div>
              </div>

            </div>

            {/* CHARTS GRAPHICS BLOCK */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* REVENUE GRAPH */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 apple-shadow lg:col-span-2 space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-apple-dark tracking-tight">Sales Over Time</h3>
                    <p className="font-roboto text-xs text-gray-400">Aggregated completed order totals</p>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-apple-gray p-1 rounded-xl text-[11px] font-poppins font-medium">
                    <span className="bg-white text-apple-dark shadow-sm px-2.5 py-1 rounded-lg">Gross Daily</span>
                  </div>
                </div>

                <div className="h-80 w-full">
                  {revenueChartData.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-gray-400 text-xs font-poppins">
                      No completed orders yet to chart.
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#007AFF" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#007AFF" stopOpacity={0.0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F5F5F7" />
                        <XAxis dataKey="name" stroke="#A3A3A3" fontSize={11} tickLine={false} />
                        <YAxis stroke="#A3A3A3" fontSize={11} tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#007AFF" strokeWidth={2} fillOpacity={1} fill="url(#revenueGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>

              {/* POPULAR DISHES AND CATEGORY COMPOSITION */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 apple-shadow space-y-6">
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-apple-dark tracking-tight">Top Sellers</h3>
                  <p className="font-roboto text-xs text-gray-400">Bestselling individual items</p>
                </div>

                {topSellingDishes.length === 0 ? (
                  <div className="text-gray-400 text-center py-12 text-xs font-poppins">
                    No items sold to record leaderboard.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {topSellingDishes.map((dish, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <img src={dish.img} alt={dish.name} className="w-10 h-10 rounded-xl object-cover" referrerPolicy="no-referrer" />
                          <div>
                            <h4 className="font-poppins font-semibold text-xs text-apple-dark line-clamp-1">{dish.name}</h4>
                            <p className="font-roboto text-[10px] text-gray-400">₹{dish.price.toFixed(2)} each</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="bg-apple-gray text-apple-dark font-mono text-xs font-bold px-2 py-1 rounded-lg">
                            {dish.count} sold
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* LIVE SYSTEM RECENT EVENTS FEED */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 apple-shadow space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-apple-dark tracking-tight">System Event Logger</h3>
                  <p className="font-roboto text-xs text-gray-400">Live background sync triggers</p>
                </div>
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                {notifications.length === 0 ? (
                  <div className="text-center py-6 text-xs text-gray-400">No events logged in database.</div>
                ) : (
                  notifications.map((notif, idx) => (
                    <div key={idx} className="flex items-start space-x-3.5 p-3 rounded-2xl hover:bg-apple-gray/30 transition-all border border-gray-50 text-xs">
                      <div className={`p-2 rounded-xl mt-0.5 ${
                        notif.type === 'new_order' ? 'bg-blue-50 text-apple-blue' :
                        notif.type === 'out_of_stock' ? 'bg-red-50 text-apple-error' :
                        'bg-green-50 text-apple-success'
                      }`}>
                        {notif.type === 'new_order' ? <DollarSign className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between">
                          <span className="font-poppins font-bold text-apple-dark leading-none">{notif.title}</span>
                          <span className="font-mono text-[9px] text-gray-400">{notif.timestamp}</span>
                        </div>
                        <p className="font-roboto text-gray-500 leading-relaxed">{notif.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: LIVE ORDERS KITCHEN SYSTEM */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fade-in" id="orders-tab">
            
            {/* SEARCH AND STATE FILTERS */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-gray-100 apple-shadow">
              {/* Search input */}
              <div className="relative flex-1 max-w-md w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  value={orderSearchQuery}
                  onChange={(e) => setOrderSearchQuery(e.target.value)}
                  placeholder="Search by ID, customer, phone, table or dish..." 
                  className="w-full bg-apple-gray border border-gray-100 rounded-2xl py-3 pl-10 pr-4 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue shadow-sm"
                />
              </div>

              {/* Filter buttons on right/end. Flex-wrap ensures they form rows on small screens */}
              <div className="flex flex-wrap lg:justify-end gap-1.5 w-full lg:w-auto">
                {['All', 'Active', 'Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'].map(filter => (
                  <button
                    key={filter}
                    onClick={() => setOrderStatusFilter(filter)}
                    className={`px-3.5 py-2 rounded-xl text-[11px] font-poppins font-semibold transition-all whitespace-nowrap flex-1 sm:flex-initial text-center ${
                      orderStatusFilter === filter 
                        ? 'bg-apple-dark text-white shadow-sm' 
                        : 'bg-apple-gray text-gray-500 hover:text-black border border-transparent hover:border-gray-200'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* ORDERS TICKETS DOCK */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 apple-shadow col-span-3">
                  <p className="font-poppins text-gray-400 text-sm">No orders matching the filter.</p>
                </div>
              ) : (
                filteredOrders.map(order => {
                  const isActive = ['Pending', 'Preparing', 'Ready'].includes(order.status);
                  return (
                    <div 
                      key={order.id} 
                      className={`bg-white rounded-3xl border transition-all flex flex-col justify-between overflow-hidden relative ${
                        isActive ? 'apple-shadow-lg border-apple-blue/10' : 'apple-shadow border-gray-100 opacity-80'
                      }`}
                    >
                      {/* Ticket Header */}
                      <div className="p-5 border-b border-gray-100/60 flex justify-between items-start">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-heading font-extrabold text-base text-apple-dark">Order #{order.id}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-poppins font-extrabold uppercase tracking-wider ${
                              order.isPickup ? 'bg-purple-50 text-purple-600 border border-purple-100' : 'bg-blue-50 text-apple-blue border border-blue-100'
                            }`}>
                              {order.isPickup ? 'Takeout' : `${order.tableNumber || 'Dine-in'}`}
                            </span>
                          </div>
                          <p className="font-roboto text-[10px] text-gray-400 mt-1">
                            {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {order.customerName}
                          </p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-poppins font-bold uppercase tracking-wider ${
                          order.status === 'Pending' ? 'bg-amber-50 text-amber-500 border border-amber-100' :
                          order.status === 'Preparing' ? 'bg-blue-50 text-apple-blue border border-blue-100' :
                          order.status === 'Ready' ? 'bg-green-50 text-apple-success border border-green-100 animate-pulse' :
                          order.status === 'Completed' ? 'bg-gray-100 text-gray-500' :
                          'bg-red-50 text-apple-error border border-red-100'
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      {/* Ticket Items List */}
                      <div className="p-5 flex-1 space-y-3">
                        {order.items.map((cartItem, idx) => (
                          <div key={idx} className="flex justify-between text-xs font-roboto">
                            <div className="space-y-0.5">
                              <span className="text-apple-dark font-medium">{cartItem.quantity}x {cartItem.foodItem.name}</span>
                              {cartItem.selectedOptions.length > 0 && (
                                <p className="text-[10px] text-gray-400">+ {cartItem.selectedOptions.map(o => o.name).join(', ')}</p>
                              )}
                              {cartItem.specialInstructions && (
                                <p className="text-[10px] text-orange-400 font-poppins bg-orange-50/50 p-1 rounded mt-0.5">&ldquo;{cartItem.specialInstructions}&rdquo;</p>
                              )}
                            </div>
                            <span className="text-gray-500">₹{(cartItem.foodItem.price * cartItem.quantity).toFixed(2)}</span>
                          </div>
                        ))}

                        {order.notes && (
                          <div className="bg-apple-gray rounded-xl p-3 text-[10px] text-gray-500 font-roboto leading-relaxed mt-2">
                            <strong>Note:</strong> &ldquo;{order.notes}&rdquo;
                          </div>
                        )}
                      </div>

                      {/* Price & Action Footer */}
                      <div className="p-5 bg-apple-gray/30 border-t border-gray-100/60 space-y-3.5">
                        <div className="flex justify-between items-center font-poppins text-xs font-bold text-apple-dark">
                          <span>Payment: {order.paymentMethod === 'app' ? 'UPI (Razorpay)' : order.paymentMethod === 'apple_pay' ? 'UPI (GPAY)' : order.paymentMethod === 'card' ? 'Card Terminal' : 'Pay Counter'}</span>
                          <span>Total: ₹{order.total.toFixed(2)}</span>
                        </div>

                        {/* Interactive state machine action buttons */}
                        {isActive && (
                          <div className="flex space-x-2">
                            {order.status === 'Pending' && (
                              <button 
                                onClick={() => handleUpdateOrderStatus(order.id, 'Preparing')}
                                className="flex-1 bg-apple-blue hover:bg-blue-600 text-white text-[11px] font-poppins font-bold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1"
                              >
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Accept & Cook</span>
                              </button>
                            )}

                            {order.status === 'Preparing' && (
                              <button 
                                onClick={() => handleUpdateOrderStatus(order.id, 'Ready')}
                                className="flex-1 bg-apple-success hover:bg-green-600 text-white text-[11px] font-poppins font-bold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1"
                              >
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                                <span>Ready to Serve</span>
                              </button>
                            )}

                            {order.status === 'Ready' && (
                              <button 
                                onClick={() => handleUpdateOrderStatus(order.id, 'Completed')}
                                className="flex-1 bg-apple-dark hover:bg-black text-white text-[11px] font-poppins font-bold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Complete Ticket</span>
                              </button>
                            )}

                            <button 
                              onClick={() => handleUpdateOrderStatus(order.id, 'Cancelled')}
                              className="w-10 h-10 border border-gray-200 hover:bg-red-50 hover:border-red-200 text-gray-400 hover:text-apple-error rounded-xl flex items-center justify-center transition-colors"
                              title="Cancel Order & Issue Refund"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        )}

        {/* TAB 3: DISHES MENU INVENTORY LIST */}
        {activeTab === 'menu' && (
          <div className="space-y-6 animate-fade-in" id="menu-tab">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4.5 h-4.5" />
                <input 
                  type="text" 
                  value={menuSearchQuery}
                  onChange={(e) => setMenuSearchQuery(e.target.value)}
                  placeholder="Search and edit menu database..." 
                  className="w-full bg-white border border-gray-100 rounded-xl py-3 pl-10 pr-4 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue"
                />
              </div>

              <button 
                onClick={() => setIsNewItemModalOpen(true)}
                className="bg-apple-dark hover:bg-black text-white text-xs font-poppins font-semibold py-3 px-5 rounded-xl transition-colors flex items-center space-x-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Dish</span>
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 apple-shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-poppins">
                  <thead>
                    <tr className="border-b border-gray-100 text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      <th className="p-5">Dish Details</th>
                      <th className="p-5">Category</th>
                      <th className="p-5">Price</th>
                      <th className="p-5">Cook Time</th>
                      <th className="p-5">Inventory Stock</th>
                      <th className="p-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-xs">
                    {filteredMenuItems.map(item => (
                      <tr key={item.id} className="hover:bg-apple-gray/20 transition-all">
                        <td className="p-5">
                          <div className="flex items-center space-x-3.5">
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" referrerPolicy="no-referrer" />
                            <div>
                              <h4 className="font-bold text-apple-dark text-sm leading-tight">{item.name}</h4>
                              <p className="font-roboto text-[11px] text-gray-400 leading-tight mt-1 max-w-sm line-clamp-1">{item.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-5">
                          <span className="bg-apple-gray text-apple-dark px-2.5 py-1 rounded-lg font-semibold text-[10px]">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-5 font-bold text-apple-dark">₹{item.price.toFixed(2)}</td>
                        <td className="p-5 text-gray-500 font-medium">{item.prepTime} mins</td>
                        <td className="p-5">
                          <button 
                            onClick={() => handleToggleAvailability(item.id)}
                            className={`px-3 py-1.5 rounded-xl font-bold text-[10px] transition-all uppercase tracking-wider ${
                              item.isAvailable 
                                ? 'bg-green-50 text-apple-success border border-green-100' 
                                : 'bg-red-50 text-apple-error border border-red-100'
                            }`}
                          >
                            {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                          </button>
                        </td>
                        <td className="p-5 text-right space-x-2">
                          <button 
                            onClick={() => handleDeleteFoodItem(item.id)}
                            className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-apple-error flex items-center justify-center transition-colors ml-auto"
                            title="Delete Item"
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: MARKETING DISCOUNT PROMOS */}
        {activeTab === 'promos' && (
          <div className="space-y-6 animate-fade-in" id="promos-tab">
            
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-heading font-extrabold text-lg text-apple-dark tracking-tight">Active Campaigns</h3>
                <p className="font-roboto text-xs text-gray-400">Manage client checkout coupon eligibility</p>
              </div>

              <button 
                onClick={() => setIsNewOfferModalOpen(true)}
                className="bg-apple-dark hover:bg-black text-white text-xs font-poppins font-semibold py-3 px-5 rounded-xl transition-colors flex items-center space-x-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Create Coupon</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.map(offer => (
                <div key={offer.id} className="bg-white rounded-3xl p-6 border border-gray-100 apple-shadow flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="bg-blue-50/50 p-3 rounded-2xl text-apple-blue flex items-center justify-center">
                        <Percent className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <button 
                        onClick={() => handleToggleOfferState(offer.id)}
                        className={`px-3 py-1 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                          offer.isActive 
                            ? 'bg-green-50 text-apple-success border border-green-100' 
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {offer.isActive ? 'Active' : 'Disabled'}
                      </button>
                    </div>

                    <div className="space-y-1">
                      <span className="font-mono text-xs text-gray-400 font-bold uppercase tracking-wider">Promo Code</span>
                      <h4 className="font-heading font-bold text-xl text-apple-dark tracking-tight uppercase font-mono">{offer.code}</h4>
                    </div>

                    <p className="font-roboto text-xs text-gray-500 leading-relaxed">
                      Enjoy <strong className="text-apple-dark">{offer.discountType === 'percent' ? `${offer.value}%` : `₹${offer.value}`} Off</strong> on orders with a minimum spent of <strong className="text-apple-dark">₹{offer.minOrder.toFixed(2)}</strong>.
                    </p>
                  </div>

                  <div className="border-t border-gray-50 pt-4 flex justify-between items-center">
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Expiry Range</span>
                      <p className="font-mono text-[10px] text-gray-500">{offer.startDate} to {offer.endDate}</p>
                    </div>

                    <button 
                      onClick={() => handleDeleteOffer(offer.id)}
                      className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-apple-error flex items-center justify-center transition-colors"
                      title="Retire Promo"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 5: CRM CLIENT PROFILES SYSTEM */}
        {activeTab === 'crm' && (
          <div className="space-y-6 animate-fade-in" id="crm-tab">
            
            <div className="relative max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4.5 h-4.5" />
              <input 
                type="text" 
                value={crmSearchQuery}
                onChange={(e) => setCrmSearchQuery(e.target.value)}
                placeholder="Search CRM customer registry..." 
                className="w-full bg-white border border-gray-100 rounded-xl py-3 pl-10 pr-4 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue"
              />
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 apple-shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-poppins">
                  <thead>
                    <tr className="border-b border-gray-100 text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      <th className="p-5">Customer Profile</th>
                      <th className="p-5">Contact Details</th>
                      <th className="p-5">Total Tickets</th>
                      <th className="p-5">Total Spent</th>
                      <th className="p-5">Favorite Dishes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-xs">
                    {filteredCustomers.map(cust => (
                      <tr key={cust.id} className="hover:bg-apple-gray/20 transition-all">
                        <td className="p-5">
                          <div className="flex items-center space-x-3.5">
                            <div className="w-10 h-10 rounded-full bg-apple-dark text-white font-bold flex items-center justify-center text-sm">
                              {cust.name.charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-bold text-apple-dark text-sm">{cust.name}</h4>
                              <p className="font-mono text-[9px] text-gray-400 mt-0.5">ID: {cust.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-5">
                          <p className="font-roboto text-apple-dark font-medium">{cust.phone}</p>
                          <p className="font-roboto text-[11px] text-gray-400 mt-0.5">{cust.email}</p>
                        </td>
                        <td className="p-5 font-bold text-apple-dark">{cust.totalOrders} orders</td>
                        <td className="p-5 font-extrabold text-apple-success">₹{cust.totalSpent.toFixed(2)}</td>
                        <td className="p-5">
                          <div className="flex flex-wrap gap-1">
                            {cust.favoriteItems.map((item, idx) => (
                              <span key={idx} className="bg-apple-gray text-apple-dark text-[10px] px-2 py-0.5 rounded font-medium">
                                {item}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* NEW DISH CREATION MODAL */}
      <AnimatePresence>
        {isNewItemModalOpen && (
          <>
            <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setIsNewItemModalOpen(false)} />
            <div className="fixed inset-0 flex items-center justify-center p-6 z-50">
              <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl relative space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <h3 className="font-heading font-bold text-base text-apple-dark">Add New Dish to Menu</h3>
                  <button onClick={() => setIsNewItemModalOpen(false)} className="text-gray-400 hover:text-black">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleCreateFoodItem} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Dish Name</label>
                    <input 
                      type="text" 
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      placeholder="E.g., Smoked Salmon Pizza" 
                      required
                      className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Description</label>
                    <textarea 
                      value={newItemDesc}
                      onChange={(e) => setNewItemDesc(e.target.value)}
                      placeholder="Write ingredients and culinary notes..." 
                      className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins h-20 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Category</label>
                      <select 
                        value={newItemCategory}
                        onChange={(e) => setNewItemCategory(e.target.value)}
                        className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                      >
                        <option value="Pizza">Pizza</option>
                        <option value="Burger">Burger</option>
                        <option value="Meals">Meals</option>
                        <option value="Wraps">Wraps</option>
                        <option value="Drinks">Drinks</option>
                        <option value="Coffee">Coffee</option>
                        <option value="Desserts">Desserts</option>
                        <option value="Sides">Sides</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Price (₹)</label>
                      <input 
                        type="number" 
                        value={newItemPrice}
                        onChange={(e) => setNewItemPrice(Number(e.target.value))}
                        placeholder="12.00" 
                        required
                        min="1"
                        className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Prep Time (min)</label>
                      <input 
                        type="number" 
                        value={newItemPrepTime}
                        onChange={(e) => setNewItemPrepTime(Number(e.target.value))}
                        placeholder="10" 
                        required
                        min="1"
                        className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-1">
                    <div className="flex items-center space-x-2 pt-6">
                      <input 
                        type="checkbox" 
                        id="new-item-veg"
                        checked={newItemVeg}
                        onChange={(e) => setNewItemVeg(e.target.checked)}
                        className="rounded border-gray-300 text-apple-blue"
                      />
                      <label htmlFor="new-item-veg" className="font-poppins text-xs">Vegetarian</label>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Photo Image URL</label>
                    <input 
                      type="text" 
                      value={newItemImage}
                      onChange={(e) => setNewItemImage(e.target.value)}
                      placeholder="Unsplash / external image link" 
                      className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-apple-dark hover:bg-black text-white font-poppins font-semibold py-3.5 rounded-xl text-xs transition-colors mt-2"
                  >
                    Publish to Menu
                  </button>
                </form>
              </div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* NEW PROMO CREATION MODAL */}
      <AnimatePresence>
        {isNewOfferModalOpen && (
          <>
            <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setIsNewOfferModalOpen(false)} />
            <div className="fixed inset-0 flex items-center justify-center p-6 z-50">
              <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl relative space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <h3 className="font-heading font-bold text-base text-apple-dark">Create Discount Coupon</h3>
                  <button onClick={() => setIsNewOfferModalOpen(false)} className="text-gray-400 hover:text-black">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleCreateOffer} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Promo Code</label>
                    <input 
                      type="text" 
                      value={newOfferCode}
                      onChange={(e) => setNewOfferCode(e.target.value)}
                      placeholder="E.g., SUMMER20" 
                      required
                      className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-mono uppercase"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Discount Type</label>
                      <select 
                        value={newOfferType}
                        onChange={(e) => setNewOfferType(e.target.value as any)}
                        className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                      >
                        <option value="percent">Percent Off (%)</option>
                        <option value="fixed">Fixed Sum Off (₹)</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Value</label>
                      <input 
                        type="number" 
                        value={newOfferValue}
                        onChange={(e) => setNewOfferValue(Number(e.target.value))}
                        placeholder="Value" 
                        required
                        className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Minimum Order Total (₹)</label>
                    <input 
                      type="number" 
                      value={newOfferMinOrder}
                      onChange={(e) => setNewOfferMinOrder(Number(e.target.value))}
                      placeholder="Minimum spent required" 
                      required
                      className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">Start Date</label>
                      <input 
                        type="date" 
                        value={newOfferStart}
                        onChange={(e) => setNewOfferStart(e.target.value)}
                        required
                        className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-poppins text-[10px] font-semibold text-gray-400 uppercase">End Date</label>
                      <input 
                        type="date" 
                        value={newOfferEnd}
                        onChange={(e) => setNewOfferEnd(e.target.value)}
                        required
                        className="w-full bg-apple-gray border border-gray-100 rounded-xl p-3 text-xs font-poppins"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-apple-dark hover:bg-black text-white font-poppins font-semibold py-3.5 rounded-xl text-xs transition-colors mt-2"
                  >
                    Publish Promo Code
                  </button>
                </form>
              </div>
            </div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
