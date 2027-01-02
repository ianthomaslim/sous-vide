import { CATS, RECIPES, byId } from './recipes.js';
import { minutesNeeded } from './pasteur.js';
import { PHOTOS, LICENCES, HERO } from './photos.js';
import { WAYS } from './recipes/ways.js';

const $ = (id) => document.getElementById(id);
const fahrenheit = (c) => Math.round(c * 1.8 + 32);

const FRACTIONS = [[0, ''], [0.125, '⅛'], [0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾'], [1, '']];
const fraction = (n) => {
  const whole = Math.floor(n);
  const [value, glyph] = FRACTIONS.reduce((best, f) => (Math.abs(f[0] - (n - whole)) < Math.abs(best[0] - (n - whole)) ? f : best));
  return `${whole + (value === 1 ? 1 : 0) || (glyph ? '' : '0')}${glyph}`;
};
const duration = (h) => (h < 1 ? `${h * 60} min` : `${fraction(h)} h`);
const shortMinutes = (m) => (m < 60 ? `${m} min` : duration(m / 60));

// "1.5 tbsp soy, ..." scaled by k. Lines that do not start with a number stay as they are.
const scale = (line, k) => line
  .replace(/^(\d+(?:\.\d+)?)( (?:g|ml|kg|litres)\b)?/, (_, n, unit = '') => {
    if (/kg|litres/.test(unit)) return +(n * k).toFixed(2) + unit;
    return (unit ? Math.max(1, Math.round(n * k)) : fraction(Math.max(0.125, n * k))) + unit;
  })
  .replace(/\[\[(.+?)\]\]/g, (_, id) => `<a href="#${id}">${byId[id].name.toLowerCase()}</a>`);

let way = ''; // the cooking method picked in the filter; '' is any, so cards show the bath
const nums = (r) => {
  if (!r.temp) return `${r.active} min<i></i>${r.makes} ml`;
  return r.ways[way] ? `${WAYS[way]}<i></i>${r.ways[way][0]}` : `${r.temp} °C<i></i>${duration(r.hours)}`;
};
const photo = (r, small, attrs = '') => `<img src="photos/${small ? 'small/' : ''}${r.id}.webp" alt="${PHOTOS[r.id].alt}" ${small ? 'width="480" height="360"' : 'width="1000" height="750"'} ${attrs}>`;
const card = (r) => `<a class="card" href="#${r.id}" data-id="${r.id}">
  <span class="pic">${photo(r, true, 'loading="lazy" decoding="async"')}${PHOTOS[r.id].of ? `<small>Shown: ${PHOTOS[r.id].of}</small>` : ''}</span>
  <b>${r.name}</b><span class="what">${r.intro}</span>
  <span class="foot"><span class="nums">${nums(r)}</span>${r.kids ? '<em>Kids</em>' : ''}</span></a>`;
const licence = (p) => `<a href="${LICENCES[p.licence]}">${p.licence}</a>`;
const author = (p) => (p.site ? `<a href="${p.site}">${p.author}</a>` : p.author);
const credit = (p) => `Photo: ${p.site ? author(p) : `<a href="${p.url}">${p.author}</a>`}, ${licence(p)}${p.cropped ? ', cropped' : ''}`;

// Home page
$('hero').innerHTML = `<a href="#${HERO}">${photo(byId[HERO], false, 'fetchpriority="high"')}</a><figcaption><a href="#${HERO}">${byId[HERO].name}</a>. ${credit(PHOTOS[HERO])}</figcaption>`;
const sauces = CATS.find((c) => c.id === 'sauce').list.length;
$('count').textContent = `${RECIPES.length - sauces} mains and ${sauces} sauces, ${RECIPES.filter((r) => r.kids).length} of them kid friendly`;
$('cats').innerHTML = CATS.map((c) => `<section id="${c.id}">
  <header class="cat">
    <div><h2>${c.name}</h2><p>${c.blurb}</p></div>
    ${c.textures.length ? `<ul aria-label="Pick a texture">${c.textures.map(([t, h, what]) => `<li><b>${t}</b> ${h}<span>${what}</span></li>`).join('')}</ul>` : ''}
  </header>
  <div class="grid">${c.list.map((r) => card(byId[r.id])).join('')}</div></section>`).join('');

const TOGGLES = { kids: ['Kid friendly', (r) => r.kids], mild: ['No chilli', (r) => !r.hot] };
const on = new Set();
$('filters').innerHTML = Object.entries(TOGGLES).map(([k, [name]]) => `<button type="button" class="toggle" data-toggle="${k}">${name}</button>`).join('')
  + [{ id: '', name: 'All' }, ...CATS].map((c) => `<button type="button" data-cat="${c.id}">${c.short ?? c.name}</button>`).join('');
const searchText = Object.fromEntries(RECIPES.map((r) => [r.id, JSON.stringify({ ...r, cat: r.cat.name }).toLowerCase()]));
$('way').insertAdjacentHTML('beforeend', Object.entries(WAYS).map(([k, name]) => `<option value="${k}">${name}</option>`).join(''));
let cat = '';
const filter = () => {
  const words = $('q').value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const section of $('cats').children) {
    let here = 0;
    for (const el of section.querySelectorAll('.card')) {
      const r = byId[el.dataset.id];
      const hit = (!cat || cat === section.id) && (!way || r.ways?.[way] || cat === 'sauce') && [...on].every((k) => TOGGLES[k][1](r)) && words.every((w) => searchText[r.id].includes(w));
      el.hidden = !hit;
      el.querySelector('.nums').innerHTML = nums(r);
      here += hit;
    }
    section.hidden = !here;
    shown += here;
  }
  $('none').hidden = shown > 0;
  $('cats').classList.toggle('no-bath', Boolean(way));
  for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.toggle ? on.has(b.dataset.toggle) : b.dataset.cat === cat);
};
filter();
const toTop = () => { if ($('recipes').getBoundingClientRect().top <= 0) $('cats').scrollIntoView(); };
$('q').addEventListener('input', filter);
$('way').addEventListener('change', () => { way = $('way').value; filter(); toTop(); });
$('filters').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const k = b.dataset.toggle;
  if (!k) cat = b.dataset.cat;
  else if (!on.delete(k)) on.add(k);
  filter();
  toTop();
});

