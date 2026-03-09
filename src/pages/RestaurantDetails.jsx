import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { restaurants } from "../data/restaurants";
import { useCart } from "../context/CartContext";
// import Snowfall from "react-snowfall";
// import { fallbackByDishName } from "../utils/imageFallback";

function SkeletonCard() {
  return (
    <div className="flex gap-4 bg-white border border-zinc-200 rounded-2xl p-4 animate-pulse">
     {/* <Snowfall color="#82C3D9"/> */}
      <div className="w-24 h-24 rounded-xl bg-zinc-200" />
      <div className="flex-1">
        <div className="h-4 w-2/3 bg-zinc-200 rounded" />
        <div className="h-3 w-1/3 bg-zinc-200 rounded mt-2" />
        <div className="h-10 w-28 bg-zinc-200 rounded-xl mt-4" />
      </div>
    </div>
  );
}

export default function RestaurantDetails() {
  const { id } = useParams();
  const { addItem, inc, dec, getQty, items } = useCart();
  const [loading, setLoading] = useState(true);

  const restaurant = useMemo(
    () => restaurants.find((r) => r.id === id),
    [id]
  );

  const cartCount = items.reduce((sum, it) => sum + it.qty, 0);


  

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, [id]);

  if (!restaurant) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10 text-center">
        
        <h1 className="text-2xl font-extrabold">Restaurant not found</h1>
        <Link
          to="/"
          className="inline-block mt-5 px-5 py-2 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600"
        >
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-white">
      {/* <Snowfall color="#82C3D9"/> */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* HERO */}
        <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="relative h-60 md:h-72">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />

            <div className="relative z-10 p-6 md:p-8 text-white h-full flex flex-col justify-end">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold">
                    {restaurant.name}
                  </h1>
                  <p className="text-white/90 mt-1">{restaurant.cuisine}</p>

                  <div className="mt-3 flex flex-wrap gap-2 text-sm">
                    <span className="bg-white/15 backdrop-blur px-3 py-1 rounded-full">
                      ⭐ {restaurant.rating}
                    </span>
                    <span className="bg-white/15 backdrop-blur px-3 py-1 rounded-full">
                      ⏱ {restaurant.eta}
                    </span>
                    <span className="bg-white/15 backdrop-blur px-3 py-1 rounded-full">
                      ₹{restaurant.priceForTwo} for two
                    </span>
                  </div>
                </div>

                <Link
                  to="/cart"
                  className="hidden sm:flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3 rounded-2xl shadow-md"
                >
                  View Cart
                  {cartCount > 0 && (
                    <span className="bg-white text-orange-600 px-2 py-0.5 rounded-full text-xs font-extrabold">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </div>
            </div>
          </div>

          {/* MENU */}
          <div className="p-6 md:p-8">
            <div className="flex items-end justify-between">
              <h2 className="text-xl font-extrabold text-zinc-900">
                Recommended
              </h2>
              <p className="text-sm text-zinc-500">
                {restaurant.menu.length} items
              </p>
            </div>

            {loading ? (
              <div className="mt-5 grid md:grid-cols-2 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : (
              <div className="mt-5 grid md:grid-cols-2 gap-4">
                {restaurant.menu.map((item) => {
                  const qty = getQty(item.id);
                  const added = qty > 0;

                  return (
                    <div
                      key={item.id}
                      className="flex gap-4 bg-white border border-zinc-200 rounded-2xl p-4 hover:shadow-md transition"
                    >
                      <img
                        src={item.image || fallbackByDishName(item.name)}
                        alt={item.name}
                        className="w-24 h-24 rounded-xl object-cover border"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackByDishName(item.name);
                        }}
                      />

                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-extrabold text-zinc-900">
                              {item.name}
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                                  <p className="text-lg font-extrabold text-zinc-900">
                                    ₹{item.price}
                                  </p>

                                  <span
                                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                      item.veg
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                                  >
                                    {item.veg ? "Veg" : "Non-veg"}
                                  </span>
                                </div>

                          </div>

                          <span
                            className={`text-xs font-bold px-2 py-1 rounded-full ${
                              item.veg
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {item.veg ? "VEG" : "NON-VEG"}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                          {qty === 0 ? (
                            <button
                              onClick={() =>
                                addItem({
                                  id: item.id,
                                  name: item.name,
                                  price: item.price,
                                })
                              }
                              className="rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold px-4 py-2 shadow-sm"
                            >
                              ADD
                            </button>
                          ) : (
                            <div className="flex items-center border rounded-xl overflow-hidden">
                              <button
                                onClick={() => dec(item.id)}
                                className="px-4 py-2 font-extrabold hover:bg-zinc-100"
                              >
                                –
                              </button>
                              <span className="px-4 py-2 font-extrabold">
                                {qty}
                              </span>
                              <button
                                onClick={() => inc(item.id)}
                                className="px-4 py-2 font-extrabold hover:bg-zinc-100"
                              >
                                +
                              </button>
                            </div>
                          )}

                          {added && (
                            <span className="text-green-700 font-semibold text-sm">
                              Added ✅
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {cartCount > 0 && (
              <Link
                to="/cart"
                className="sm:hidden fixed bottom-4 left-4 right-4 bg-orange-500 hover:bg-orange-600 text-white font-extrabold px-5 py-4 rounded-2xl shadow-xl flex items-center justify-between"
              >
                <span>View Cart</span>
                <span className="bg-white text-orange-600 px-3 py-1 rounded-full text-sm">
                  {cartCount} items
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
