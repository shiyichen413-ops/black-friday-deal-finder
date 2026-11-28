// DealCheck — the router and the toolbar wiring.
//
// Routes (hash based, so the site works from any static server):
//   #/                     the deal grid, filters in the query
//   #/?cat=TVs&off=40      the grid with filters applied
//   #/deal/<id>            one deal's page
//
// Filter state lives in the hash query, so a filtered view is a
// link that can be shared — and screenshotted exactly as a
// shopper would see it.

import { DEALS } from "./data.js";
import {
  applyFilters,
  categoriesOf,
  money,
  offPercent,
  saving,
  storesOf,
} from "./lib.js";
import { detailView, gridView } from "./views.js";

const DEFAULTS = { q: "", cat: "All", store: "All", off: 0, sort: "best" };

const app = document.querySelector("#app");
const els = {
  q: document.querySelector("#q"),
  cats: document.querySelector("#cats"),
  store: document.querySelector("#store"),
  off: document.querySelector("#off"),
  sort: document.querySelector("#sort"),
  stats: document.querySelector("#stats"),
};

function readState(params) {
  return {
    q: params.get("q") ?? DEFAULTS.q,
    cat: params.get("cat") ?? DEFAULTS.cat,
    store: params.get("store") ?? DEFAULTS.store,
    off: Number(params.get("off") ?? DEFAULTS.off) || 0,
    sort: params.get("sort") ?? DEFAULTS.sort,
  };
}

function hashFor(state) {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.cat !== "All") p.set("cat", state.cat);
  if (state.store !== "All") p.set("store", state.store);
  if (state.off) p.set("off", String(state.off));
  if (state.sort !== "best") p.set("sort", state.sort);
  const s = p.toString();
  return s ? `#/?${s}` : "#/";
}

function buildToolbar() {
  els.cats.innerHTML = ["All", ...categoriesOf(DEALS)]
    .map(
      (c) =>
        `<button type="button" class="chip" data-cat="${c}">${c}</button>`,
    )
    .join("");
  els.store.innerHTML =
    `<option value="All">All stores</option>` +
    storesOf(DEALS)
      .map((s) => `<option value="${s}">${s}</option>`)
      .join("");
  els.cats.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (btn) update({ cat: btn.dataset.cat });
  });
  els.q.addEventListener("input", () => update({ q: els.q.value }, true));
  els.store.addEventListener("change", () => update({ store: els.store.value }));
  els.off.addEventListener("change", () => update({ off: Number(els.off.value) }));
  els.sort.addEventListener("change", () => update({ sort: els.sort.value }));

  const biggest = DEALS.reduce((a, b) => (saving(b) > saving(a) ? b : a));
  const stores = storesOf(DEALS).length;
  els.stats.textContent =
    `${DEALS.length} deals checked by hand · ${stores} stores · ` +
    `biggest saving ${money(saving(biggest))} (${offPercent(biggest)}% off the ${biggest.name})`;
}

let current = { ...DEFAULTS };

function update(patch, keepFocus = false) {
  current = { ...current, ...patch };
  const next = hashFor(current);
  if (location.hash === next && !keepFocus) render();
  else location.hash = next;
  if (keepFocus) render();
}

function syncToolbar(state) {
  els.q.value = state.q;
  els.store.value = state.store;
  els.off.value = String(state.off);
  els.sort.value = state.sort;
  els.cats.querySelectorAll("[data-cat]").forEach((b) => {
    b.classList.toggle("on", b.dataset.cat === state.cat);
    b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat));
  });
}

function render() {
  const hash = location.hash || "#/";
  const [path, query = ""] = hash.slice(1).split("?");
  const params = new URLSearchParams(query);
  const dealMatch = path.match(/^\/deal\/(.+)$/);
  if (dealMatch) {
    const deal = DEALS.find((d) => d.id === dealMatch[1]);
    document.body.classList.add("on-detail");
    app.innerHTML = deal
      ? detailView(deal, DEALS)
      : `<section class="empty"><h2>That deal is gone</h2><p><a class="go" href="#/">Back to all deals</a></p></section>`;
    window.scrollTo(0, 0);
    return;
  }
  document.body.classList.remove("on-detail");
  current = readState(params);
  syncToolbar(current);
  app.innerHTML = gridView(applyFilters(DEALS, current), current, DEALS.length);
}

buildToolbar();
window.addEventListener("hashchange", render);
render();
