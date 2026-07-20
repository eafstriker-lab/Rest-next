'use client';

import React from 'react';
import RestaurantDashboard from '@/components/RestaurantDashboard';
import { useBistroState } from '@/lib/useBistroState';

export default function AdminPage() {
  const {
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
    addNotification,
    markNotificationsAsRead,
  } = useBistroState();

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-apple-gray font-poppins text-xs text-gray-400">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-8 h-8 rounded-full border-2 border-gray-300 border-t-apple-blue animate-spin" />
          <span>Synchronizing Kitchen Hub...</span>
        </div>
      </div>
    );
  }

  return (
    <RestaurantDashboard
      foodItems={foodItems}
      onUpdateFoodItems={setFoodItems}
      orders={orders}
      onUpdateOrders={setOrders}
      offers={offers}
      onUpdateOffers={setOffers}
      customers={customers}
      onUpdateCustomers={setCustomers}
      notifications={notifications}
      onMarkNotificationsAsRead={markNotificationsAsRead}
      onAddNotification={addNotification}
    />
  );
}
