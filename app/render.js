// Rendering: deal cards on the board and the single-deal detail view.
// All text comes from data.js; nothing here fetches anything.

import { deals, discountPct, saved, SIGNAL_LABEL } from "./data.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone: "UTC",
  });
}

function cardHtml(d) {
  return `
<article class="card" data-id="${d.id}">
  <span class="badge badge-${d.signal}">${SIGNAL_LABEL[d.signal]}</span>
  <h2><a href="#/deal/${d.id}">${d.title}</a></h2>
  <p class="meta">${d.store} &middot; ${d.category}</p>
  <p class="price-row">
    <span class="price">${money(d.price)}</span>
    <span class="was">${money(d.was)}</span>
    <span class="off">${discountPct(d)}% off</span>
  </p>
  <p class="why">${d.why}</p>
  <p class="checked">Checked ${checkedLabel(d.checked)} &middot; ${d.source}</p>
  <a class="store-link" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
</article>`;
}

export function renderBoard(list, el) {
  el.innerHTML = list.map(cardHtml).join("");
}

export function renderDetail(id, el) {
  const d = deals.find((x) => x.id === id);
  if (!d) {
    el.innerHTML = `<p class="empty">That deal is not on this board.</p>`;
    return false;
  }
  // The heading repeats the deal's own badge, price and evidence, so the detail
  // page stands alone as a shareable view of one deal.
  el.innerHTML = `
<a class="back" href="#/">&larr; Back to all deals</a>
<span class="badge badge-${d.signal}">${SIGNAL_LABEL[d.signal]}</span>
<h2>${d.title}</h2>
<p class="meta">${d.store} &middot; ${d.category}</p>
<p class="price-row">
  <span class="price">${money(d.price)}</span>
  <span class="was">${money(d.was)}</span>
  <span class="off">${discountPct(d)}% off &middot; save ${money(saved(d))}</span>
</p>
<p class="why">${d.why}</p>
<dl>
  <dt>Store</dt><dd>${d.store}</dd>
  <dt>Sale price</dt><dd>${money(d.price)}</dd>
  <dt>Usual price</dt><dd>${money(d.was)}</dd>
  <dt>Discount</dt><dd>${discountPct(d)}% off, saving ${money(saved(d))}</dd>
  <dt>Price checked</dt><dd>${checkedLabel(d.checked)}</dd>
  <dt>Source</dt><dd>${d.source}</dd>
</dl>
<a class="store-link" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>`;
  return true;
}
