import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const VALID_EMAIL = "admin@gmail.com";
  const VALID_PASSWORD = "1234";

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (email === VALID_EMAIL && password === VALID_PASSWORD) {
        localStorage.setItem("token", "demo_token");
        navigate(from, { replace: true });
      } else {
        setError("Invalid credentials. Use admin@gmail.com / 1234");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center">

      {/* ✅ FULL BACKGROUND IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2200&auto=format&fit=crop"
        alt="food background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Title on top */}
      <div className="absolute top-20 text-center text-white px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Order Delicious Food Anytime 🍔
        </h1>
        <p className="mt-3 text-white/80 text-lg">
          Fast delivery. Fresh meals. Your cravings, delivered.
        </p>
      </div>

      {/* ✅ LOGIN CARD */}
      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8">
        <h2 className="text-2xl font-extrabold text-center mb-6">
          Admin Login
        </h2>

        {error && (
          <div className="mb-4 bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm font-semibold text-zinc-700">
              Email
            </label>
            <input
              type="email"
              placeholder="admin@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-zinc-700">
              Password
            </label>
            <input
              type="password"
              placeholder="1234"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-xs text-zinc-500 mt-4 text-center">
          Demo: admin@gmail.com / 1234
        </p>
      </div>
    </div>
  );
}
