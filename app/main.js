// Wires the controls to the data: search, category, store, discount, sort.
// Initial state can come from the URL query string (for example
// ?category=TVs&discount=40) so a filtered view can be linked or pictured.

import { deals } from "./deals.js";
import { applyState, uniqueValues } from "./filters.js";
import { discountPercent } from "./format.js";
import { renderGrid } from "./render.js";

const state = { query: "", category: "all", store: "all", minDiscount: 0, sortBy: "discount" };

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#filter-category");
const storeSelect = document.querySelector("#filter-store");
const discountSelect = document.querySelector("#filter-discount");
const sortSelect = document.querySelector("#sort-by");
const grid = document.querySelector("#deal-grid");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");

function fillSelect(select, values, allLabel) {
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = allLabel;
  select.append(all);
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  }
}

fillSelect(categorySelect, uniqueValues(deals, "category"), "All categories");
fillSelect(storeSelect, uniqueValues(deals, "store"), "All stores");

function readUrlState() {
  const params = new URLSearchParams(location.search);
  if (params.get("q")) { state.query = params.get("q"); searchInput.value = state.query; }
  if (params.get("category") && [...categorySelect.options].some((o) => o.value === params.get("category"))) {
    state.category = params.get("category"); categorySelect.value = state.category;
  }
  if (params.get("store") && [...storeSelect.options].some((o) => o.value === params.get("store"))) {
    state.store = params.get("store"); storeSelect.value = state.store;
  }
  if (params.get("discount")) {
    state.minDiscount = Number(params.get("discount")) || 0;
    discountSelect.value = String(state.minDiscount);
    if (discountSelect.value === "") discountSelect.value = "0";
  }
  if (params.get("sort")) { state.sortBy = params.get("sort"); sortSelect.value = state.sortBy; }
}

function update() {
  const shown = applyState(deals, state);
  renderGrid(grid, shown);
  const filterNote = state.category !== "all" || state.store !== "all" || state.minDiscount > 0 || state.query
    ? " (filtered)"
    : "";
  count.textContent = `Showing ${shown.length} of ${deals.length} deals${filterNote}`;
  empty.hidden = shown.length !== 0;
}

function renderHeadStats() {
  const stores = uniqueValues(deals, "store").length;
  const best = Math.max(...deals.map(discountPercent));
  document.querySelector("#head-stats").innerHTML =
    `<strong>${deals.length}</strong> deals<br><strong>${stores}</strong> stores<br><strong>${best}%</strong> top discount`;
}

searchInput.addEventListener("input", () => { state.query = searchInput.value; update(); });
categorySelect.addEventListener("change", () => { state.category = categorySelect.value; update(); });
storeSelect.addEventListener("change", () => { state.store = storeSelect.value; update(); });
discountSelect.addEventListener("change", () => { state.minDiscount = Number(discountSelect.value); update(); });
sortSelect.addEventListener("change", () => { state.sortBy = sortSelect.value; update(); });
document.querySelector("#clear-filters").addEventListener("click", () => {
  Object.assign(state, { query: "", category: "all", store: "all", minDiscount: 0, sortBy: "discount" });
  searchInput.value = ""; categorySelect.value = "all"; storeSelect.value = "all";
  discountSelect.value = "0"; sortSelect.value = "discount";
  update();
});

readUrlState();
renderHeadStats();
update();
