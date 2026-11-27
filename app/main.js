// Black Friday Beacon: a deal list with search and filters, and a page for
// each deal, on hash routes. The deals live in data.js, so the site needs no
// network to show them; each deal links out to its store.
//
//   #/            the list, with search, category chips, store and discount
//                 filters, and sorting
//   #/deal/<id>   one deal, with its verdict, check time and source
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { detailPage, listPage, missingPage, percentOff } from './views.js';

const app = document.getElementById('app');

const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();

const state = {
  query: '',
  category: 'All',
  store: 'All stores',
  minOff: 0,
  sort: 'off',
  total: deals.length,
};

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All stores' && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'off') shown = [...shown].sort((a, b) => percentOff(b) - percentOff(a));
  else if (state.sort === 'price') shown = [...shown].sort((a, b) => a.price - b.price);
  else shown = [...shown].sort((a, b) => a.title.localeCompare(b.title));
  return shown;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Black Friday Beacon`;
    if (found) {
      const related = deals
        .filter((d) => d.category === found.category && d.id !== found.id)
        .sort((a, b) => percentOff(b) - percentOff(a))
        .slice(0, 3);
      app.innerHTML = detailPage(found, related);
    } else {
      app.innerHTML = missingPage();
    }
  } else {
    document.title = 'Black Friday Beacon — real deals, checked today';
    app.innerHTML = listPage(applyFilters(), state, categories, stores);
    const q = app.querySelector('#q');
    q.addEventListener('input', () => {
      state.query = q.value;
      render();
      const next = app.querySelector('#q');
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    });
    app.querySelector('#store').addEventListener('change', (e) => {
      state.store = e.target.value;
      render();
    });
    app.querySelector('#minoff').addEventListener('change', (e) => {
      state.minOff = Number(e.target.value);
      render();
    });
    app.querySelector('#sort').addEventListener('change', (e) => {
      state.sort = e.target.value;
      render();
    });
    app.querySelectorAll('.chips button').forEach((b) =>
      b.addEventListener('click', () => {
        state.category = b.dataset.cat;
        render();
      }),
    );
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
