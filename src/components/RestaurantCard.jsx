import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function RestaurantCard({ r }) {
  const [fav, setFav] = useState(false);

  const isPureVeg = useMemo(() => {
    const menu = r.menu || [];
    return menu.length > 0 && menu.every((m) => m.veg);
  }, [r.menu]);

  const offerText = r.offer || "30% OFF";

  return (
    <div className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <Link to={`/restaurants/${r.id}`}>
          <img
            src={r.image}
            alt={r.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80";
            }}
          />

          {/* overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-100" />
        </Link>

        {/* ✅ Offer Ribbon (Swiggy like) */}
        <div className="absolute top-3 left-3">
          <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
            {offerText}
          </span>
        </div>

        {/* Pure Veg Badge */}
        {isPureVeg && (
          <div className="absolute top-3 right-3">
            <span className="bg-green-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
              PURE VEG
            </span>
          </div>
        )}

        {/* Favorite */}
        {/* <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setFav((p) => !p);
          }}
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur grid place-items-center shadow-md hover:scale-105 transition"
          aria-label="Favorite"
        >
          <span className={fav ? "text-red-500" : "text-zinc-500"}>
            {fav ? "❤️" : "🤍"}
          </span>
        </button> */}
      </div>

      {/* Content */}
      <Link to={`/restaurants/${r.id}`} className="block p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-zinc-900 group-hover:text-orange-600 transition">
              {r.name}
            </h3>
            <p className="text-sm text-zinc-600 mt-0.5">{r.cuisine}</p>
          </div>

          <span className="text-xs font-black bg-green-100 text-green-700 px-2 py-1 rounded-full shadow-sm">
            ⭐ {r.rating}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 font-semibold">
            ⏱ {r.eta}
          </span>
          <span className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 font-semibold">
            ₹{r.priceForTwo} for two
          </span>
          <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 font-extrabold border border-orange-200">
            FREE DELIVERY*
          </span>
        </div>
      </Link>
    </div>
  );
}