const COLUMNS = [['Pork', 'pork', 60], ['Chicken', 'poultry', 60], ['Chicken', 'poultry', 62], ['Chicken', 'poultry', 65], ['Salmon', 'fatty', 60], ['Dory', 'lean', 60]];
$('table').innerHTML = `<thead><tr><th scope="col">Thick</th>${COLUMNS.map(([n, , t]) => `<th scope="col">${n}<br>${t} °C</th>`).join('')}</tr></thead><tbody>${
  [10, 15, 20, 25, 30, 35, 40, 45, 50].map((mm) => `<tr><th scope="row">${mm / 10} cm</th>${COLUMNS.map(([, k, t]) => `<td>${shortMinutes(minutesNeeded(k, mm, t))}</td>`).join('')}</tr>`).join('')}</tbody>`;

// Recipe page
const steps = (title, list, start = 1) => `<h3>${title}</h3><ol start="${start}">${list.map((s) => `<li>${s}</li>`).join('')}</ol>`;
const facts = (r, chosen) => {
  const rows = r.cat.id === 'sauce' ? [['Makes', `${r.makes} ml`], ['Hands-on', `${r.active} min`], ['Keeps in the fridge', r.keeps]]
    : chosen ? [['Method', WAYS[chosen]], ['Cooking time', r.ways[chosen][0]], ['Hands-on', `${r.active} min`]]
      : [['Bath', `${r.temp} °C <small>${fahrenheit(r.temp)} °F</small>`], ['Time', `${duration(r.hours)} <small>up to ${duration(r.hold)}</small>`], ['Thickness', `${r.thick} cm`], ['Hands-on', `${r.active} min`]];
  return rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
};

