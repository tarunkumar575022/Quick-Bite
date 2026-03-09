import React, { useEffect, useMemo, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import { restaurants } from "../data/restaurants";
import Snowfall from "react-snowfall";

function RestaurantCardShimmer() {
  return (
    <div className="bg-white/90 border border-white/30 rounded-2xl overflow-hidden">
      {/* <Snowfall color="#82C3D9"/> */}
      <div className="relative h-52 bg-zinc-200 overflow-hidden">
        <div className="absolute inset-0 shimmer" />
      </div>
      <div className="p-5 space-y-3">
        <div className="relative h-5 w-2/3 bg-zinc-200 rounded overflow-hidden">
          <div className="absolute inset-0 shimmer" />
        </div>
        <div className="relative h-4 w-1/2 bg-zinc-200 rounded overflow-hidden">
          <div className="absolute inset-0 shimmer" />
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="relative h-4 w-1/3 bg-zinc-200 rounded overflow-hidden">
            <div className="absolute inset-0 shimmer" />
          </div>
          <div className="relative h-7 w-16 bg-zinc-200 rounded-full overflow-hidden">
            <div className="absolute inset-0 shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}

const CHIPS = [
  { key: "all", label: "All" },
  { key: "topRated", label: "Top Rated" },
  { key: "fast", label: "Fast Delivery" },
  { key: "pureVeg", label: "Pure Veg" },
  { key: "Burgers", label: "Burgers" },
  { key: "Pizza", label: "Pizza" },
  { key: "Biryani", label: "Biryani" },
  { key: "South Indian", label: "South Indian" },
  { key: "Chinese", label: "Chinese" },
  { key: "Desserts", label: "Desserts" },
  { key: "Cafe", label: "Cafe" },
];

export default function Home() {
  const [q, setQ] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [vegOnly, setVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState("none");
  const [activeChip, setActiveChip] = useState("all");
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  const isPureVegRestaurant = (r) => {
    const menu = r.menu || [];
    return menu.length > 0 && menu.every((m) => m.veg);
  };

  const chipFiltered = useMemo(() => {
    let list = [...restaurants];

    if (activeChip === "topRated") list = list.filter((r) => r.rating >= 4.5);

    if (activeChip === "fast") {
      list = list
        .sort(
          (a, b) =>
            parseInt(a.eta.split("-")[0]) - parseInt(b.eta.split("-")[0])
        )
        .slice(0, 10);
    }

    if (activeChip === "pureVeg") list = list.filter(isPureVegRestaurant);

    const cuisineKeys = [
      "Burgers",
      "Pizza",
      "Biryani",
      "South Indian",
      "Chinese",
      "Desserts",
      "Cafe",
    ];
    if (cuisineKeys.includes(activeChip)) {
      list = list.filter((r) => r.cuisine?.includes(activeChip));
    }

    return list;
  }, [activeChip]);

  const filtered = useMemo(() => {
    const query = q.toLowerCase().trim();

    let result = chipFiltered
      .filter((r) => r.name.toLowerCase().includes(query))
      .filter((r) => r.rating >= minRating)
      .filter((r) => (vegOnly ? isPureVegRestaurant(r) : true));

    if (sortBy === "rating")
      result = [...result].sort((a, b) => b.rating - a.rating);

    if (sortBy === "delivery") {
      result = [...result].sort(
        (a, b) => parseInt(a.eta.split("-")[0]) - parseInt(b.eta.split("-")[0])
      );
    }

    if (sortBy === "price")
      result = [...result].sort((a, b) => a.priceForTwo - b.priceForTwo);

    return result;
  }, [q, minRating, vegOnly, sortBy, chipFiltered]);

  return (
    <div className="min-h-screen bg-black pt-16 bg-gradient-to-r from-black/70 to-black/40">
      <Snowfall color="#82C3D9"/>
      {/* shimmer css */}
      <style>{`
        .shimmer {
          background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.55) 50%, rgba(255,255,255,0) 100%);
          transform: translateX(-100%);
          animation: shimmer 1.2s infinite;
        }
        @keyframes shimmer { 100% { transform: translateX(100%); } }
      `}</style>

      {/* ✅ HERO */}
      <section className="relative w-full min-h-screen">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2400&auto=format&fit=crop"
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10">
          {/* top content */}
          <div className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-8">
            {/* ✅ MORE SPACE BETWEEN LEFT & RIGHT */}
            <div className="grid lg:grid-cols-2 gap-16 xl:gap-28 items-start">
              {/* LEFT */}
              <div className="text-white max-w-xl">
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                  Order food &
                  <br />
                  Discover best restaurants.
                </h1>
                <p className="mt-4 text-lg text-white/80">
                  QuickBite — Swiggy-style UI with filters, chips, offers & shimmer.
                </p>

                {/* chips */}
                {/* <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
                  {CHIPS.map((c) => {
                    const active = activeChip === c.key;
                    return (
                      <button
                        key={c.key}
                        onClick={() => setActiveChip(c.key)}
                        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-extrabold border transition
                          ${
                            active
                              ? "bg-orange-500 text-white border-orange-500 shadow"
                              : "bg-white/10 text-white border-white/25 hover:border-orange-300"
                          }
                        `}
                      >
                        {c.label}
                      </button>
                    );
                  })}
                </div> */}
              </div>

              {/* RIGHT */}
              <div className="bg-white/15 backdrop-blur-xl rounded-3xl border border-white/25 p-6 md:p-7">
                <div className="grid gap-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      className="rounded-xl bg-white text-zinc-900 border border-white/40 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Search restaurants..."
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                    />

                    <select
                      className="rounded-xl bg-white text-zinc-900 border border-white/40 px-4 py-3 shadow-sm focus:ring-2 focus:ring-orange-500"
                      value={minRating}
                      onChange={(e) => setMinRating(Number(e.target.value))}
                    >
                      <option value={0}>All ratings</option>
                      <option value={4}>4.0+ Rating</option>
                      <option value={4.3}>4.3+ Rating</option>
                      <option value={4.5}>4.5+ Rating</option>
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <select
                      className="rounded-xl bg-white text-zinc-900 border border-white/40 px-4 py-3 shadow-sm focus:ring-2 focus:ring-orange-500"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="none">Sort By</option>
                      <option value="rating">Rating</option>
                      <option value="delivery">Fast Delivery</option>
                      <option value="price">Price</option>
                    </select>

                    <label className="flex items-center gap-3 rounded-xl bg-white text-zinc-900 border border-white/40 px-4 py-3 shadow-sm">
                      <input
                        type="checkbox"
                        checked={vegOnly}
                        onChange={(e) => setVegOnly(e.target.checked)}
                        className="h-4 w-4 accent-orange-500"
                      />
                      <span className="text-sm font-extrabold">Pure Veg</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ SECTION TITLE INSIDE HERO */}
            <div className="mt-12 flex items-end justify-between text-white">
              <h2 className="text-2xl font-extrabold">Restaurants near you</h2>
              <p className="text-sm text-white/70">
                {loading ? "Loading..." : `${filtered.length} results`}
              </p>
            </div>

            {/* ✅ CARDS INSIDE HERO + BIGGER SIZE */}
            {loading ? (
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <RestaurantCardShimmer key={i} />
                ))}
              </div>
            ) : (
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filtered.map((r) => (
                  <div key={r.id} className="scale-[1.03] hover:scale-[1.06] transition">
                    <RestaurantCard r={r} />
                  </div>
                ))}
              </div>
            )}

            {/* spacing bottom */}
            <div className="h-16" />
          </div>
        </div>
      </section>
    </div>
  );
}
