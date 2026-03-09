import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const { orders, addItem, deleteOrder } = useCart();
  const navigate = useNavigate();

  if (!orders.length) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="bg-white rounded-3xl shadow-md p-12 text-center max-w-md">
          <h2 className="text-2xl font-extrabold">No Orders Yet 🍽️</h2>
          <p className="mt-3 text-zinc-500">Your past orders will appear here.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600"
          >
            Explore Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pt-24">
      <h1 className="text-3xl font-extrabold mb-8">Order History</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white border rounded-3xl shadow-sm p-6">
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="font-bold text-lg">Order ID: {order.id}</p>
                <p className="text-sm text-zinc-500">{order.date}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold">
                  Delivered
                </span>

                {/* ✅ DELETE BUTTON */}
                <button
  onClick={() => {
    const ok = window.confirm("Delete this order?");
    if (ok) deleteOrder(order.id);
  }}
  className="px-4 py-2 rounded-xl bg-red-50 text-red-700 font-semibold hover:bg-red-100 border border-red-200"
>
  Delete
</button>

              </div>
            </div>

            {/* Items */}
            <div className="mt-5 space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="border-t mt-5 pt-4 flex justify-between font-bold">
              <span>Total Paid</span>
              <span>₹{order.total}</span>
            </div>

            {/* ✅ REORDER BUTTON (kept) */}
            <button
              onClick={() => {
                order.items.forEach((item) =>
                  addItem({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                  })
                );
                navigate("/cart");
              }}
              className="mt-5 bg-orange-500 text-white px-5 py-2 rounded-xl font-semibold hover:bg-orange-600"
            >
              Reorder
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
