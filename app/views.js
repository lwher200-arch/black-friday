// HTML for the deal finder, built from the deal data. Every value is escaped
// before it goes into the page, so a store name or product title can never
// break the markup.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US')}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const day = (iso) =>
  new Date(iso).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }) + ' UTC';

// The deal signal: judged only on the discount against the usual price we
// read. It never claims a lowest-ever price, which we did not check.
export function signal(d) {
  const off = percentOff(d);
  if (off >= 50) return { cls: 'deep', label: 'Deep cut', text: `${off}% off the usual price — a deep cut.` };
  if (off >= 30) return { cls: 'solid', label: 'Solid deal', text: `${off}% off the usual price — a solid deal.` };
  if (off >= 20) return { cls: 'fair', label: 'Fair saving', text: `${off}% off the usual price — a fair saving.` };
  return { cls: 'small', label: 'Small saving', text: `${off}% off the usual price — only a small saving.` };
}

export function card(d) {
  const s = signal(d);
  return `<li class="card">
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <div class="meta">${escape(d.store)} &middot; ${escape(d.category)}</div>
  <div class="price"><span class="now">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off">${percentOff(d)}% off</span></div>
  <div class="signal ${s.cls}">${escape(s.label)}</div>
  <div class="checked">Checked ${day(d.checked)} &middot; read in ${escape(d.source)}</div>
  <a class="store-link" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &rarr;</a>
</li>`;
}

export function cards(deals) {
  if (deals.length === 0) return '<p class="empty">No deal matches those filters. Clear the search or pick another category.</p>';
  return `<ul class="grid">${deals.map(card).join('')}</ul>`;
}

export function listPage(deals, state, categories, stores) {
  const chips = ['All', ...categories]
    .map(
      (c) =>
        `<li><button type="button" data-cat="${escape(c)}" aria-pressed="${state.category === c}">${escape(c)}</button></li>`,
    )
    .join('');
  const storeOptions = ['All stores', ...stores]
    .map(
      (s) =>
        `<option value="${escape(s)}"${state.store === s ? ' selected' : ''}>${escape(s)}</option>`,
    )
    .join('');
  return `<div class="controls">
  <input type="search" id="q" placeholder="Search deals, stores, categories&hellip;" value="${escape(state.query)}" aria-label="Search deals">
  <select id="store" aria-label="Filter by store">${storeOptions}</select>
  <select id="minoff" aria-label="Minimum discount">
    <option value="0"${state.minOff === 0 ? ' selected' : ''}>Any discount</option>
    <option value="20"${state.minOff === 20 ? ' selected' : ''}>20% off or more</option>
    <option value="30"${state.minOff === 30 ? ' selected' : ''}>30% off or more</option>
    <option value="40"${state.minOff === 40 ? ' selected' : ''}>40% off or more</option>
    <option value="50"${state.minOff === 50 ? ' selected' : ''}>50% off or more</option>
  </select>
  <select id="sort" aria-label="Sort deals">
    <option value="off"${state.sort === 'off' ? ' selected' : ''}>Biggest discount</option>
    <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price</option>
    <option value="name"${state.sort === 'name' ? ' selected' : ''}>Name A–Z</option>
  </select>
</div>
<ul class="chips">${chips}</ul>
<p class="count">${deals.length} of ${state.total} deals shown</p>
${cards(deals)}`;
}

export function detailPage(d, related) {
  const s = signal(d);
  const rel =
    related.length === 0
      ? ''
      : `<section class="related"><h2>More in ${escape(d.category)}</h2><ul>${related
          .map(
            (r) =>
              `<li><a href="#/deal/${encodeURIComponent(r.id)}">${escape(r.title)}</a><br>${escape(r.store)} &middot; ${usd(r.price)} <s>${usd(r.was)}</s> (${percentOff(r)}% off)</li>`,
          )
          .join('')}</ul></section>`;
  return `<article class="detail">
  <p class="back"><a href="#/">&larr; All deals</a></p>
  <h1>${escape(d.title)}</h1>
  <div class="meta">${escape(d.store)} &middot; ${escape(d.category)}</div>
  <div class="price"><span class="now">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off">${percentOff(d)}% off</span></div>
  <div class="verdict"><strong>${escape(s.label)}</strong>${escape(s.text)}</div>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off — you save ${usd(d.was - d.price)}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <a class="store-btn" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &rarr;</a>
  ${rel}
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
