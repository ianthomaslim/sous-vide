import { CATS, RECIPES, byId } from './recipes.js';
import { minutesNeeded } from './pasteur.js';
import { art, bath } from './art.js';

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

const card = (r) => `<a class="card" href="#${r.id}" data-id="${r.id}">
  <span class="pic" style="background:${r.cat.field}">${art(r)}${r.kids ? '<em>Kids</em>' : ''}</span>
  <b>${r.name}</b><span class="what">${r.intro}</span>
  <span class="nums">${r.temp ? `${r.temp} °C<i></i>${duration(r.hours)}` : `${r.active} min<i></i>${r.makes} ml`}</span></a>`;

// Home page
$('bath').innerHTML = bath();
const sauces = CATS.find((c) => c.id === 'sauce').list.length;
$('count').textContent = `${RECIPES.length - sauces} mains and ${sauces} sauces, ${RECIPES.filter((r) => r.kids).length} of them kid friendly`;
$('cats').innerHTML = CATS.map((c) => `<section id="${c.id}">
  <header class="cat ${['kapsim', 'salmon'].includes(c.id) ? 'deep' : ''}" style="background:${c.field}">
    <div><h2>${c.name}</h2><p>${c.blurb}</p></div>
    ${c.textures.length ? `<ul aria-label="Pick a texture">${c.textures.map(([t, h, what]) => `<li><b>${t}</b> ${h}<span>${what}</span></li>`).join('')}</ul>` : ''}
  </header>
  <div class="grid">${c.list.map((r) => card(byId[r.id])).join('')}</div></section>`).join('');

const TOGGLES = { kids: ['Kid friendly', (r) => r.kids], mild: ['No chilli', (r) => !r.hot] };
const on = new Set();
$('filters').innerHTML = Object.entries(TOGGLES).map(([k, [name]]) => `<button type="button" class="toggle" data-toggle="${k}">${name}</button>`).join('')
  + [{ id: '', name: 'All' }, ...CATS].map((c) => `<button type="button" data-cat="${c.id}">${c.short ?? c.name}</button>`).join('');
const searchText = Object.fromEntries(RECIPES.map((r) => [r.id, JSON.stringify({ ...r, cat: r.cat.name }).toLowerCase()]));
let cat = '';
const filter = () => {
  const words = $('q').value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const section of $('cats').children) {
    let here = 0;
    for (const el of section.querySelectorAll('.card')) {
      const r = byId[el.dataset.id];
      const hit = (!cat || cat === section.id) && [...on].every((k) => TOGGLES[k][1](r)) && words.every((w) => searchText[r.id].includes(w));
      el.hidden = !hit;
      here += hit;
    }
    section.hidden = !here;
    shown += here;
  }
  $('none').hidden = shown > 0;
  for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.toggle ? on.has(b.dataset.toggle) : b.dataset.cat === cat);
};
filter();
$('q').addEventListener('input', filter);
$('filters').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const k = b.dataset.toggle;
  if (!k) cat = b.dataset.cat;
  else if (!on.delete(k)) on.add(k);
  filter();
  if ($('recipes').getBoundingClientRect().top <= 0) $('cats').scrollIntoView();
});

const COLUMNS = [['Pork', 'pork', 60], ['Chicken', 'poultry', 60], ['Chicken', 'poultry', 62], ['Chicken', 'poultry', 65], ['Salmon', 'fatty', 60], ['Dory', 'lean', 60]];
$('table').innerHTML = `<thead><tr><th scope="col">Thick</th>${COLUMNS.map(([n, , t]) => `<th scope="col">${n}<br>${t} °C</th>`).join('')}</tr></thead><tbody>${
  [10, 15, 20, 25, 30, 35, 40, 45, 50].map((mm) => `<tr><th scope="row">${mm / 10} cm</th>${COLUMNS.map(([, k, t]) => `<td>${shortMinutes(minutesNeeded(k, mm, t))}</td>`).join('')}</tr>`).join('')}</tbody>`;

