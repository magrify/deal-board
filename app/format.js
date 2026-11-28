// Small formatting helpers shared by the renderer.

export function money(value) {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return "$" + value.toLocaleString("en-US", {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

export function discountPercent(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function verdictFor(deal) {
  const pct = discountPercent(deal);
  if (pct >= 50) return { label: "Strong deal", tone: "strong" };
  if (pct >= 30) return { label: "Good price", tone: "good" };
  return { label: "Routine sale", tone: "routine" };
}