const bathMethod = (r) => `
  ${steps('Before the bath', r.before)}
  <div class="water"><b>${r.temp} °C</b><b>${duration(r.hours)}</b><p>Lower the bag in when the water is at temperature. It can stay in for up to ${duration(r.hold)}. For pieces thicker than ${r.thick} cm, check the <a href="#safety">times table</a>.</p></div>
  ${r.unpasteurised ? '<p class="warn"><b>Not pasteurised.</b> Use fish that was frozen at −20 °C for 7 days. Not for anyone pregnant, elderly, very young or with a weak immune system.</p>' : ''}
  ${steps('To finish', r.finish, r.before.length + 1)}
  <p class="tip"><b>Good to know.</b> ${r.tip}</p>`;

// The same steps for cooking without a bath: no bagging, no sealing.
const withoutBag = (list) => list
  .map((s) => s.replace(/, bag\b[^.]*\bseal( gently)?\./g, '.').replace(/\.$/, '').split('. ').filter((x) => !/\b(bags?|seal|bath)\b/i.test(x)).join('. '))
  .filter(Boolean).map((s) => `${s}.`);

const otherMethod = (r, chosen) => {
  const [time, from, text] = r.ways[chosen];
  const before = withoutBag(r.before);
  const finish = r.finish.slice(from - 1).map((s) => s.replace(/bag juices/g, 'cooking juices'));
  return `
  ${before.length ? steps('First', before) : ''}
  <div class="water heat"><b>${WAYS[chosen]}</b><b>${time}</b><p>${text}</p></div>
  ${from ? `${steps('To finish', finish, before.length + 1)}
  <p class="tip"><b>Good to know.</b> These steps were written for the bath. If you have no cooking juices, use stock. Where a step chills the bag, chill the meat in the fridge. Skip a second sear if the meat is already brown.</p>` : ''}`;
};

const renderRecipe = (r) => {
  const isSauce = r.cat.id === 'sauce';
  const base = isSauce ? 1 : r.serves;
  let n = base;
  const lines = Object.values(r.ingredients).flat();
  let i = 0;
  const goesWith = isSauce ? RECIPES.filter((x) => x.sauces?.includes(r.id) || JSON.stringify(x.ingredients).includes(`[[${r.id}]]`)) : r.sauces.map((id) => byId[id]);

  $('recipe').innerHTML = `
  <header class="top">
    <div><a class="back" href="#${r.cat.id}">All ${r.cat.name.toLowerCase()}</a><h1 tabindex="-1">${r.name}</h1><p>${r.intro}</p></div>
    <figure>${photo(r, false, `style="background-image:url(photos/small/${r.id}.webp)"`)}<figcaption>${PHOTOS[r.id].of ? `<b>Shown: ${PHOTOS[r.id].of}, not this exact ${isSauce ? 'sauce' : 'dish'}.</b> ` : ''}${credit(PHOTOS[r.id])}</figcaption></figure>
  </header>
  <dl class="facts" id="facts"></dl>
  <div class="body">
    <section class="ing" aria-label="Ingredients">
      <h2>Ingredients</h2>
      <div class="step"><button type="button" data-d="-1" aria-label="Less">−</button><output id="n"></output><button type="button" data-d="1" aria-label="More">+</button></div>
      ${Object.entries(r.ingredients).map(([h, list]) => `${h === 'Sauce' && isSauce ? '' : `<h3>${h}</h3>`}<ul>${list.map(() => `<li><input type="checkbox" id="i${i}"><label for="i${i}" data-i="${i++}"></label></li>`).join('')}</ul>`).join('')}
      <p class="small" id="note" hidden>${isSauce ? 'Amounts inside the steps are for one batch.' : `Amounts inside the steps are for ${base}. The bath time stays the same, because it depends on thickness.`}</p>
    </section>
    <section class="method" aria-label="Method">
      ${r.kids ? `<p class="kids"><b>For kids.</b> ${r.kids}${r.honey ? ' Contains honey, so never for babies under 1.' : ''}${r.alcohol ? ' Contains a little cooking wine: boil it well, or use stock instead.' : ''}</p>` : ''}
      <h2>Method</h2>
      ${isSauce ? `<ol>${r.method.map((s) => `<li>${s}</li>`).join('')}</ol>` : `
      <div class="ways" id="ways" role="group" aria-label="Cook it with">${Object.entries({ '': 'Sous vide', ...WAYS }).filter(([k]) => !k || r.ways[k]).map(([k, name]) => `<button type="button" data-way="${k}">${name}</button>`).join('')}</div>
      <div id="method"></div>`}
    </section>
  </div>
  ${goesWith.length ? `<section class="with"><h2>Goes with</h2><div class="grid">${goesWith.map(card).join('')}</div></section>` : ''}`;

  const update = () => {
    $('n').textContent = isSauce ? `${n} ${n === 1 ? 'batch' : 'batches'}` : `Serves ${n}`;
    for (const el of $('recipe').querySelectorAll('[data-i]')) el.innerHTML = scale(lines[el.dataset.i], n / base);
    $('note').hidden = n === base;
  };
  const show = (chosen) => {
    $('facts').innerHTML = facts(r, chosen);
    if (isSauce) return;
    $('method').innerHTML = chosen ? otherMethod(r, chosen) : bathMethod(r);
    for (const b of $('ways').children) b.setAttribute('aria-pressed', b.dataset.way === chosen);
  };
  if (!isSauce) $('ways').onclick = (e) => { if (e.target.dataset.way !== undefined) show(e.target.dataset.way); };
  show(r.ways?.[way] ? way : '');
  $('recipe').querySelector('.step').onclick = (e) => {
    const d = Number(e.target.dataset?.d);
    if (!d) return;
    n = Math.min(40, Math.max(1, n + d));
    update();
  };
  update();
};

