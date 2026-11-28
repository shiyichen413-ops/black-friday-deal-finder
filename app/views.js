// DealCheck — the two views: the deal grid and one deal's page.
// Pure string builders; main.js wires them to the hash router.

import { VERDICTS, esc, money, offPercent, saving } from "./lib.js";

export function verdictPill(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="pill pill-${deal.verdict}" title="${esc(v.hint)}">${esc(v.label)}</span>`;
}

export function offBadge(deal) {
  const off = offPercent(deal);
  if (off <= 0) return `<span class="off off-none">full price</span>`;
  return `<span class="off">−${off}%</span>`;
}

export function dealCard(deal) {
  return `
  <article class="card">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      ${offBadge(deal)}
    </div>
    <h3 class="card-name"><a href="#/deal/${deal.id}">${esc(deal.name)}</a></h3>
    <p class="price-row">
      <span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="save">save ${money(saving(deal))}</span>
    </p>
    <p class="verdict-line">${verdictPill(deal)}</p>
    <p class="evidence">${esc(deal.evidence)}</p>
    <p class="card-foot">
      <a class="go" href="${esc(deal.url)}" target="_blank" rel="noopener">See it at ${esc(deal.store)} →</a>
      <span class="checked">Checked ${esc(deal.checked)}</span>
    </p>
  </article>`;
}

export function gridView(deals, state, total) {
  if (deals.length === 0) {
    return `
    <section class="empty">
      <h2>No deals match that</h2>
      <p>Try a wider discount, another store, or clear the search — every deal here was checked by hand, so the list is short on purpose.</p>
      <p><a class="go" href="#/">Show all deals</a></p>
    </section>`;
  }
  const cards = deals.map(dealCard).join("");
  return `
  <p class="count">Showing <strong>${deals.length}</strong> of ${total} checked deals</p>
  <section class="grid">${cards}</section>`;
}

export function detailView(deal, others) {
  const off = offPercent(deal);
  const v = VERDICTS[deal.verdict];
  const sameProduct = others
    .filter((d) => d.name === deal.name && d.id !== deal.id)
    .map(
      (d) => `
      <li>
        <a href="#/deal/${d.id}">${esc(d.store)}</a> — ${money(d.price)}
        <span class="muted">(${offPercent(d)}% off, checked ${esc(d.checked)})</span>
      </li>`,
    )
    .join("");
  return `
  <article class="detail">
    <p class="crumbs"><a href="#/">← All deals</a> · ${esc(deal.category)}</p>
    <h2>${esc(deal.name)}</h2>
    <p class="detail-sub">${esc(deal.blurb)}</p>
    <div class="detail-price">
      <span class="price big">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      ${offBadge(deal)}
      <span class="save">you save ${money(saving(deal))}</span>
    </div>
    <p class="verdict-line">${verdictPill(deal)} <span class="muted">${esc(v.hint)}</span></p>
    <p class="evidence big-evidence">${esc(deal.evidence)}</p>
    <p><a class="go big-go" href="${esc(deal.url)}" target="_blank" rel="noopener">See it at ${esc(deal.store)} →</a></p>
    ${
      sameProduct
        ? `<h3>Same product, other stores</h3><ul class="also">${sameProduct}</ul>`
        : ""
    }
    <h3>How this price was checked</h3>
    <dl class="facts">
      <div><dt>Store</dt><dd>${esc(deal.store)}</dd></div>
      <div><dt>Sale price</dt><dd>${money(deal.price)}</dd></div>
      <div><dt>Usual price</dt><dd>${money(deal.was)}</dd></div>
      <div><dt>Discount</dt><dd>${off}% (${money(saving(deal))} off)</dd></div>
      <div><dt>Checked</dt><dd>${esc(deal.checked)}</dd></div>
      <div><dt>Price read in</dt><dd><a href="${esc(deal.sourceUrl)}" target="_blank" rel="noopener">${esc(deal.source)}</a></dd></div>
    </dl>
  </article>`;
}
