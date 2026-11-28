// Filtering, searching and sorting for the deal board.
// Pure functions over the deals list, so the board is easy to test.

import { deals, discountPct, saved } from "./data.js";

export const SORTS = {
  discount: (a, b) => discountPct(b) - discountPct(a) || saved(b) - saved(a),
  saving: (a, b) => saved(b) - saved(a) || discountPct(b) - discountPct(a),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

/**
 * Return the deals matching the given state.
 * state: { query, category, store, minDiscount, sort }
 * query matches the product title, the store or the category, case-insensitive.
 */
export function applyFilters(state) {
  const q = (state.query || "").trim().toLowerCase();
  const list = deals.filter((d) => {
    if (state.category && state.category !== "All" && d.category !== state.category) return false;
    if (state.store && state.store !== "All" && d.store !== state.store) return false;
    if (state.minDiscount && discountPct(d) < state.minDiscount) return false;
    if (q) {
      const hay = `${d.title} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const sortFn = SORTS[state.sort] || SORTS.discount;
  return [...list].sort(sortFn);
}

export function totalSaving(list) {
  return list.reduce((sum, d) => sum + saved(d), 0);
}
