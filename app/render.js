// Card rendering for the deal grid.

import { CHECKED_LABEL } from "./deals.js";
import { discountPercent, money, savingAmount, verdictFor } from "./format.js";

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  const verdict = verdictFor(deal);
  const card = document.createElement("article");
  card.className = "deal-card";
  card.innerHTML = `
    <div class="card-top">
      <span class="badge-off">-${pct}%</span>
      <span class="verdict verdict-${verdict.tone}">${verdict.label}</span>
    </div>
    <h2 class="deal-name">${escapeHtml(deal.name)}</h2>
    <p class="deal-meta">${escapeHtml(deal.store)} &middot; ${escapeHtml(deal.category)}</p>
    <p class="price-row">
      <span class="price-now">${money(deal.price)}</span>
      <span class="price-was">${money(deal.was)}</span>
      <span class="price-save">Save ${money(savingAmount(deal))}</span>
    </p>
    <p class="deal-note">${escapeHtml(deal.note)}</p>
    <p class="deal-source">Price read: ${escapeHtml(deal.source)}. ${CHECKED_LABEL}.</p>
    <a class="deal-link" href="${deal.url}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)}</a>
  `;
  return card;
}

export function renderGrid(grid, deals) {
  grid.replaceChildren(...deals.map(dealCard));
}
