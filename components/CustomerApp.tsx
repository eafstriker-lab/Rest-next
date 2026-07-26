import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, ShoppingBag, Plus, Minus, Star, Clock, ArrowLeft, X, 
  MapPin, Utensils, CreditCard, CheckCircle2, Check, Sparkles, ChevronRight, User, BadgePercent, Smartphone,
  ChevronDown, ChevronUp, Receipt
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FoodItem, CartItem, Order, Offer, CustomizationOption, Customer } from '@/lib/types';
import { INITIAL_CUSTOMERS } from '@/lib/data';

interface CustomerAppProps {
  foodItems: FoodItem[];
  offers: Offer[];
  orders: Order[];
  onPlaceOrder: (order: Order) => void;
  activeTrackingOrder: Order | null;
  setActiveTrackingOrder: (order: Order | null) => void;
}

export default function CustomerApp({
  foodItems,
  offers,
  orders,
  onPlaceOrder,
  activeTrackingOrder,
  setActiveTrackingOrder
}: CustomerAppProps) {
  // Navigation states
  const [currentCategory, setCurrentCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFoodItem, setSelectedFoodItem] = useState<FoodItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isRazorpayOpen, setIsRazorpayOpen] = useState<boolean>(false);
  
  // Profiles list state
  const [profiles, setProfiles] = useState<Customer[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bite_customers');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) {}
      }
    }
    return INITIAL_CUSTOMERS;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('bite_customers', JSON.stringify(profiles));
    }
  }, [profiles]);

  // Profile switcher states
  const [isProfileSwitcherOpen, setIsProfileSwitcherOpen] = useState<boolean>(false);
  const [isAddingNewProfile, setIsAddingNewProfile] = useState<boolean>(false);
  const [newProfileName, setNewProfileName] = useState<string>('');
  const [newProfilePhone, setNewProfilePhone] = useState<string>('');
  const [newProfileEmail, setNewProfileEmail] = useState<string>('');
  
  // Cart states
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedOffer, setAppliedOffer] = useState<Offer | null>(null);
  const [promoCodeInput, setPromoCodeInput] = useState<string>('');
  const [promoError, setPromoError] = useState<string>('');

  // Customization selection in details sheet
  const [customizationQty, setCustomizationQty] = useState<number>(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState<CustomizationOption[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [isToppingsExpanded, setIsToppingsExpanded] = useState<boolean>(true);
  const [isProfileDrawerOpen, setIsProfileDrawerOpen] = useState<boolean>(false);

  // Checkout info
  const [customerName, setCustomerName] = useState<string>('Sarah Jenkins');
  const [customerPhone, setCustomerPhone] = useState<string>('+1 (555) 382-9481');
  const [customerEmail, setCustomerEmail] = useState<string>('sarah.jenkins@apple.com');
  const [isPickup, setIsPickup] = useState<boolean>(false);
  const [tableNumber, setTableNumber] = useState<string>('Table 4');
  const [paymentMethod, setPaymentMethod] = useState<'app' | 'counter'>('app');

  // Interactive Payment animations
  const [paymentProcessing, setPaymentProcessing] = useState<boolean>(false);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);

  // Filter and Search Food
  const filteredFoodItems = useMemo(() => {
    return foodItems.filter(item => {
      if (!item.isAvailable) return false;
      const matchesCategory = currentCategory === 'All' || item.category === currentCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [foodItems, currentCategory, searchQuery]);

  const categories = useMemo(() => {
    const list = new Set(foodItems.map(item => item.category));
    return ['All', ...Array.from(list)];
  }, [foodItems]);

  // Pricing calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((total, cartItem) => {
      const customizationsTotal = cartItem.selectedOptions.reduce((acc, opt) => acc + opt.price, 0);
      return total + (cartItem.foodItem.price + customizationsTotal) * cartItem.quantity;
    }, 0);
  }, [cart]);

  const cartDiscount = useMemo(() => {
    if (!appliedOffer) return 0;
    if (cartSubtotal < appliedOffer.minOrder) return 0;
    if (appliedOffer.discountType === 'percent') {
      return Number((cartSubtotal * (appliedOffer.value / 100)).toFixed(2));
    } else {
      return appliedOffer.value;
    }
  }, [appliedOffer, cartSubtotal]);

  const cartTax = useMemo(() => {
    return Number(((cartSubtotal - cartDiscount) * 0.05).toFixed(2)); // 5% GST
  }, [cartSubtotal, cartDiscount]);

  const cartTotal = useMemo(() => {
    return Number((cartSubtotal - cartDiscount + cartTax).toFixed(2));
  }, [cartSubtotal, cartDiscount, cartTax]);

  // Actions
  const handleOpenDetails = (item: FoodItem) => {
    setSelectedFoodItem(item);
    setCustomizationQty(1);
    setSelectedCustomizations([]);
  };

  const handleToggleCustomization = (option: CustomizationOption) => {
    if (selectedCustomizations.some(opt => opt.id === option.id)) {
      setSelectedCustomizations(selectedCustomizations.filter(opt => opt.id !== option.id));
    } else {
      setSelectedCustomizations([...selectedCustomizations, option]);
    }
  };

  const handleAddToBag = () => {
    if (!selectedFoodItem) return;

    const customizationId = selectedCustomizations.map(opt => opt.id).sort().join('-');
    const cartItemId = `${selectedFoodItem.id}-${customizationId}`;

    const existingIndex = cart.findIndex(item => item.id === cartItemId);
    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += customizationQty;
      setCart(updatedCart);
    } else {
      const newCartItem: CartItem = {
        id: cartItemId,
        foodItem: selectedFoodItem,
        quantity: customizationQty,
        selectedOptions: [...selectedCustomizations]
      };
      setCart([...cart, newCartItem]);
    }

    setSelectedFoodItem(null);
    // iOS standard subtle popup
    setIsCartOpen(true);
  };

  const handleUpdateQty = (cartItemId: string, change: number) => {
    const updated = cart.map(item => {
      if (item.id === cartItemId) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[];
    setCart(updated);
  };

  const handleApplyPromo = () => {
    setPromoError('');
    const offer = offers.find(o => o.code.toUpperCase() === promoCodeInput.trim().toUpperCase());
    if (!offer) {
      setPromoError('Promo code not found');
      return;
    }
    if (!offer.isActive) {
      setPromoError('Promo code has expired');
      return;
    }
    if (cartSubtotal < offer.minOrder) {
      setPromoError(`Minimum order of $${offer.minOrder.toFixed(2)} required`);
      return;
    }
    setAppliedOffer(offer);
  };

  const handleCheckoutSubmit = () => {
    if (cart.length === 0) return;
    if (paymentMethod === 'app') {
      setIsRazorpayOpen(true);
    } else {
      setPaymentProcessing(true);
      setTimeout(() => {
        setPaymentProcessing(false);
        setPaymentSuccess(true);
        
        // Complete order object
        const newOrder: Order = {
          id: (orders.length + 1001).toString(),
          customerName: customerName,
          customerPhone: customerPhone,
          tableNumber: isPickup ? undefined : tableNumber,
          isPickup: isPickup,
          items: [...cart],
          subtotal: cartSubtotal,
          tax: cartTax,
          discount: cartDiscount,
          total: cartTotal,
          status: 'Pending',
          notes: specialInstructions || undefined,
          paymentMethod: 'counter',
          paymentStatus: 'Pending',
          createdAt: new Date().toISOString(),
          timeline: [
            { 
              status: 'Pending', 
              timestamp: new Date().toISOString(), 
              title: 'Order Received', 
              description: 'Your order is confirmed. Please pay at the counter when collecting your meal.' 
            }
          ]
        };

        setTimeout(() => {
          onPlaceOrder(newOrder);
          setCart([]);
          setAppliedOffer(null);
          setPromoCodeInput('');
          setSpecialInstructions('');
          setIsCheckoutOpen(false);
          setIsCartOpen(false);
          setPaymentSuccess(false);
          setActiveTrackingOrder(newOrder);
        }, 1500);
      }, 1000);
    }
  };

  const handleConfirmRazorpay = () => {
    setPaymentProcessing(true);
    setTimeout(() => {
      setPaymentProcessing(false);
      setPaymentSuccess(true);
      
      // Complete order object
      const newOrder: Order = {
        id: (orders.length + 1001).toString(),
        customerName: customerName,
        customerPhone: customerPhone,
        tableNumber: isPickup ? undefined : tableNumber,
        isPickup: isPickup,
        items: [...cart],
        subtotal: cartSubtotal,
        tax: cartTax,
        discount: cartDiscount,
        total: cartTotal,
        status: 'Pending',
        notes: specialInstructions || undefined,
        paymentMethod: 'app',
        paymentStatus: 'Received',
        createdAt: new Date().toISOString(),
        timeline: [
          { 
            status: 'Pending', 
            timestamp: new Date().toISOString(), 
            title: 'Payment Received', 
            description: 'Payment successfully processed through Razorpay.' 
          }
        ]
      };

      setTimeout(() => {
        onPlaceOrder(newOrder);
        setCart([]);
        setAppliedOffer(null);
        setPromoCodeInput('');
        setSpecialInstructions('');
        setIsRazorpayOpen(false);
        setIsCheckoutOpen(false);
        setIsCartOpen(false);
        setPaymentSuccess(false);
        setActiveTrackingOrder(newOrder);
      }, 1500);
    }, 2000);
  };

  // Tracking Active Order (or show previous tracking from history)
  const currentTracking = useMemo(() => {
    if (activeTrackingOrder) {
      return orders.find(o => o.id === activeTrackingOrder.id) || activeTrackingOrder;
    }
    return null;
  }, [activeTrackingOrder, orders]);

  return (
    <div className="min-h-screen bg-apple-gray font-sans pb-24 relative overflow-x-hidden" id="customer-root">
      
      {/* HEADER BAR */}
      <header className="glass-effect sticky top-0 z-40 border-b border-gray-200/50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white font-heading font-extrabold tracking-tight text-xl">
            B
          </div>
          <div>
            <h1 className="font-heading font-bold text-lg leading-tight tracking-tight text-apple-dark">Bite Bistro</h1>
            <p className="text-xs text-gray-500 font-poppins flex items-center">
              <MapPin className="w-3 h-3 text-apple-blue mr-1" /> Apple Park Way, Cupertino
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Profile Trigger */}
          <button 
            onClick={() => setIsProfileDrawerOpen(true)}
            className="relative w-12 h-12 rounded-full bg-white apple-shadow flex items-center justify-center border border-gray-100 hover:scale-105 active:scale-95 transition-transform"
            id="profile-trigger-btn"
            title="My Profile & Orders"
          >
            <User className="w-5 h-5 text-apple-dark stroke-[1.8]" />
            {orders.filter(o => o.customerPhone === customerPhone && ['Pending', 'Preparing', 'Ready'].includes(o.status)).length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-apple-success w-3.5 h-3.5 rounded-full border-2 border-white animate-pulse" />
            )}
          </button>
        </div>
      </header>

      {/* TRACKING BAR INLINE BANNER IF ORDER ACTIVE */}
      {currentTracking && currentTracking.status !== 'Completed' && currentTracking.status !== 'Cancelled' && (
        <div className="mx-6 mt-4 bg-apple-blue text-white p-4 rounded-2xl shadow-sm flex items-center justify-between font-poppins text-sm animate-fade-in">
          <div className="flex items-center space-x-3">
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-200 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-400"></span>
            </span>
            <span>Order #{currentTracking.id} is <strong>{currentTracking.status}</strong></span>
          </div>
          <button 
            onClick={() => setActiveTrackingOrder(currentTracking)}
            className="bg-white/20 hover:bg-white/30 text-white font-medium px-4 py-1.5 rounded-full text-xs tracking-wide transition-colors"
          >
            Track Status
          </button>
        </div>
      )}

      {/* RENDER ACTIVE TRACKING SCREEN IF FOCUSSED */}
      <AnimatePresence>
        {currentTracking && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed inset-0 z-50 bg-apple-gray overflow-y-auto px-6 py-8"
          >
            <div className="max-w-md mx-auto bg-white rounded-3xl p-6 border border-gray-100 apple-shadow-lg relative">
              <button 
                onClick={() => setActiveTrackingOrder(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-apple-gray flex items-center justify-center text-gray-500 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mt-4 mb-8">
                <div className="inline-flex w-16 h-16 bg-green-50 rounded-full items-center justify-center text-apple-success mb-4">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>
                <h2 className="font-heading font-extrabold text-2xl tracking-tight text-apple-dark">Order #{currentTracking.id}</h2>
                <p className="font-poppins text-sm text-gray-500 mt-1">Estimated Preparation: {currentTracking.items.reduce((max, i) => Math.max(max, i.foodItem.prepTime), 5)} mins</p>
              </div>

              {/* Status Graphic */}
              <div className="mb-8">
                <h3 className="font-heading font-bold text-sm text-gray-400 uppercase tracking-wider mb-4">Live Updates</h3>
                
                <div className="space-y-6">
                  {(['Pending', 'Preparing', 'Ready', 'Completed'] as const).map((step, idx) => {
                    const statusIndex = ['Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'].indexOf(currentTracking.status);
                    const stepIndex = ['Pending', 'Preparing', 'Ready', 'Completed'].indexOf(step);
                    
                    const isCompleted = stepIndex < statusIndex;
                    const isActive = stepIndex === statusIndex && currentTracking.status !== 'Cancelled';
                    const isUpcoming = stepIndex > statusIndex || currentTracking.status === 'Cancelled';

                    let title = step === 'Pending' ? 'Order Placed' : 
                                step === 'Preparing' ? 'Kitchen Preparing' : 
                                step === 'Ready' ? 'Ready for Pickup' : 'Order Handed Over';
                    let desc = step === 'Pending' ? 'Your order is accepted and paid.' : 
                               step === 'Preparing' ? 'Chef is preparing your fresh meal.' : 
                               step === 'Ready' ? 'Please collect your tray or await delivery.' : 'Enjoy your meal!';

                    if (currentTracking.status === 'Cancelled' && step === 'Pending') {
                      title = 'Order Cancelled';
                      desc = 'Your payment will be automatically refunded.';
                    }

                    return (
                      <div key={step} className="flex space-x-4 items-start">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                            isCompleted ? 'bg-apple-success text-white' :
                            isActive ? 'bg-apple-blue text-white scale-110 shadow-md ring-4 ring-blue-100' :
                            currentTracking.status === 'Cancelled' && step === 'Pending' ? 'bg-apple-error text-white' :
                            'bg-gray-100 text-gray-400'
                          }`}>
                            {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : stepIndex + 1}
                          </div>
                          {idx < 3 && (
                            <div className={`w-0.5 h-10 ${isCompleted ? 'bg-apple-success' : 'bg-gray-100'}`} />
                          )}
                        </div>
                        <div className="pt-0.5">
                          <h4 className={`font-poppins font-semibold text-sm ${isActive ? 'text-apple-blue' : 'text-apple-dark'}`}>{title}</h4>
                          <p className="font-roboto text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Summary in Tracking */}
              <div className="border-t border-gray-100 pt-6">
                <h4 className="font-heading font-bold text-sm text-apple-dark mb-3">Order Details</h4>
                <div className="space-y-3">
                  {currentTracking.items.map(item => (
                    <div key={item.id} className="flex justify-between text-xs font-roboto">
                      <span className="text-gray-600">{item.quantity}x {item.foodItem.name}</span>
                      <span className="text-apple-dark font-medium">${(item.foodItem.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="border-t border-dashed border-gray-100 pt-3 flex justify-between font-poppins text-sm font-semibold text-apple-dark">
                    <span>Total Paid</span>
                    <span>${currentTracking.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setActiveTrackingOrder(null)}
                className="w-full bg-apple-gray text-apple-dark font-poppins font-semibold py-4 rounded-2xl mt-8 hover:bg-gray-200 transition-colors"
              >
                Return to Menu
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-2xl mx-auto px-6 pt-6 space-y-8">
        
        {/* PROMO / WELCOME CARDS */}
        <div className="relative rounded-3xl overflow-hidden h-44 bg-black flex items-center justify-between p-8 text-white apple-shadow">
          <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80')` }}></div>
          <div className="relative z-10 space-y-2">
            <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-poppins font-medium tracking-wider uppercase text-white">Bistro App Special</span>
            <h2 className="font-heading font-extrabold text-2xl tracking-tight">15% Off Your Feast</h2>
            <p className="font-roboto text-xs text-white/80">Pay in app on orders above $40.00.</p>
            <div className="pt-1 flex items-center space-x-2">
              <span className="font-mono text-xs bg-white text-black font-bold px-2 py-0.5 rounded">BISTRO15</span>
              <button 
                onClick={() => {
                  setPromoCodeInput('BISTRO15');
                  setIsCartOpen(true);
                }} 
                className="text-xs text-blue-300 font-poppins hover:underline flex items-center"
              >
                Apply Code <ChevronRight className="w-3 h-3 ml-0.5" />
              </button>
            </div>
          </div>
          <div className="relative z-10 hidden sm:flex bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex-col items-center justify-center">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
          </div>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 stroke-[1.8]" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, drinks, or desserts..." 
              className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-poppins text-apple-dark focus:outline-none focus:ring-2 focus:ring-apple-blue apple-shadow-sm transition-all"
            />
          </div>

          {/* Categories Horizontal Scroll */}
          <div className="flex space-x-2 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-none">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setCurrentCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-poppins font-medium transition-all whitespace-nowrap ${
                  currentCategory === category 
                    ? 'bg-apple-dark text-white shadow-sm' 
                    : 'bg-white text-gray-500 border border-gray-100 hover:border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* FOOD CARD LIST */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-heading font-extrabold text-xl tracking-tight text-apple-dark">
              {currentCategory === 'All' ? 'Our Curated Menu' : currentCategory}
            </h3>
            <span className="text-xs font-poppins text-gray-400 font-medium">{filteredFoodItems.length} available</span>
          </div>

          {filteredFoodItems.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 apple-shadow">
              <p className="font-poppins text-gray-500 text-sm">No dishes matched your criteria.</p>
              <button 
                onClick={() => { setSearchQuery(''); setCurrentCategory('All'); }}
                className="mt-4 text-apple-blue text-xs font-poppins font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredFoodItems.map(item => (
                <div 
                  key={item.id} 
                  className="bg-white rounded-3xl overflow-hidden border border-gray-100 apple-shadow hover:translate-y-[-2px] hover:shadow-md transition-all flex flex-col justify-between"
                  id={`food-card-${item.id}`}
                >
                  <div>
                    <div className="relative h-44 overflow-hidden bg-apple-gray">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      {/* Tags */}
                      <div className="absolute top-4 left-4 flex space-x-2">
                        <div className={`w-5 h-5 flex items-center justify-center border-2 ${item.isVeg ? 'border-green-600' : 'border-red-700'} bg-white p-[2px] rounded-md shadow-sm`} title={item.isVeg ? 'Veg' : 'Non-Veg'}>
                          <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-700'}`} />
                        </div>
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-heading font-bold text-base leading-snug tracking-tight text-apple-dark">{item.name}</h4>
                      </div>
                      <p className="font-roboto text-xs text-gray-500 leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-gray-50/50">
                    <span className="font-roboto text-xl font-bold text-apple-dark">${item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => handleOpenDetails(item)}
                      className="bg-apple-gray hover:bg-gray-200 text-apple-dark font-poppins font-semibold text-xs py-2.5 px-4 rounded-full transition-colors flex items-center"
                    >
                      Customize <Plus className="w-3.5 h-3.5 ml-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* PRODUCT CUSTOMIZATION DRAWER (BOTTOM SHEET) */}
      <AnimatePresence>
        {selectedFoodItem && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFoodItem(null)}
              className="fixed inset-0 bg-black z-50"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[32px] flex flex-col max-h-[90vh] apple-shadow-lg overflow-hidden"
              id="details-bottom-sheet"
            >
              <div className="max-w-2xl w-full mx-auto flex flex-col flex-1 overflow-hidden">
                {/* Scrollable content area */}
                <div className="flex-1 overflow-y-auto px-6 pt-6 pb-2">
                  {/* Drag Handle */}
                  <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />

                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <h3 className="font-heading font-extrabold text-2xl tracking-tight text-apple-dark">{selectedFoodItem.name}</h3>
                    </div>
                    <button 
                      onClick={() => setSelectedFoodItem(null)}
                      className="w-10 h-10 rounded-full bg-apple-gray flex items-center justify-center text-gray-500 hover:text-black"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="relative h-48 rounded-2xl overflow-hidden bg-apple-gray">
                      <img 
                        src={selectedFoodItem.image} 
                        alt={selectedFoodItem.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-white p-1 rounded-lg shadow-md border border-gray-100 flex items-center justify-center">
                        <div className={`w-4 h-4 flex items-center justify-center border-2 ${selectedFoodItem.isVeg ? 'border-green-600' : 'border-red-700'} bg-white p-[1px] rounded-sm`} title={selectedFoodItem.isVeg ? 'Veg' : 'Non-Veg'}>
                          <div className={`w-1.5 h-1.5 rounded-full ${selectedFoodItem.isVeg ? 'bg-green-600' : 'bg-red-700'}`} />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <p className="font-roboto text-sm text-gray-500 leading-relaxed">{selectedFoodItem.description}</p>
                      <div className="flex items-center space-x-4 font-poppins text-xs text-gray-400">
                        <span className="flex items-center"><Star className="w-4 h-4 text-yellow-400 mr-1 fill-yellow-400" /> {selectedFoodItem.rating}</span>
                        <span>•</span>
                        <span className="flex items-center"><Clock className="w-4 h-4 text-gray-400 mr-1" /> Ready in {selectedFoodItem.prepTime} mins</span>
                      </div>
                    </div>
                  </div>

                  {/* Customizations List Accordion */}
                  {selectedFoodItem.customizationOptions && selectedFoodItem.customizationOptions.length > 0 && (
                    <div className="border-t border-gray-100 py-6">
                      <button
                        onClick={() => setIsToppingsExpanded(!isToppingsExpanded)}
                        className="w-full flex items-center justify-between py-2 text-left focus:outline-none"
                      >
                        <div className="space-y-0.5">
                          <h4 className="font-heading font-bold text-base text-apple-dark flex items-center">
                            Toppings & Upgrades
                            {selectedCustomizations.length > 0 && (
                              <span className="ml-2.5 bg-blue-50 text-apple-blue text-[10px] font-poppins font-semibold px-2 py-0.5 rounded-full">
                                {selectedCustomizations.length} selected
                              </span>
                            )}
                          </h4>
                          <p className="font-roboto text-xs text-gray-400">Tap to expand and customize your dish.</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-apple-gray flex items-center justify-center text-gray-500 transition-transform duration-200">
                          {isToppingsExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isToppingsExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden mt-4 space-y-2"
                          >
                            {selectedFoodItem.customizationOptions.map(option => {
                              const isSelected = selectedCustomizations.some(opt => opt.id === option.id);
                              return (
                                <button
                                  key={option.id}
                                  onClick={() => handleToggleCustomization(option)}
                                  className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all ${
                                    isSelected 
                                      ? 'border-apple-blue bg-blue-50/20 shadow-sm' 
                                      : 'border-gray-100 hover:border-gray-200 bg-white'
                                  }`}
                                >
                                  <span className="font-poppins text-sm font-medium text-apple-dark">{option.name}</span>
                                  <div className="flex items-center space-x-3">
                                    <span className="font-roboto text-sm font-medium text-gray-500">+₹{option.price.toFixed(2)}</span>
                                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                                      isSelected ? 'bg-apple-blue border-apple-blue text-white' : 'border-gray-300 bg-white'
                                    }`}>
                                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Bottom Bar: Quantity & Add Item {price} Button (Sticky/Fixed) */}
                <div className="border-t border-gray-100 px-6 py-5 bg-white shrink-0 flex items-end justify-between gap-6 pb-6">
                  <div className="flex flex-col space-y-2 shrink-0">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider pl-1">Quantity</span>
                    <div className="flex items-center space-x-3 bg-apple-gray p-1.5 rounded-full">
                      <button 
                        onClick={() => setCustomizationQty(Math.max(1, customizationQty - 1))}
                        className="w-9 h-9 rounded-full bg-white border border-gray-100 flex items-center justify-center text-apple-dark hover:bg-gray-100 hover:scale-105 active:scale-95 transition-transform shadow-sm"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-poppins font-bold text-base w-6 text-center text-apple-dark">{customizationQty}</span>
                      <button 
                        onClick={() => setCustomizationQty(customizationQty + 1)}
                        className="w-9 h-9 rounded-full bg-white border border-gray-100 flex items-center justify-center text-apple-dark hover:bg-gray-100 hover:scale-105 active:scale-95 transition-transform shadow-sm"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button 
                    onClick={handleAddToBag}
                    className="flex-1 bg-apple-dark hover:bg-black text-white font-poppins font-semibold h-[52px] rounded-full transition-all shadow-md hover:shadow-lg active:scale-[0.98] flex items-center justify-center space-x-1.5"
                  >
                    <span>Add Item • ₹{(
                      (selectedFoodItem.price + selectedCustomizations.reduce((sum, opt) => sum + opt.price, 0)) * customizationQty
                    ).toFixed(2)}</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* CART DRAWER (SIDE MODAL) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 bottom-0 right-0 z-50 bg-white w-full max-w-md apple-shadow-lg flex flex-col justify-between"
              id="cart-drawer"
            >
              {/* Cart Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-apple-dark" />
                  <h3 className="font-heading font-extrabold text-xl tracking-tight text-apple-dark">Your Bag</h3>
                  <span className="text-xs font-poppins text-gray-400 font-semibold bg-apple-gray px-2 py-0.5 rounded-full">
                    {cart.reduce((sum, i) => sum + i.quantity, 0)}
                  </span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="w-10 h-10 rounded-full bg-apple-gray flex items-center justify-center text-gray-500 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
                    <div className="w-16 h-16 bg-apple-gray rounded-full flex items-center justify-center text-gray-400">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-poppins font-semibold text-apple-dark">Your bag is empty</h4>
                      <p className="font-roboto text-xs text-gray-400 mt-1">Browse our delicious menu and customize your favorites.</p>
                    </div>
                  </div>
                ) : (
                  cart.map(cartItem => {
                    const itemPrice = cartItem.foodItem.price + cartItem.selectedOptions.reduce((acc, opt) => acc + opt.price, 0);
                    return (
                      <div key={cartItem.id} className="flex space-x-4 border-b border-gray-50 pb-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-apple-gray flex-shrink-0">
                          <img 
                            src={cartItem.foodItem.image} 
                            alt={cartItem.foodItem.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 space-y-1">
                          <h5 className="font-poppins font-medium text-sm text-apple-dark leading-snug">{cartItem.foodItem.name}</h5>
                          {cartItem.selectedOptions.length > 0 && (
                            <p className="font-roboto text-[10px] text-gray-400 leading-tight">
                              + {cartItem.selectedOptions.map(opt => opt.name).join(', ')}
                            </p>
                          )}
                          {cartItem.specialInstructions && (
                            <p className="font-roboto text-[10px] text-orange-400 bg-orange-50/50 p-1 rounded mt-1">
                              &ldquo;{cartItem.specialInstructions}&rdquo;
                            </p>
                          )}
                          <div className="flex justify-between items-center pt-2">
                            <span className="font-roboto text-sm font-bold text-apple-dark">₹{(itemPrice * cartItem.quantity).toFixed(2)}</span>
                            
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-2 bg-apple-gray p-1 rounded-lg">
                              <button 
                                onClick={() => handleUpdateQty(cartItem.id, -1)}
                                className="w-6 h-6 rounded bg-white flex items-center justify-center text-apple-dark hover:bg-gray-100"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-poppins font-medium text-xs w-4 text-center">{cartItem.quantity}</span>
                              <button 
                                onClick={() => handleUpdateQty(cartItem.id, 1)}
                                className="w-6 h-6 rounded bg-white flex items-center justify-center text-apple-dark hover:bg-gray-100"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Promo Code & Subtotal Calculation */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-gray-100 bg-apple-gray/50 space-y-4">
                  {/* Coupon Promo Input */}
                  <div className="space-y-1.5">
                    <label className="font-poppins text-xs font-semibold text-gray-400 uppercase tracking-wider">Promotion Coupon</label>
                    <div className="flex space-x-2">
                      <input 
                        type="text" 
                        value={promoCodeInput}
                        onChange={(e) => setPromoCodeInput(e.target.value)}
                        placeholder="E.g., APPLEPAY15" 
                        className="flex-1 bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue"
                      />
                      <button 
                        onClick={handleApplyPromo}
                        className="bg-apple-dark text-white font-poppins text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-black transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-apple-error font-roboto text-[10px]">{promoError}</p>}
                    {appliedOffer && (
                      <div className="flex items-center justify-between text-apple-success bg-green-50 p-2 rounded-xl text-xs font-poppins">
                        <span className="flex items-center"><BadgePercent className="w-4 h-4 mr-1" /> Code {appliedOffer.code} Applied</span>
                        <button onClick={() => setAppliedOffer(null)} className="text-[10px] font-bold hover:underline">Remove</button>
                      </div>
                    )}
                  </div>

                  {/* Calculations */}
                  <div className="space-y-2 border-t border-gray-100 pt-4">
                    <div className="flex justify-between font-roboto text-xs text-gray-500">
                      <span>Subtotal</span>
                      <span>₹{cartSubtotal.toFixed(2)}</span>
                    </div>
                    {cartDiscount > 0 && (
                      <div className="flex justify-between font-roboto text-xs text-apple-success">
                        <span>Discount</span>
                        <span>-₹{cartDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-roboto text-xs text-gray-500">
                      <span>Estimated GST (5%)</span>
                      <span>₹{cartTax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-poppins text-sm font-bold text-apple-dark pt-2 border-t border-gray-200">
                      <span>Total</span>
                      <span>₹{cartTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Apple checkout button */}
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="w-full bg-black hover:bg-neutral-900 text-white font-poppins font-bold py-4 rounded-2xl shadow-sm transition-colors flex items-center justify-center space-x-2 mt-4"
                  >
                    <span>Proceed to Checkout</span>
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* PROFILE & ORDERS HISTORY DRAWER (SIDE MODAL) */}
      <AnimatePresence>
        {isProfileDrawerOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsProfileDrawerOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 bottom-0 right-0 z-50 bg-white w-full max-w-md apple-shadow-lg flex flex-col justify-between"
              id="profile-orders-drawer"
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-apple-dark" />
                  <h3 className="font-heading font-extrabold text-xl tracking-tight text-apple-dark">My Profile</h3>
                </div>
                <button 
                  onClick={() => setIsProfileDrawerOpen(false)}
                  className="w-10 h-10 rounded-full bg-apple-gray flex items-center justify-center text-gray-500 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Profile Details Block */}
                <div className="bg-apple-gray/50 border border-gray-100 rounded-3xl p-5 space-y-4">
                  <div className="flex items-center space-x-3 pb-3 border-b border-gray-200/50">
                    <div className="w-12 h-12 rounded-full bg-apple-dark flex items-center justify-center text-white font-bold text-lg">
                      {customerName.charAt(0) || 'U'}
                    </div>
                    <div>
                      <h4 className="font-poppins font-bold text-apple-dark text-base">{customerName || 'Guest User'}</h4>
                      <p className="text-xs text-gray-500 font-roboto">{customerPhone || 'No phone set'}</p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Name</label>
                      <input 
                        type="text" 
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue shadow-sm"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Phone</label>
                        <input 
                          type="text" 
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full bg-white border border-gray-100 rounded-xl px-3.5 py-2 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue shadow-sm"
                          placeholder="Phone number"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dining Mode</label>
                        <select 
                          value={isPickup ? 'pickup' : 'dine_in'}
                          onChange={(e) => setIsPickup(e.target.value === 'pickup')}
                          className="w-full bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue shadow-sm"
                        >
                          <option value="dine_in">Dine-in ({tableNumber})</option>
                          <option value="pickup">Takeout / Pickup</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Orders History Block */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-heading font-extrabold text-base text-apple-dark tracking-tight">Order History</h4>
                    <span className="text-xs font-poppins text-gray-400 font-semibold bg-apple-gray px-2 py-0.5 rounded-full">
                      {orders.filter(o => o.customerPhone === customerPhone).length}
                    </span>
                  </div>

                  {orders.filter(o => o.customerPhone === customerPhone).length === 0 ? (
                    <div className="border border-dashed border-gray-200 rounded-2xl p-8 text-center space-y-3">
                      <div className="w-12 h-12 bg-apple-gray rounded-full flex items-center justify-center text-gray-400 mx-auto">
                        <Receipt className="w-6 h-6" />
                      </div>
                      <div>
                        <h5 className="font-poppins font-semibold text-xs text-apple-dark">No orders yet</h5>
                        <p className="font-roboto text-[11px] text-gray-400 mt-1">Place an order to see updates and history.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders
                        .filter(o => o.customerPhone === customerPhone)
                        .slice()
                        .reverse()
                        .map(order => {
                          const isActive = ['Pending', 'Preparing', 'Ready'].includes(order.status);
                          return (
                            <div 
                              key={order.id} 
                              className={`p-4 rounded-2xl border transition-all ${
                                isActive 
                                  ? 'border-apple-blue/30 bg-blue-50/10 shadow-sm' 
                                  : 'border-gray-100 bg-white'
                              }`}
                            >
                              <div className="flex justify-between items-start mb-2.5">
                                <div>
                                  <span className="font-heading font-bold text-xs text-apple-dark">Order #{order.id}</span>
                                  <p className="font-roboto text-[9px] text-gray-400 mt-0.5">
                                    {new Date(order.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                  </p>
                                </div>
                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-poppins font-bold uppercase tracking-wider ${
                                  order.status === 'Pending' ? 'bg-amber-50 text-amber-500 border border-amber-100' :
                                  order.status === 'Preparing' ? 'bg-blue-50 text-apple-blue border border-blue-100' :
                                  order.status === 'Ready' ? 'bg-green-50 text-apple-success border border-green-100 animate-pulse' :
                                  order.status === 'Completed' ? 'bg-gray-100 text-gray-500' :
                                  'bg-red-50 text-apple-error border border-red-100'
                                }`}>
                                  {order.status}
                                </span>
                              </div>

                              <div className="space-y-1 border-t border-gray-50 pt-2 mb-3">
                                {order.items.map((it, idx) => (
                                  <div key={idx} className="flex justify-between text-[11px] font-roboto text-gray-500">
                                    <span>{it.quantity}x {it.foodItem.name}</span>
                                    <span>₹{(it.foodItem.price * it.quantity).toFixed(2)}</span>
                                  </div>
                                ))}
                              </div>

                              <div className="flex justify-between items-center">
                                <span className="font-poppins font-bold text-xs text-apple-dark">Total: ₹{order.total.toFixed(2)}</span>
                                
                                <button
                                  onClick={() => {
                                    setActiveTrackingOrder(order);
                                    setIsProfileDrawerOpen(false);
                                  }}
                                  className={`text-[10px] font-poppins font-bold px-3.5 py-1.5 rounded-lg transition-all ${
                                    isActive
                                      ? 'bg-apple-blue text-white hover:bg-blue-600'
                                      : 'bg-apple-gray text-apple-dark hover:bg-gray-200'
                                  }`}
                                >
                                  {isActive ? 'Track Live' : 'Details'}
                                </button>
                              </div>
                            </div>
                          );
                        })
                      }
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-gray-100 bg-apple-gray/20">
                <button
                  onClick={() => setIsProfileDrawerOpen(false)}
                  className="w-full bg-apple-dark hover:bg-black text-white font-poppins font-bold py-3.5 rounded-xl transition-colors text-sm"
                >
                  Save & Back to Menu
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* CHECKOUT MODAL / DETAILED INFO */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-[32px] max-h-[92vh] overflow-y-auto pb-8 shadow-2xl"
              id="checkout-sheet"
            >
              <div className="max-w-md mx-auto px-6 pt-6">
                
                {/* Drag Handle */}
                <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />

                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-heading font-extrabold text-xl tracking-tight text-apple-dark">Order Checkout</h3>
                  <button 
                    onClick={() => setIsCheckoutOpen(false)}
                    className="w-10 h-10 rounded-full bg-apple-gray flex items-center justify-center text-gray-500 hover:text-black"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Delivery / Pickup Toggle */}
                <div className="bg-apple-gray p-1 rounded-2xl flex mb-6">
                  <button 
                    onClick={() => setIsPickup(false)}
                    className={`flex-1 py-3 text-xs font-poppins font-semibold rounded-xl transition-all ${
                      !isPickup ? 'bg-white text-apple-dark shadow-sm' : 'text-gray-500'
                    }`}
                  >
                    Dine-in / Table Service
                  </button>
                  <button 
                    onClick={() => setIsPickup(true)}
                    className={`flex-1 py-3 text-xs font-poppins font-semibold rounded-xl transition-all ${
                      isPickup ? 'bg-white text-apple-dark shadow-sm' : 'text-gray-500'
                    }`}
                  >
                    Takeout / Pickup
                  </button>
                </div>

                {/* Customer Profile Bar instead of raw text inputs */}
                <div className="bg-apple-gray border border-gray-200/50 rounded-2xl p-4 flex items-center justify-between mb-4 relative shadow-sm">
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-full bg-apple-dark flex items-center justify-center text-white font-heading font-bold text-lg overflow-hidden border-2 border-white shadow-sm">
                      {customerName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-poppins font-bold text-sm text-apple-dark">{customerName}</h4>
                      <p className="font-roboto text-[11px] text-gray-400 mt-0.5">{customerPhone}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsProfileSwitcherOpen(true)}
                    className="text-xs font-poppins font-bold text-apple-blue hover:underline bg-white border border-gray-100 px-3.5 py-1.5 rounded-full shadow-sm hover:scale-105 active:scale-95 transition-all"
                    type="button"
                  >
                    Switch
                  </button>
                </div>

                {/* Additional Details */}
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    {!isPickup ? (
                      <div className="space-y-1.5">
                        <label className="font-poppins text-xs font-semibold text-gray-400 uppercase tracking-wider">Table Number</label>
                        <select 
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          className="w-full bg-apple-gray border border-gray-100 rounded-2xl px-4 py-3 text-sm font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue"
                        >
                          <option value="Table 1">Table 1</option>
                          <option value="Table 2">Table 2</option>
                          <option value="Table 3">Table 3</option>
                          <option value="Table 4">Table 4 (Assigned)</option>
                          <option value="Table 5">Table 5</option>
                          <option value="Table 9">Table 9</option>
                        </select>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <label className="font-poppins text-xs font-semibold text-gray-400 uppercase tracking-wider">Pickup Time</label>
                        <select className="w-full bg-apple-gray border border-gray-100 rounded-2xl px-4 py-3 text-sm font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue">
                          <option>As soon as possible (15-20 mins)</option>
                          <option>In 30 minutes</option>
                          <option>In 45 minutes</option>
                          <option>In 1 hour</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Order-wide Special Instructions */}
                  <div className="space-y-1.5 mt-4">
                    <label className="font-poppins text-xs font-semibold text-gray-400 uppercase tracking-wider">Special Instructions (Whole Order)</label>
                    <textarea 
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      placeholder="E.g., No onions, dressing on the side, extra ice, gluten-free prep..."
                      className="w-full bg-apple-gray border border-gray-100 rounded-2xl p-4 text-sm font-poppins text-apple-dark focus:outline-none focus:ring-2 focus:ring-apple-blue h-24 resize-none"
                    />
                  </div>
                </div>

                {/* Payment Option Selector */}
                <div className="space-y-3 mb-6">
                  <label className="font-poppins text-xs font-semibold text-gray-400 uppercase tracking-wider">Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('app')}
                      className={`p-4 rounded-2xl border flex flex-col items-center justify-center space-y-1.5 transition-all ${
                        paymentMethod === 'app' 
                          ? 'border-apple-blue bg-blue-50/20 text-apple-blue font-bold' 
                          : 'border-gray-100 hover:border-gray-200 text-gray-500'
                      }`}
                    >
                      <Smartphone className="w-5 h-5" />
                      <span className="font-poppins text-[10px]">Pay In App</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('counter')}
                      className={`p-4 rounded-2xl border flex flex-col items-center justify-center space-y-1.5 transition-all ${
                        paymentMethod === 'counter' 
                          ? 'border-apple-blue bg-blue-50/20 text-apple-blue font-bold' 
                          : 'border-gray-100 hover:border-gray-200 text-gray-500'
                      }`}
                    >
                      <Utensils className="w-5 h-5" />
                      <span className="font-poppins text-[10px]">Pay Counter</span>
                    </button>
                  </div>
                </div>

                {/* Subtotal breakdown */}
                <div className="bg-apple-gray rounded-2xl p-4 space-y-2 mb-6">
                  <div className="flex justify-between font-roboto text-xs text-gray-500">
                    <span>Menu Subtotal</span>
                    <span>₹{cartSubtotal.toFixed(2)}</span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between font-roboto text-xs text-apple-success">
                      <span>Applied Promo Discount</span>
                      <span>-₹{cartDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-roboto text-xs text-gray-500">
                    <span>Estimated GST (5%)</span>
                    <span>₹{cartTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-poppins text-sm font-bold text-apple-dark pt-2 border-t border-gray-200/50">
                    <span>Order Total</span>
                    <span>₹{cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Trigger */}
                <button 
                  onClick={handleCheckoutSubmit}
                  className="w-full bg-black hover:bg-neutral-900 text-white font-poppins font-bold py-4 rounded-2xl shadow-sm flex items-center justify-center space-x-3 transition-colors"
                >
                  {paymentMethod === 'app' ? (
                    <span>Pay ₹{cartTotal.toFixed(2)}</span>
                  ) : (
                    <span>Confirm & Place Order</span>
                  )}
                </button>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* RAZORPAY SECURE PAYMENT SHEET OVERLAY */}
      <AnimatePresence>
        {isRazorpayOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRazorpayOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0c2340] text-white w-[90%] max-w-sm rounded-3xl p-6 shadow-2xl z-55 overflow-hidden border border-[#1b3454]"
            >
              {/* Razorpay branding header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-[#3399cc] rounded flex items-center justify-center text-white font-bold text-xs">
                    R
                  </div>
                  <div>
                    <span className="font-poppins font-bold text-xs tracking-wide">Razorpay Checkout</span>
                    <p className="text-[9px] text-gray-400 font-poppins uppercase tracking-widest leading-none mt-0.5">Secure Gateway</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsRazorpayOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Business Name and Amount info */}
              <div className="text-center bg-[#102a4d] rounded-2xl p-4 mb-5 border border-white/5">
                <p className="text-[10px] text-[#3399cc] font-poppins uppercase tracking-wider font-bold">Bite Bistro Restaurant</p>
                <h3 className="font-heading font-extrabold text-2xl tracking-tight text-white mt-1">₹{cartTotal.toFixed(2)}</h3>
                <p className="text-[9px] text-gray-400 font-poppins mt-1">Transaction ID: pay_9083162754</p>
              </div>

              {/* Payment Detail rows */}
              <div className="space-y-4 mb-6 text-xs text-gray-300 font-poppins">
                <div className="flex justify-between items-center p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span>{customerName}</span>
                  </div>
                  <span className="text-[10px] text-gray-400">{customerPhone}</span>
                </div>

                <div className="space-y-2">
                  <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">Select Payment Mode</p>
                  
                  {/* Option Cards */}
                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    <div className="p-3 rounded-xl bg-white/5 border border-[#3399cc]/30 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-4 h-4 text-[#3399cc]" />
                        <div>
                          <p className="font-bold text-xs text-white">Card Payment</p>
                          <p className="text-[9px] text-gray-400 mt-0.5">Visa, Mastercard, RuPay, Maestro</p>
                        </div>
                      </div>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#3399cc]" />
                    </div>

                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between opacity-60">
                      <div className="flex items-center space-x-3">
                        <Smartphone className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="font-bold text-xs text-white">UPI / Instant Pay</p>
                          <p className="text-[9px] text-gray-400 mt-0.5">Google Pay, PhonePe, Paytm, BHIM</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedback or Fingerprint graphic */}
              <div className="flex flex-col items-center justify-center space-y-4">
                {paymentProcessing ? (
                  <div className="flex flex-col items-center space-y-3 py-2">
                    <div className="w-10 h-10 rounded-full border-4 border-white/10 border-t-[#3399cc] animate-spin" />
                    <p className="font-poppins text-xs text-[#3399cc]">Authorizing transaction securely...</p>
                  </div>
                ) : paymentSuccess ? (
                  <div className="flex flex-col items-center space-y-3 animate-bounce py-2">
                    <div className="w-12 h-12 rounded-full bg-apple-success flex items-center justify-center text-white shadow-md">
                      <Check className="w-7 h-7 stroke-[3]" />
                    </div>
                    <p className="font-poppins text-xs text-apple-success font-semibold uppercase tracking-wider">Payment Successful</p>
                  </div>
                ) : (
                  <button 
                    onClick={handleConfirmRazorpay}
                    className="w-full bg-[#3399cc] hover:bg-[#2884b2] text-white font-poppins font-bold py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95"
                  >
                    <span>Authorize & Pay ₹{cartTotal.toFixed(2)}</span>
                  </button>
                )}
              </div>

              {/* Secured footer info */}
              <div className="text-center text-[9px] text-gray-500 font-poppins tracking-wider uppercase mt-6 pt-4 border-t border-white/5">
                🔒 Verified Secures. Powered by Razorpay.
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* PROFILE SWITCHER OVERLAY MODAL */}
      <AnimatePresence>
        {isProfileSwitcherOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsProfileSwitcherOpen(false);
                setIsAddingNewProfile(false);
              }}
              className="fixed inset-0 bg-black z-55"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-55 shadow-2xl border border-gray-100"
            >
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-heading font-extrabold text-lg text-apple-dark">Switch Profile</h4>
                <button 
                  onClick={() => {
                    setIsProfileSwitcherOpen(false);
                    setIsAddingNewProfile(false);
                  }}
                  className="w-8 h-8 rounded-full bg-apple-gray flex items-center justify-center text-gray-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!isAddingNewProfile ? (
                <div className="space-y-3">
                  {/* List of profiles */}
                  <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                    {profiles.map(p => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setCustomerName(p.name);
                          setCustomerPhone(p.phone);
                          setCustomerEmail(p.email || '');
                          setIsProfileSwitcherOpen(false);
                        }}
                        className={`w-full text-left p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                          customerPhone === p.phone 
                            ? 'border-apple-blue bg-blue-50/20 text-apple-blue font-bold' 
                            : 'border-gray-100 hover:bg-apple-gray/50 text-gray-600'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 rounded-full bg-apple-dark text-white flex items-center justify-center text-xs font-bold font-heading">
                            {p.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-poppins font-bold text-xs text-apple-dark">{p.name}</p>
                            <p className="font-roboto text-[11px] text-gray-400 mt-0.5">{p.phone}</p>
                          </div>
                        </div>
                        {customerPhone === p.phone && <Check className="w-4 h-4 text-apple-blue stroke-[2.5]" />}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setIsAddingNewProfile(true)}
                    className="w-full border border-dashed border-gray-300 hover:border-apple-blue hover:bg-blue-50/10 text-apple-blue py-3.5 rounded-2xl text-xs font-poppins font-bold transition-all flex items-center justify-center space-x-2 mt-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Profile</span>
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newProfileName || !newProfilePhone) return;
                    const newProf: Customer = {
                      id: `cust-${Date.now()}`,
                      name: newProfileName,
                      phone: newProfilePhone,
                      email: newProfileEmail || `${newProfileName.toLowerCase().replace(/\s+/g, '')}@bistro.com`,
                      totalOrders: 0,
                      totalSpent: 0,
                      favoriteItems: [],
                      orderHistory: []
                    };
                    const updated = [...profiles, newProf];
                    setProfiles(updated);
                    setCustomerName(newProf.name);
                    setCustomerPhone(newProf.phone);
                    setCustomerEmail(newProf.email);
                    
                    // Reset
                    setNewProfileName('');
                    setNewProfilePhone('');
                    setNewProfileEmail('');
                    setIsAddingNewProfile(false);
                    setIsProfileSwitcherOpen(false);
                  }}
                  className="space-y-4"
                >
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={newProfileName}
                      onChange={(e) => setNewProfileName(e.target.value)}
                      placeholder="E.g., Sarah Jenkins" 
                      className="w-full bg-apple-gray border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                    <input 
                      type="text" 
                      required
                      value={newProfilePhone}
                      onChange={(e) => setNewProfilePhone(e.target.value)}
                      placeholder="E.g., +1 (555) 382-9481" 
                      className="w-full bg-apple-gray border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email (Optional)</label>
                    <input 
                      type="email" 
                      value={newProfileEmail}
                      onChange={(e) => setNewProfileEmail(e.target.value)}
                      placeholder="E.g., sarah.jenkins@apple.com" 
                      className="w-full bg-apple-gray border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-poppins text-apple-dark focus:outline-none focus:ring-1 focus:ring-apple-blue"
                    />
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingNewProfile(false)}
                      className="flex-1 bg-apple-gray text-apple-dark font-poppins font-bold text-xs py-3 rounded-xl hover:bg-gray-200 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-apple-dark text-white font-poppins font-bold text-xs py-3 rounded-xl hover:bg-black transition-colors"
                    >
                      Add & Switch
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* FLOATING CART BAR (SWIGGY/ZOMATO STYLE) */}
      <AnimatePresence>
        {cart.length > 0 && !isCartOpen && !isCheckoutOpen && !selectedFoodItem && !isRazorpayOpen && !isProfileDrawerOpen && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-auto px-4"
          >
            <div
              className="bg-white border border-gray-100/80 p-1.5 pl-5 rounded-full shadow-2xl flex items-center justify-between gap-6 min-w-[280px] md:min-w-[300px]"
            >
              <div className="flex flex-col text-left font-poppins py-0.5 select-none">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-none">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} {cart.reduce((sum, item) => sum + item.quantity, 0) === 1 ? 'item' : 'items'}
                </span>
                <span className="font-extrabold text-base text-apple-dark leading-none mt-1.5">
                  ₹{cartTotal.toFixed(2)}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(true)}
                className="bg-apple-dark hover:bg-black text-white h-11 px-5 rounded-full flex items-center gap-1.5 font-poppins font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-[0.97] shrink-0"
              >
                <span>Review Bag</span>
                <ShoppingBag className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
