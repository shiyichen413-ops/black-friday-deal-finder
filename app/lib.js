// DealCheck — small shared helpers: money, discounts, verdicts,
// filtering and sorting. No state lives here; main.js owns that.

export const VERDICTS = {
  "new-low": { label: "New low", hint: "Lowest price the source has tracked" },
  strong: { label: "Strong deal", hint: "A deep cut, the best we found" },
  good: { label: "Good price", hint: "A real saving worth taking" },
  routine: { label: "Routine sale", hint: "A saving this product shows often" },
  full: { label: "Full price", hint: "No discount — listed for stock" },
};

// How trustworthy a verdict is, best first — used to sort the grid
// when the shopper asks for "best deals first".
export const VERDICT_RANK = { "new-low": 0, strong: 1, good: 2, routine: 3, full: 4 };

export function money(n) {
  const cents = Math.round(n * 100) / 100;
  return cents.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(cents) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function offPercent(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saving(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))];
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

// The one filter the whole site runs on. `state` is
// { q, cat, store, off, sort } as main.js keeps it in the hash.
export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.cat !== "All" && d.category !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.off > 0 && offPercent(d) < state.off) return false;
    if (
      q &&
      !`${d.name} ${d.store} ${d.category}`.toLowerCase().includes(q)
    )
      return false;
    return true;
  });
  const by = {
    best: (a, b) =>
      VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
      offPercent(b) - offPercent(a),
    percent: (a, b) => offPercent(b) - offPercent(a),
    saving: (a, b) => saving(b) - saving(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  };
  return out.sort(by[state.sort] ?? by.best);
}

export function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
