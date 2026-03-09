import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="mt-2 text-zinc-600">Page not found.</p>
      <Link to="/" className="inline-block mt-6 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold px-5 py-3">
        Go Home
      </Link>
      <div className="mt-8 text-center text-zinc-500 text-lg font-medium">
  😕 No restaurants found
</div>

    </div>
  );
}
