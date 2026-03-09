import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // ---------------- CART ----------------
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("cart_items");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) {
        return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const inc = (id) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: p.qty + 1 } : p)));
  };

  const dec = (id) => {
    setItems((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty - 1 } : p))
        .filter((p) => p.qty > 0)
    );
  };

  const remove = (id) => setItems((prev) => prev.filter((p) => p.id !== id));
  const clearCart = () => setItems([]);
  const getQty = (id) => items.find((p) => p.id === id)?.qty || 0;

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [items]
  );
  const deliveryFee = subtotal > 0 ? 29 : 0;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;

  // ---------------- ORDERS ----------------
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // ✅ place order (uses functional update)
  const placeOrder = () => {
    if (!items.length) return;

    const newOrder = {
      id: "ORD" + Date.now(),
      date: new Date().toLocaleString(),
      items: items.map((i) => ({ ...i })), // snapshot
      total,
      status: "Delivered",
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
  };

  // ✅ delete order (THIS FIXES YOUR ISSUE)
  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  // optional
  const clearOrders = () => setOrders([]);

  const value = {
    items,
    addItem,
    inc,
    dec,
    remove,
    clearCart,
    getQty,
    subtotal,
    deliveryFee,
    taxes,
    total,
    orders,
    placeOrder,
    deleteOrder,
    clearOrders,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
