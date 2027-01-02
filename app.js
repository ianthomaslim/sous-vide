import { CATS, RECIPES, byId } from './recipes.js';
import { minutesNeeded } from './pasteur.js';
import { PHOTOS, LICENCES } from './photos.js';
import { WAYS, stepsFor } from './recipes/ways.js';

const $ = (id) => document.getElementById(id);
const PROPER = new Set(['hainan-chilli']); // sauces named after a place
const catById = Object.fromEntries(CATS.map((c) => [c.id, c]));
const isSauce = (r) => r.cat.id === 'sauce';

// Numbers
const FRACTIONS = [[0, ''], [0.125, '⅛'], [0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾'], [1, '']];
const fraction = (n, unit = '') => {
  if (/g|ml|litres/.test(unit)) return `${n}`;
  const whole = Math.floor(n);
  const [value, glyph] = FRACTIONS.reduce((best, f) => (Math.abs(f[0] - (n - whole)) < Math.abs(best[0] - (n - whole)) ? f : best));
  return `${whole + (value === 1 ? 1 : 0) || (glyph ? '' : '0')}${glyph}`;
};
const duration = (h) => (h < 1 ? `${h * 60} min` : `${fraction(h)} h`);
const shortMinutes = (m) => (m < 60 ? `${m} min` : duration(m / 60));
const fahrenheit = (c) => Math.round(c * 1.8 + 32);

// "1.5 tbsp soy, ..." scaled by k. Lines that do not start with a number stay as they are.
// One or more of something: "1 garlic clove", "2 garlic cloves". The part is counted ("lime leaves"), and only without one the thing itself ("limes").
const PARTS = /\b(batch|bunch|lea(?=(?:f|ves)\b(?! piece))|piece|yolk|strip|cube|slice|sprig|head|handful|sheet|sachet|stick|stalk|clove|bulb|leg|ring|bun|skewer)(?:f|ves|e?s)?\b/;
const THINGS = /\b(onion|shallot|leek|egg|breast|thigh|fillet|steak|portion|lemon|lime|orange|apple|mango|carrot|cucumber|courgette|cabbage|lettuce|candlenut|tortilla|flatbread|bread|pepper|potato|tomato|chilli)(?:e?s)?\b/;
const count = (one, n) => (one === 'lea' ? (n <= 1 ? 'leaf' : 'leaves') : n <= 1 ? one : one + (/(ch|o|li)$/.test(one) ? 'es' : 's'));
const scale = (line, k) => line
  .replace(/^(\d+(?:\.\d+)?)( (?:g|ml|kg|litres|tbsp)\b)?([^,]*)/, (_, amount, unit = '', what) => {
    const n = amount * k;
    if (k === 1) return fraction(+amount, unit) + unit + what;
    if (/kg|litres/.test(unit)) return (n < 1 ? `${Math.round(n * 1000)} ${unit === ' kg' ? 'g' : 'ml'}` : `${+n.toFixed(2)}${n === 1 ? unit.replace('litres', 'litre') : unit}`) + what;
    if (unit === ' g' && n >= 1000) return `${+(n / 1000).toFixed(2)} kg${what}`;
    if (unit === ' tbsp') return (n < 0.5 ? `${fraction(Math.max(0.125, n * 3))} tsp` : `${fraction(n)} tbsp`) + what;
    if (unit) return Math.max(1, Math.round(n)) + unit + what;
    return fraction(Math.max(0.125, n)) + what.replace(PARTS.test(what) ? PARTS : THINGS, (__, one) => count(one, n));
  })
  .replace(/\[\[(.+?)\]\]/g, (_, id) => `<a href="#${id}">${byId[id].name.replace(/^./, (c) => (PROPER.has(id) ? c : c.toLowerCase()))}</a>`);

// Times and temperatures in the steps stand out, so they can be read from a distance.
const mark = (text) => text.replace(/\d[\d.]*[¼½¾⅓⅔]?( to \d[\d.]*[¼½¾⅓⅔]?)? ?(°C|minutes?|min|hours?|h|seconds?)(?![a-z])/g, '<b>$&</b>').replace(/(\d) (?=cm|mm|g|ml)/g, '$1\u00a0');

// Photos
const photo = (id, small, attrs = '') => `<img src="photos/${small ? 'small/' : ''}${id}.webp" alt="${PHOTOS[id].alt}" ${small ? 'width="480" height="360"' : 'width="1000" height="750"'} ${attrs}>`;
const lazy = 'loading="lazy" decoding="async"';
const licence = (p) => `<a href="${LICENCES[p.licence]}">${p.licence}</a>`;

// Lists. The address holds what is shown, such as #thigh?way=air&mild=1, so reload, back and shared links keep it.
const ALL = { cat: '', way: '', kids: false, mild: false, q: '' };
const address = ({ cat, way, kids, mild, q }) => {
  const query = new URLSearchParams({ ...(way && { way }), ...(kids && { kids: 1 }), ...(mild && { mild: 1 }), ...(q && { q }) }).toString();
  return `#${cat || 'all'}${query ? `?${query}` : ''}`;
};
const summary = (r, way) => (isSauce(r) ? `${r.active} min` : r.ways[way] ? `${WAYS[way]}, ${r.ways[way].time}` : `${r.temp} °C for ${duration(r.hours)}`);
const row = (r, way = '') => `<a class="row" href="#${r.id}${r.ways?.[way] ? `?way=${way}` : ''}">${photo(r.id, true, lazy)}<b>${r.name}</b><span class="what">${r.intro}</span><span class="nums">${summary(r, way)}${PHOTOS[r.id].of ? ` <small>Photo: ${PHOTOS[r.id].of}</small>` : ''}</span></a>`;
const rows = (list, way) => `<div class="rows">${list.map((r) => row(r, way)).join('')}</div>`;

// Home
$('page-home').innerHTML = `
  <h1 tabindex="-1">What are you cooking?</h1>
  <p class="lead">${RECIPES.length - catById.sauce.list.length} mains and ${catById.sauce.list.length} sauces, with the time and temperature for a sous vide bath.</p>
  <div class="tiles">${CATS.map((c) => `<a class="tile" href="#${c.id}">${photo(c.cover, c.id !== 'sauce', 'fetchpriority="high"')}<b>${c.name}</b><span>${c.list.length} recipes</span></a>`).join('')}</div>
  <div class="starts">
    <div><h2>For everybody at the table</h2><p>${[['Kid friendly', { kids: true }], ['No chilli', { mild: true }], ['All recipes', {}]].map(([name, s]) => `<a class="chip" href="${address({ ...ALL, ...s })}">${name}</a>`).join('')}</p></div>
    <div><h2>No sous vide machine?</h2><p>${Object.entries(WAYS).map(([way, name]) => `<a class="chip" href="${address({ ...ALL, way })}">${name}</a>`).join('')}</p></div>
  </div>`;

// List page: one section or all, narrowed by method, kids, chilli and search
$('page-list').innerHTML = `
  <h1 tabindex="-1"></h1>
  <nav class="tabs" aria-label="Sections"></nav>
  <div class="filters" role="group" aria-label="Filters">
    <label><span class="sr">Cook with</span><select id="way"><option value="">Any method</option>${Object.entries(WAYS).map(([k, name]) => `<option value="${k}">${name}</option>`).join('')}</select></label>
    <button type="button" data-toggle="kids">Kid friendly</button><button type="button" data-toggle="mild">No chilli</button>
  </div>
  <p class="count" role="status"></p>
  <div id="results"></div>`;
const part = (css) => $('page-list').querySelector(css);
const fits = { kids: (r) => r.kids, mild: (r) => !r.hot };
// What a search looks through, best match first: exactly this name, a name with these words (also written without spaces), the section, then the ingredients and methods.
const withJoined = (name) => `${name} ${name.replace(/ /g, '')}`;
const texts = RECIPES.map((r) => [r, [
  [r.name, ...(r.aka ?? '').split(', ')].map(withJoined).join(' '),
  `${r.name} ${r.cat.name}`,
  [r.name, r.aka, r.cat.name, r.intro, ...Object.values(r.ingredients).flat().map((line) => line.replace(/\[\[(.+?)\]\]/, (_, id) => byId[id].name)), ...Object.keys(r.ways ?? {}).map((way) => WAYS[way])].join(' '),
].map((text) => text.toLowerCase())]);
let shown = ALL;
const find = ({ cat, way, q, ...toggles }) => {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const isNamed = (r) => [r.name, ...(r.aka ?? '').split(', ')].some((name) => name.toLowerCase().replace(/ /g, '') === words.join(''));
  return texts
    .filter(([r]) => (!cat || cat === r.cat.id) && (!way || r.ways?.[way] || cat === 'sauce') && Object.keys(fits).every((k) => !toggles[k] || fits[k](r)))
    .map(([r, levels]) => [r, levels.findIndex((text) => words.every((w) => text.includes(w)))])
    .filter(([, level]) => level >= 0).sort((a, b) => a[1] - b[1] || isNamed(b[0]) - isNamed(a[0])).map(([r]) => r);
};
const renderList = (s) => {
  shown = s;
  const hits = find(s);
  const c = catById[s.cat];
  part('h1').textContent = s.q ? `“${s.q}”` : c?.name ?? 'All recipes';
  part('.tabs').innerHTML = [{ id: '', name: 'All' }, ...CATS].map((x) => `<a href="${address({ ...s, cat: x.id })}"${x.id === s.cat ? ' aria-current="page"' : ''}>${x.short ?? x.name}</a>`).join('');
  $('way').value = s.way;
  $('way').parentElement.hidden = s.cat === 'sauce';
  for (const b of $('page-list').querySelectorAll('[data-toggle]')) b.setAttribute('aria-pressed', s[b.dataset.toggle]);
  const narrowed = (s.way && s.cat !== 'sauce') || s.kids || s.mild;
  const clear = (text, to) => ` <a href="${address(to)}">${text}</a>`;
  part('.count').innerHTML = (hits.length ? `${hits.length} ${hits.length === 1 ? 'recipe' : 'recipes'}.` : 'No recipe matches this.')
    + (narrowed ? clear('Clear the filters', { ...ALL, cat: s.cat, q: s.q }) : '')
    + (s.q && s.cat ? clear('Search all sections', { ...s, cat: '' }) : '')
    + (s.q ? clear('Clear the search', { ...s, q: '' }) : '')
    + (s.q && !hits.length ? '<br>Try one word, such as an ingredient: ginger, kecap, lemon.' : '');
  $('results').innerHTML = s.cat || s.q ? rows(hits, s.way)
    : CATS.map((x) => [x, hits.filter((r) => r.cat === x)]).filter(([, list]) => list.length).map(([x, list]) => `<h2>${x.name}</h2>${rows(list, s.way)}`).join('');
};
const narrow = (change) => {
  go(address({ ...shown, ...change }), true);
  const top = part('.filters').previousElementSibling.getBoundingClientRect().bottom + scrollY;
  if (scrollY > top) scrollTo(0, top); // the list starts again at its first recipe
};
$('way').addEventListener('change', () => narrow({ way: $('way').value }));
part('.filters').addEventListener('click', (e) => { const k = e.target.dataset.toggle; if (k) narrow({ [k]: !shown[k] }); });

$('q').addEventListener('input', () => {
  const q = $('q').value.trim();
  const searching = page === 'list' && shown.q;
  go(address(searching ? { ...shown, q } : { ...ALL, q }), Boolean(searching)); // a new search looks in every section
});
$('search').addEventListener('submit', (e) => { e.preventDefault(); $('q').blur(); });

// Times and safety
const MEATS = [['Pork', 'pork', [60]], ['Chicken', 'poultry', [60, 62, 65]], ['Salmon', 'fatty', [60]], ['Dory', 'lean', [60]]];
const COLUMNS = MEATS.flatMap(([, table, temps]) => temps.map((t) => [table, t]));
$('times').innerHTML = `<thead><tr><td></td>${MEATS.map(([name, , temps]) => `<th scope="colgroup" colspan="${temps.length}">${name}</th>`).join('')}</tr><tr><th scope="col">cm</th>${COLUMNS.map(([, t]) => `<th scope="col">${t} °C</th>`).join('')}</tr></thead><tbody>${
  [10, 15, 20, 25, 30, 35, 40, 45, 50].map((mm) => `<tr><th scope="row">${mm / 10}</th>${COLUMNS.map(([k, t]) => `<td>${shortMinutes(minutesNeeded(k, mm, t))}</td>`).join('')}</tr>`).join('')}</tbody>`;
$('textures').innerHTML = CATS.filter((c) => c.textures.length).map((c) => `<section><h3>${c.name}</h3><p>${c.blurb}</p><table><tbody>${c.textures.map(([t, h, what]) => `<tr><th scope="row">${t}</th><td>${h}</td><td>${what}</td></tr>`).join('')}</tbody></table></section>`).join('');

// What somebody changed in a recipe (servings, ticks, method) is kept for three days, long enough for the longest bath.
const PLACE = 'sous-vide:';
const stored = (id) => { try { const s = JSON.parse(localStorage.getItem(PLACE + id)); return Date.now() - s.at < 3 * 864e5 ? s : {}; } catch { return {}; } };
const store = (id, s) => { try { localStorage.setItem(PLACE + id, JSON.stringify({ ...s, at: Date.now() })); } catch { /* private window: nothing is kept */ } };
try { for (const k of Object.keys(localStorage)) if (k.startsWith(PLACE) && !stored(k.slice(PLACE.length)).at) localStorage.removeItem(k); } catch { /* same */ }

// Keeps the screen on while a recipe is open, when asked to.
let awake = false;
let lock;
const keepAwake = async () => {
  try {
    if (!awake || page !== 'recipe') { await lock?.release(); lock = undefined; } else if (!document.hidden && (!lock || lock.released)) lock = await navigator.wakeLock.request('screen');
  } catch { /* low battery: the phone decides */ }
};
document.addEventListener('visibilitychange', keepAwake);

// Recipe page
const facts = (r, way) => (isSauce(r) ? [['Makes', `${r.makes} ml`], ['Working time', `${r.active} min`], ['Keeps in the fridge', r.keeps]]
  : way ? [[WAYS[way], ...r.ways[way].time.split(/ (?=a batch)/)], ['Start to table', r.ways[way].total]]
    : [['Bath', `${r.temp} °C`, `${fahrenheit(r.temp)} °F`], ['In the bath', duration(r.hours), `up to ${duration(r.hold)}`], ['Start to table', r.total], ['Working time', `${r.active} min`]])
  .map(([k, v, more]) => `<div><dt>${k}</dt><dd>${v}${more ? ` <small>${more}</small>` : ''}</dd></div>`).join('');

// How thick a piece the bath time is good for, and what the next centimetre needs.
const thickness = (r) => {
  if (r.unpasteurised) return `That is for fillets about ${r.thick} cm thick.`;
  const needs = (cm) => minutesNeeded(r.cat.table, cm * 10, r.temp);
  let most = r.thick;
  while (most < 7 && needs(most + 0.5) <= r.hours * 60) most += 0.5;
  const next = Math.floor(most) + 1;
  return `That is for pieces about ${r.thick} cm thick${most > r.thick ? `, and enough for up to ${most} cm` : ''}.${next <= 7 ? ` At ${next} cm, cook for at least ${shortMinutes(needs(next))}.` : ''}`;
};
const method = (r, way) => {
  const parts = isSauce(r) ? [['', r.method]] : way ? [['', stepsFor(r, way)]] : [
    ['Before the bath', r.before],
    ['In the bath', [`Heat the water to ${r.temp} °C. Lower the bag in and cook for ${duration(r.hours)}, or up to ${duration(r.hold)}. ${thickness(r)}`, ...r.during ?? []]],
    ['To finish', r.finish],
  ];
  let n = 1;
  return parts.map(([title, list]) => {
    const html = `${title && `<h3>${title}</h3>`}<ol start="${n}" style="--start:${n - 1}">${list.map((s) => `<li>${mark(s)}</li>`).join('')}</ol>`;
    n += list.length;
    return html;
  }).join('');
};
// What a tip says from "In the bath," on is left out for the other methods.
const notes = (r, way) => {
  const fits = (text = '') => (way ? text.replace(/ ?In the bath, .*/, '') : text);
  const kids = [fits(r.kids), r.kids && r.honey && 'Contains honey, so never for babies under 1.', r.kids && r.alcohol && 'Contains a little cooking wine: boil it well, or use stock instead.'];
  return [['Good to know', fits(r.tip)], ['For kids', kids.filter(Boolean).join(' ')]].filter(([, text]) => text).map(([title, text]) => `<h3>${title}</h3><p>${text}</p>`).join('');
};
// The ingredients as [heading, [[number, line], ...]], without what this method does not use and with what it needs.
const shopping = (r, way) => {
  const { skip = [], add = [] } = r.ways?.[way] ?? {};
  let i = 0;
  return [...Object.entries(r.ingredients), ...(add.length ? [[`For the ${WAYS[way].toLowerCase()}`, add]] : [])]
    .map(([title, lines]) => [title, lines.map((line) => [i++, line]).filter(([, line]) => !skip.some((s) => line.includes(s)))])
    .filter(([, lines]) => lines.length);
};

const renderRecipe = (r, asked) => {
  const sauce = isSauce(r);
  const base = sauce ? 1 : r.serves;
  const saved = { n: base, ticks: [], way: '', ...stored(r.id) };
  if (asked !== null) saved.way = asked;
  if (!r.ways?.[saved.way]) saved.way = '';
  const keep = () => store(r.id, saved);
  const p = PHOTOS[r.id];
  const inList = (x, id) => JSON.stringify(x.ingredients).includes(`[[${id}]]`);
  const goesWith = sauce ? RECIPES.filter((x) => x.sauces?.includes(r.id) || inList(x, r.id)) : r.sauces.filter((id) => !inList(r, id)).map((id) => byId[id]);
  const fromList = history.state?.from === 'list';

  $('page-recipe').innerHTML = `
  <a class="back" href="#${r.cat.id}"${fromList ? ' data-back' : ''}>${fromList ? 'Back to the list' : `All ${r.cat.name.toLowerCase()}`}</a>
  <header class="top">
    <div class="title"><h1 tabindex="-1">${r.name}</h1><p class="lead">${r.intro}</p></div>
    <figure>${photo(r.id, false, `style="background-image:url(photos/small/${r.id}.webp)"`)}<figcaption>${p.of ? `<b>This photo shows ${p.of}, not this exact ${sauce ? 'sauce' : 'dish'}.</b> ` : ''}Photo: <a href="${p.site ?? p.url}">${p.author}</a>, ${licence(p)}, edited</figcaption></figure>
    <div class="how">
      ${sauce ? '' : `<div class="ways" role="group" aria-label="Cook it with">${Object.entries({ '': 'Sous vide', ...WAYS }).filter(([k]) => !k || r.ways[k]).map(([k, name]) => `<button type="button" data-way="${k}">${name}</button>`).join('')}</div>`}
      <dl class="facts"></dl>
      ${r.unpasteurised ? '<p class="warn"><b>Not pasteurised.</b> Use fish that was frozen at −20 °C for 7 days. Not for anyone pregnant, elderly, very young or with a weak immune system: for them, cook it at 60 °C for 1½ hours.</p>' : ''}
    </div>
  </header>
  <div class="body">
    <section class="ing" aria-label="Ingredients">
      <h2>Ingredients</h2>
      <div class="amount"><button type="button" data-d="-1" aria-label="Less">−</button><output></output><button type="button" data-d="1" aria-label="More">+</button></div>
      <div class="lines"></div>
    </section>
    <section class="method" aria-label="Method">
      <h2></h2>
      ${'wakeLock' in navigator ? '<label class="awake"><input type="checkbox"> Keep the screen on</label>' : ''}
      <p class="note"></p>
      <div class="steps"></div>
      <div class="notes"></div>
    </section>
  </div>
  ${goesWith.length ? `<section class="with"><h2>${sauce ? 'Use it with' : 'Goes with'}</h2>${rows(goesWith)}</section>` : ''}`;

  const el = (css) => $('page-recipe').querySelector(css);
  const show = () => {
    const { n, way } = saved;
    el('.facts').innerHTML = facts(r, way);
    if (el('.warn')) el('.warn').hidden = Boolean(way);
    el('output').textContent = sauce ? `${fraction(n)} ${n > 1 ? 'batches' : 'batch'}` : `Serves ${n}`;
    el('.lines').innerHTML = shopping(r, way).map(([title, lines]) => `${sauce && title === 'Sauce' ? '' : `<h3>${title}</h3>`}<ul>${lines
      .map(([i, line]) => `<li><label><input type="checkbox" value="${i}"${saved.ticks.includes(i) ? ' checked' : ''}><span>${scale(line, n / base)}</span></label></li>`).join('')}</ul>`).join('');
    el('.method h2').textContent = sauce ? 'Method' : `Method: ${(WAYS[way] ?? 'Sous vide').toLowerCase()}`;
    el('.note').hidden = n === base;
    el('.note').textContent = `Amounts inside the steps are for ${sauce ? 'one batch' : base}.${sauce || way ? '' : ' The bath time stays the same, because it depends on thickness.'}`;
    el('.steps').innerHTML = method(r, way);
    el('.notes').innerHTML = notes(r, way);
    el('.ing').style.setProperty('--tall', `${el('.ing').offsetHeight}px`);
    for (const b of el('.ways')?.children ?? []) b.setAttribute('aria-pressed', b.dataset.way === way);
  };
  const change = (to) => { Object.assign(saved, to); keep(); show(); };
  el('.lines').addEventListener('change', () => { saved.ticks = [...$('page-recipe').querySelectorAll('.lines :checked')].map((t) => +t.value); keep(); });
  el('.amount').addEventListener('click', (e) => {
    const d = e.target.dataset.d * (sauce ? 0.5 : 1);
    if (d) change({ n: Math.min(40, Math.max(sauce ? 0.5 : 1, saved.n + d)) });
  });
  el('.ways')?.addEventListener('click', (e) => {
    const { way } = e.target.dataset;
    if (way === undefined) return;
    history.replaceState(history.state, '', `#${r.id}${way ? `?way=${way}` : ''}`);
    change({ way });
  });
  const screen = el('.awake input');
  if (screen) { screen.checked = awake; screen.addEventListener('change', () => { awake = screen.checked; keepAwake(); }); }
  show();
};

// Photo credits
const renderCredits = () => {
  $('page-credits').innerHTML = `<h1 tabindex="-1">Photo credits</h1>
  <p class="lead">Every photo comes from Wikimedia Commons. For this site each one was cropped, made smaller, and evened out in light and colour. Edited versions of CC BY-SA photos keep the licence of the original.</p>
  ${CATS.map((c) => `<h2>${c.name}</h2><ul>${c.list.map(({ id }) => {
    const p = PHOTOS[id];
    return `<li><img src="photos/small/${id}.webp" alt="" width="96" height="72" ${lazy}><div><a href="#${id}"><b>${byId[id].name}</b></a>${p.of ? `, photo shows ${p.of}` : ''}<br><a href="${p.url}">${p.file}</a> by ${p.site ? `<a href="${p.site}">${p.author}</a>` : p.author}, ${licence(p)}</div></li>`;
  }).join('')}</ul>`).join('')}
  <h2>Typefaces</h2><p>Source Serif 4 and Source Sans 3 by Adobe, under the <a href="fonts/LICENSE.txt">SIL Open Font License</a>.</p>`;
};

// Addresses: nothing is home, #thigh or #all a list, #siu-yuk a recipe, #safety and #credits their own pages.
// Every place in the browser history remembers how far it was scrolled.
let page;
let routed;
const route = (focus) => {
  routed = location.hash;
  const [id, query] = location.hash.slice(1).split('?');
  const asked = new URLSearchParams(query);
  const r = byId[id];
  const from = page;
  page = r ? 'recipe' : id === 'safety' || id === 'credits' ? id : id === 'all' || id === 'recipes' || catById[id] ? 'list' : 'home';
  if (!history.state) history.replaceState({ from, y: 0 }, '');
  const s = page === 'list' ? { cat: catById[id] ? id : '', way: WAYS[asked.get('way')] ? asked.get('way') : '', kids: asked.has('kids'), mild: asked.has('mild'), q: asked.get('q') ?? '' } : ALL;
  for (const p of ['home', 'list', 'recipe', 'safety', 'credits']) $(`page-${p}`).hidden = p !== page; // not the plain name as id: the browser would scroll to it by itself
  if (page === 'recipe') renderRecipe(r, asked.get('way'));
  if (page === 'credits') renderCredits();
  if (page === 'list') renderList(s);
  if ($('q').value.trim() !== s.q) $('q').value = s.q;
  document.body.dataset.page = page;
  const h1 = $(`page-${page}`).querySelector('h1');
  document.title = page === 'home' ? 'Sous vide recipes' : `${h1.textContent} · Sous vide recipes`;
  keepAwake();
  if (!focus) return;
  scrollTo(0, history.state.y);
  if (focus === 'heading') h1.focus({ preventScroll: true });
};
const go = (to, replace) => { // for typing and filters: the focus stays where it is
  if (replace) history.replaceState(history.state, '', to); else history.pushState(null, '', to);
  route();
  if (!replace) scrollTo(0, 0);
};
const rememberScroll = () => { if (history.state) history.replaceState({ ...history.state, y: scrollY }, ''); };
let scrolling;
history.scrollRestoration = 'manual';
addEventListener('scroll', () => { clearTimeout(scrolling); scrolling = setTimeout(rememberScroll, 150); }, { passive: true });
const arrive = () => { if (routed === location.hash) return; clearTimeout(scrolling); route('heading'); };
addEventListener('popstate', arrive);
addEventListener('hashchange', arrive); // for browsers that do not send the first one for a link
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  clearTimeout(scrolling);
  rememberScroll();
  if (a.matches('.skip')) { e.preventDefault(); $(`page-${page}`).querySelector('h1').focus(); }
  if (a.matches('[data-back]')) { e.preventDefault(); history.back(); }
});
route('start');

// Offline copy (sw.js). A new version is fetched in the background during one visit and used from the next.
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker;
  const hadVersion = Boolean(sw.controller);
  sw.addEventListener('controllerchange', () => { if (hadVersion) location.reload(); });
  addEventListener('load', async () => {
    const reg = await sw.register('sw.js', { updateViaCache: 'none' });
    const useNew = () => reg.waiting?.postMessage('use');
    const look = () => reg.update().catch(() => {}); // no internet: next time
    useNew();
    if (hadVersion) look();
    (await sw.ready).active.postMessage('photos');
    // An installed app can stay open for days: coming back after an hour counts as a visit.
    let left = 0;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) left = Date.now();
      else if (Date.now() - left > 3600e3) {
        if (page !== 'recipe') useNew(); // never in the middle of cooking
        look();
      }
    });
  });
}