const renderCredits = () => {
  $('credits').innerHTML = `
  <a class="back" href="#recipes">All recipes</a><h1 tabindex="-1">Photo credits</h1>
  <p class="lead">Every photo comes from Wikimedia Commons and was made smaller for this site. “Cropped” means part of the picture was cut off. Changed versions of CC BY-SA photos keep the licence of the original.</p>
  ${CATS.map((c) => `<h2>${c.name}</h2><ul>${c.list.map(({ id }) => {
    const p = PHOTOS[id];
    return `<li><img src="photos/small/${id}.webp" alt="" width="96" height="72" loading="lazy"><div><a href="#${id}"><b>${byId[id].name}</b></a>${p.of ? ` (shown: ${p.of})` : ''}<br><a href="${p.url}">${p.file}</a> by ${author(p)}<br>${licence(p)}${p.cropped ? ', cropped' : ''}</div></li>`;
  }).join('')}</ul>`).join('')}
  <h2>Typefaces</h2><p class="lead">Source Serif 4 and Source Sans 3 by Adobe, under the <a href="fonts/LICENSE.txt">SIL Open Font License</a>.</p>`;
};

// Addresses: #siu-yuk opens a recipe, #credits the photo credits, #belly or #safety scrolls the home page.
let homeScroll = 0;
const route = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const r = byId[id];
  const page = r ? 'recipe' : id === 'credits' ? 'credits' : 'home';
  const wasHome = !$('home').hidden;
  if (wasHome && page !== 'home') homeScroll = lastScroll;
  for (const p of ['home', 'recipe', 'credits']) $(p).hidden = p !== page;
  document.title = `${r ? `${r.name} · ` : page === 'credits' ? 'Photo credits · ' : ''}Sous vide recipes`;
  if (page !== 'home') {
    if (r) renderRecipe(r); else renderCredits();
    scrollTo(0, 0);
    if (started) $(page).querySelector('h1').focus({ preventScroll: true });
    return;
  }
  const target = id && $(id);
  if (!goingBack && target && $('cats').contains(target) && target.hidden) { cat = ''; on.clear(); way = $('way').value = $('q').value = ''; filter(); }
  if (!wasHome && goingBack) scrollTo(0, homeScroll);
  else if (target) target.scrollIntoView();
  else scrollTo(0, 0);
};
let lastScroll = 0;
let goingBack = false;
let started = false;
history.scrollRestoration = 'manual';
addEventListener('scroll', () => { if (!$('home').hidden) lastScroll = scrollY; }, { passive: true });
document.addEventListener('click', (e) => { if (e.target.closest('a')) goingBack = false; });
addEventListener('hashchange', () => { route(); goingBack = true; });
route();
goingBack = started = true;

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
        if (!$('home').hidden) useNew();
        look();
      }
    });
  });
}
