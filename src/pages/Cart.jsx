import React, { useMemo, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const {
    items,
    inc,
    dec,
    remove,
    subtotal,
    deliveryFee,
    taxes,
    total,
    placeOrder,
  } = useCart();

  const navigate = useNavigate();

  const [showPayment, setShowPayment] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [method, setMethod] = useState("UPI");

  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const finalTotal = useMemo(() => {
    return Math.max(total - discount, 0);
  }, [total, discount]);

  const handleApplyCoupon = () => {
    const code = coupon.trim().toUpperCase();

    if (code === "SAVE100") {
      setDiscount(100);
      setAppliedCoupon("SAVE100");
    } else if (code === "QUICK50") {
      setDiscount(50);
      setAppliedCoupon("QUICK50");
    } else {
      setDiscount(0);
      setAppliedCoupon("");
      alert("Invalid coupon code");
    }
  };

  const handlePayment = () => {
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      placeOrder();
      setShowPayment(false);
      setSuccess(true);

      setTimeout(() => {
        navigate("/orders");
      }, 1500);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f6]">
      <div className="max-w-6xl mx-auto px-4 py-10 pt-24">
        <h1 className="text-3xl font-extrabold mb-8 text-zinc-900">
          Your Cart
        </h1>

        {items.length === 0 && !success ? (
          <div className="min-h-[65vh] flex items-center justify-center">
            <div className="text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
                alt="empty cart"
                className="w-52 md:w-64 mx-auto opacity-90"
              />

              <h2 className="mt-6 text-3xl font-extrabold text-zinc-800">
                Your cart is empty
              </h2>

              <p className="mt-3 text-zinc-500 text-base">
                You can go to home page to view more restaurants
              </p>

              <button
                onClick={() => navigate("/")}
                className="mt-8 bg-orange-500 hover:bg-orange-600 text-white font-extrabold px-8 py-3 rounded-sm uppercase tracking-wide shadow-sm transition"
              >
                See Restaurants Near You
              </button>
            </div>
          </div>
        ) : success ? (
          <div className="bg-white border rounded-3xl p-12 text-center shadow-md">
            <h2 className="text-2xl font-extrabold text-green-600">
              ✅ Payment Successful!
            </h2>
            <p className="mt-2 text-zinc-600">Redirecting to your orders...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* LEFT SIDE */}
            <div className="lg:col-span-2">
              {/* DELIVERY ADDRESS */}
              <div className="bg-white border rounded-2xl p-5 shadow-sm mb-6">
                <p className="font-bold text-lg text-zinc-900">
                  Delivery Address
                </p>

                <div className="flex justify-between items-center mt-3 gap-4">
                  <div>
                    <p className="font-semibold text-zinc-900">Home</p>
                    <p className="text-sm text-zinc-500">
                      123 MG Road, Bangalore
                    </p>
                  </div>

                  <button className="text-orange-500 font-semibold hover:text-orange-600">
                    Change
                  </button>
                </div>
              </div>

              {/* CART ITEMS */}
              <div className="space-y-5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={
                          item.image ||
                          "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=300"
                        }
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=300";
                        }}
                      />

                      <div>
                        <p className="font-semibold text-lg text-zinc-900">
                          {item.name}
                        </p>
                        <p className="text-sm text-zinc-500">₹{item.price} each</p>
                        <button
                          onClick={() => remove(item.id)}
                          className="text-xs text-red-600 mt-1 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex border rounded-xl overflow-hidden">
                        <button
                          onClick={() => dec(item.id)}
                          className="px-3 py-2 hover:bg-zinc-100"
                        >
                          -
                        </button>
                        <span className="px-4 py-2 font-semibold">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => inc(item.id)}
                          className="px-3 py-2 hover:bg-zinc-100"
                        >
                          +
                        </button>
                      </div>

                      <p className="font-extrabold text-lg w-20 text-right text-zinc-900">
                        ₹{item.price * item.qty}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="bg-white border rounded-3xl p-6 h-fit shadow-md sticky top-28">
              <h2 className="font-bold text-xl mb-5 text-zinc-900">
                Bill Summary
              </h2>

              <div className="space-y-3 text-sm text-zinc-700">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>

                <div className="flex justify-between">
                  <span>Taxes (5%)</span>
                  <span>₹{taxes}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Discount ({appliedCoupon})</span>
                    <span>- ₹{discount}</span>
                  </div>
                )}
              </div>

              {/* COUPON */}
              <div className="mt-5 border-t pt-4">
                <p className="font-semibold mb-2 text-zinc-900">
                  Apply Coupon
                </p>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Enter coupon"
                    className="flex-1 border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 rounded-lg"
                  >
                    Apply
                  </button>
                </div>

                <p className="text-xs text-zinc-500 mt-2">
                  Try: <span className="font-semibold">SAVE100</span> or{" "}
                  <span className="font-semibold">QUICK50</span>
                </p>

                {discount > 0 && (
                  <p className="text-green-600 text-sm mt-3">
                    You saved ₹{discount} on this order 🎉
                  </p>
                )}
              </div>

              <div className="flex justify-between border-t pt-4 mt-5 font-bold text-lg text-zinc-900">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>

              <button
                onClick={() => setShowPayment(true)}
                className="w-full mt-6 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
              >
                Place Order
              </button>
            </div>
          </div>
        )}

        {/* PAYMENT MODAL */}
        {showPayment && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 w-[90%] max-w-md shadow-2xl">
              {!processing ? (
                <>
                  <h2 className="text-xl font-extrabold mb-4 text-zinc-900">
                    Select Payment Method
                  </h2>

                  <div className="space-y-3">
                    {["UPI", "Credit Card", "Cash on Delivery"].map((m) => (
                      <label
                        key={m}
                        className="flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer hover:bg-zinc-50"
                      >
                        <input
                          type="radio"
                          name="method"
                          checked={method === m}
                          onChange={() => setMethod(m)}
                        />
                        <span className="font-semibold text-zinc-800">{m}</span>
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={handlePayment}
                    className="w-full mt-6 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600"
                  >
                    Pay ₹{finalTotal}
                  </button>

                  <button
                    onClick={() => setShowPayment(false)}
                    className="w-full mt-3 text-sm text-zinc-500"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="animate-spin h-12 w-12 border-4 border-orange-500 border-t-transparent rounded-full mx-auto" />
                  <p className="mt-4 font-semibold text-zinc-800">
                    Processing Payment...
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}