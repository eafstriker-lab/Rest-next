'use client';

import React, { useState } from 'react';
import CustomerApp from '@/components/CustomerApp';
import { useBistroState } from '@/lib/useBistroState';

export default function UserPage() {
  const {
    isLoaded,
    foodItems,
    orders,
    offers,
    placeOrder,
  } = useBistroState();

  const [activeTrackingOrder, setActiveTrackingOrder] = useState<any>(null);

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-apple-gray font-poppins text-xs text-gray-400">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-8 h-8 rounded-full border-2 border-gray-300 border-t-apple-blue animate-spin" />
          <span>Synchronizing Menu...</span>
        </div>
      </div>
    );
  }

  return (
    <CustomerApp
      foodItems={foodItems}
      offers={offers}
      orders={orders}
      onPlaceOrder={placeOrder}
      activeTrackingOrder={activeTrackingOrder}
      setActiveTrackingOrder={setActiveTrackingOrder}
    />
  );
}
