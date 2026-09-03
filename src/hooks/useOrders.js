import { useState } from 'react';

export function useOrders() {
  const [orders, setOrders] = useState([]);

  const handleCreateOrder = (orderSnapshot) => {
    setOrders(prev => [orderSnapshot, ...prev]);
  };

  return {
    orders,
    handleCreateOrder
  };
}