// Recipe page
const steps = (title, list, start = 1) => `<h3>${title}</h3><ol start="${start}">${list.map((s) => `<li>${s}</li>`).join('')}</ol>`;
const renderRecipe = (r) => {
  const isSauce = r.cat.id === 'sauce';
  const base = isSauce ? 1 : r.serves;
  let n = base;
  const lines = Object.values(r.ingredients).flat();
  let i = 0;
  const goesWith = isSauce ? RECIPES.filter((x) => x.sauces?.includes(r.id) || JSON.stringify(x.ingredients).includes(`[[${r.id}]]`)) : r.sauces.map((id) => byId[id]);

  $('recipe').innerHTML = `
  <header class="top ${['kapsim', 'salmon'].includes(r.cat.id) ? 'deep' : ''}" style="background:${r.cat.field}">
    <div><a class="back" href="#${r.cat.id}">All ${r.cat.name.toLowerCase()}</a><h1 tabindex="-1">${r.name}</h1><p>${r.intro}</p></div>${art(r)}
  </header>
  <dl class="facts">${(isSauce
    ? [['Makes', `${r.makes} ml`], ['Hands-on', `${r.active} min`], ['Keeps in the fridge', r.keeps]]
    : [['Bath', `${r.temp} °C <small>${fahrenheit(r.temp)} °F</small>`], ['Time', `${duration(r.hours)} <small>up to ${duration(r.hold)}</small>`], ['Thickness', `${r.thick} cm`], ['Hands-on', `${r.active} min`]])
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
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
      ${steps('Before the bath', r.before)}
      <div class="water"><b>${r.temp} °C</b><b>${duration(r.hours)}</b><p>Lower the bag in when the water is at temperature. It can stay in for up to ${duration(r.hold)}. For pieces thicker than ${r.thick} cm, check the <a href="#safety">times table</a>.</p></div>
      ${r.unpasteurised ? '<p class="warn"><b>Not pasteurised.</b> Use fish that was frozen at −20 °C for 7 days. Not for anyone pregnant, elderly, very young or with a weak immune system.</p>' : ''}
      ${steps('To finish', r.finish, r.before.length + 1)}
      <p class="tip"><b>Good to know.</b> ${r.tip}</p>`}
    </section>
  </div>
  ${goesWith.length ? `<section class="with"><h2>Goes with</h2><div class="grid">${goesWith.map(card).join('')}</div></section>` : ''}`;

  const update = () => {
    $('n').textContent = isSauce ? `${n} ${n === 1 ? 'batch' : 'batches'}` : `Serves ${n}`;
    for (const el of $('recipe').querySelectorAll('[data-i]')) el.innerHTML = scale(lines[el.dataset.i], n / base);
    $('note').hidden = n === base;
  };
  $('recipe').querySelector('.step').onclick = (e) => {
    const d = Number(e.target.dataset?.d);
    if (!d) return;
    n = Math.min(40, Math.max(1, n + d));
    update();
  };
  update();
};

// Addresses: #siu-yuk opens a recipe, #belly or #safety scrolls the home page.
let homeScroll = 0;
const route = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const r = byId[id];
  if (r && !$('home').hidden) homeScroll = lastScroll;
  const wasRecipe = $('home').hidden;
  $('home').hidden = Boolean(r);
  $('recipe').hidden = !r;
  document.title = r ? `${r.name} · Sous vide recipes` : 'Sous vide recipes';
  if (r) {
    renderRecipe(r);
    scrollTo(0, 0);
    if (started) $('recipe').querySelector('h1').focus({ preventScroll: true });
    return;
  }
  const target = id && $(id);
  if (target && $('cats').contains(target) && target.hidden) { cat = ''; on.clear(); $('q').value = ''; filter(); }
  if (wasRecipe && goingBack) scrollTo(0, homeScroll);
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
