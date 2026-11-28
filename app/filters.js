// Filtering and sorting over the shipped deal data. Pure functions, no DOM.

import { discountPercent, savingAmount } from "./format.js";

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((deal) => deal[key]))].sort();
}

export function filterDeals(deals, state) {
  const query = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (discountPercent(deal) < state.minDiscount) return false;
    if (query) {
      const haystack = `${deal.name} ${deal.store} ${deal.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sortBy) {
  const sorted = [...deals];
  if (sortBy === "price-low") sorted.sort((a, b) => a.price - b.price);
  else if (sortBy === "price-high") sorted.sort((a, b) => b.price - a.price);
  else if (sortBy === "savings") sorted.sort((a, b) => savingAmount(b) - savingAmount(a));
  else sorted.sort((a, b) => discountPercent(b) - discountPercent(a));
  return sorted;
}

export function applyState(deals, state) {
  return sortDeals(filterDeals(deals, state), state.sortBy);
}
