// Every picture on the site is drawn here. Light comes from the top left.
const dark = (c, pct = 22) => `color-mix(in srgb, ${c}, #2a0d05 ${pct}%)`;
const lite = (c, pct = 35) => `color-mix(in srgb, ${c}, #fff ${pct}%)`;
const fill = (c) => `style="fill:${c}"`;

// Repeatable scatter, so a recipe always looks the same.
const scatter = (n, seed = 7) => Array.from({ length: n }, (_, i) => {
  const r = (k) => { const s = Math.sin((i + 1) * k * 12.9898 + seed * 78.233) * 43758.5453; return s - Math.floor(s); };
  return [0.08 + 0.84 * ((i + r(1)) / n), 0.14 + 0.72 * r(2), r(3)];
});

const bits = {
  sesame: [22, (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.5" transform="rotate(${r * 180} ${x} ${y})" fill="#fff3d0"/>`],
  scallion: [11, (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${4 + r * 2}" ry="${2.4 + r}" fill="#dff0a8" stroke="#3f8f2e" stroke-width="2"/>`],
  chilli: [8, (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${4.5 + r * 2}" ry="${2.8 + r}" fill="#ffd9a0" stroke="#d3200f" stroke-width="2.4"/>`],
  herb: [8, (x, y, r) => `<path d="M0 0C3-6 11-6 15 0C11 5 3 5 0 0Z" transform="translate(${x - 6} ${y}) rotate(${r * 120 - 60})" fill="${r > 0.5 ? '#3c8c34' : '#5fae3d'}"/>`],
  lime: [3, (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r * 50 - 25})"><path d="M-10 0A10 8 0 0 1 10 0Z" fill="#f2f7b6" stroke="#5c9c2c" stroke-width="2.4"/><path d="M0 0V-7M0 0L-6-4M0 0L6-4" stroke="#a9cc4e" stroke-width="1.2"/></g>`],
  crackle: [26, (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${3 + r * 4}" ry="${2 + r * 2}" fill="#ffd58a" opacity=".85"/><ellipse cx="${x - 1}" cy="${y - 1}" rx="${1 + r}" ry=".9" fill="#fff6dd"/>`],
};
const garnish = (kind, place, share = 1, seed) => {
  if (!bits[kind]) return '';
  const [n, draw] = bits[kind];
  return scatter(Math.max(2, Math.round(n * share)), seed).map(([u, v, r]) => { const [x, y] = place(u, v); return draw(+x.toFixed(1), +y.toFixed(1), r); }).join('');
};

const wave = (y, w, a) => `M0 ${y}Q${w * 0.17} ${y - a} ${w * 0.34} ${y}T${w * 0.68} ${y}T${w * 1.02} ${y}`;
const insides = {
  // Skin, then alternating fat and meat.
  belly: (w, h, g) => [[0, dark(g, 30)], [0.1, '#fff1e0'], [0.27, '#e88f84'], [0.5, '#fff1e0'], [0.6, '#d9736a'], [0.84, '#ffe9d6'], [0.91, '#c9615a']]
    .map(([t, c], i) => `<path d="${wave(h * t, w, i ? 3 + (i % 3) : 0)}V${h}H0Z" ${fill(c)}/>`).join(''),
  kapsim: (w, h) => `<rect width="${w}" height="${h}" fill="#cf6a5e"/>` + [0.2, 0.45, 0.7, 0.92]
    .map((t, i) => `<path d="M${-4 + i * 5} ${h * t}q${w * 0.14} ${i % 2 ? 9 : -8} ${w * 0.3} 1t${w * 0.26} ${i % 2 ? -4 : 6}t${w * 0.3} -2" fill="none" stroke="#ffe3d3" stroke-width="${3.4 - (i % 2)}" stroke-linecap="round"/>`).join(''),
  salmon: (w, h) => `<rect width="${w}" height="${h}" fill="#f6855f"/>` + Array.from({ length: Math.ceil(w / 15) + 2 }, (_, i) =>
    `<path d="M${i * 15 - 14} 0q12 ${h * 0.4} 2 ${h}" fill="none" stroke="#ffd2bd" stroke-width="3"/>`).join('') + `<rect y="${h - 6}" width="${w}" height="6" fill="#8d9aa3"/>`,
};

// A slab seen from the front and a little above. (x, y) is its front top-left corner.
const block = (x, y, w, h, d, kind, g, top, share, seed) => `<g transform="translate(${x} ${y})">
  <svg width="${w}" height="${h}">${insides[kind](w, h, g)}</svg>
  <g transform="translate(${w} 0) skewY(-45)"><svg width="${d}" height="${h}">${insides[kind](w, h, g)}<rect width="${d}" height="${h}" fill="#3a0f08" opacity=".28"/></svg></g>
  <path d="M0 0L${d} ${-d}H${w + d}L${w} 0Z" ${fill(g)}/>
  <path d="M${d * 0.35} ${-d * 0.35}L${d} ${-d}H${w * 0.62 + d}L${w * 0.5 + d * 0.5} ${-d * 0.5}Z" ${fill(lite(g))} opacity=".45"/>
  ${top === 'crackle' ? `<path d="M0 -1H${w}V9H0Z" ${fill(dark(g, 14))}/>` : `<path d="M0 -1H${w}V4${Array.from({ length: Math.max(2, Math.round(w / 22)) }, (_, i, n = Math.max(2, Math.round(w / 22))) => { const s = w / n, l = 5 + ((i * 7 + seed) % 4) * 4; return `q0 ${l} ${-s * 0.3} ${l}t${-s * 0.3} ${-l}h${-s * 0.4}`; }).join('')}Z" ${fill(g)}/>`}
  ${garnish(top, (u, v) => [u * w + v * d, -v * d], share, seed)}</g>`;

const shadow = (cx = 122, cy = 138, rx = 96, ry = 10) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#2a0d05" opacity=".2"/>`;
const cuts = {
  slab: (k, g, t, s) => shadow() + block(24, 72, 160, 64, 34, k, g, t, 1, s),
  cubes: (k, g, t, s) => shadow() + block(96, 46, 54, 42, 22, k, g, t, 0.4, s + 2) + block(34, 88, 58, 48, 22, k, g, t, 0.4, s) + block(126, 90, 58, 48, 22, k, g, t, 0.4, s + 5),
  slices: (k, g, t, s) => shadow() + [0, 1, 2, 3].map((i) => block(150 - i * 40, 58 + i * 8, 48, 60, 16, k, g, t, 0.35, s + i)).join(''),
};

const bowl = (g, r, s, inside) => `${shadow(120, 140, 62, 9)}
    <path d="M36 66C40 112 76 142 120 142C164 142 200 112 204 66Z" fill="#fff"/><path d="M150 138C182 128 202 102 204 66H176C174 100 166 122 150 138Z" fill="#d5dde0"/>
    <path d="M42 90Q120 124 198 90L195 99Q120 133 45 99Z" fill="#2f6fb3"/>
    <ellipse cx="120" cy="66" rx="84" ry="27" fill="#fff"/><ellipse cx="120" cy="68" rx="74" ry="21" ${fill(dark(g, 30))}/><ellipse cx="120" cy="70" rx="70" ry="18" ${fill(g)}/>
    <path d="M64 66Q84 54 122 55Q92 60 78 72Z" ${fill(lite(g, 55))} opacity=".75"/>
    ${inside}
    ${garnish(r.top, (u, v) => [72 + u * 84, 60 + v * 20], 0.7, s)}`;

// Any recipe can ask for one of these with `art`.
const MEAT = { belly: '#b9685a', kapsim: '#b06250', breast: '#fff0dc', thigh: '#e9c79c', salmon: '#f6855f', dory: '#fffaf0' };
const shared = {
  bowl: (g, r, s) => bowl(g, r, s, [[86, 64, -14], [112, 58, 6], [140, 63, 18]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})">
    <rect x="${x - 17}" y="${y - 9}" width="38" height="18" rx="8" ${fill(dark(MEAT[r.cat.id], 28))}/><rect x="${x - 19}" y="${y - 12}" width="38" height="17" rx="8" ${fill(MEAT[r.cat.id])}/></g>`).join('')),
  bites: (g, r, s) => shadow() + [[88, 52, 0.95], [150, 56, 1], [52, 98, 1.05], [118, 100, 1.15], [184, 98, 1]].map(([x, y, k], i) => `<g transform="translate(${x} ${y}) rotate(${(i * 37) % 24 - 12}) scale(${k})">
    <path d="M-32 4C-34-16-16-26 4-24C24-24 36-12 33 6C32 24 14 30-6 28C-24 28-32 20-32 4Z" ${fill(dark(g, 36))}/>
    <path d="M-32 0C-34-20-16-30 4-28C24-28 36-16 33 2C32 18 14 23-6 22C-24 22-32 14-32 0Z" ${fill(g)}/>
    ${scatter(13, s + i).map(([u, v, q]) => `<circle cx="${(-24 + u * 50).toFixed(1)}" cy="${(-20 + v * 36).toFixed(1)}" r="${(1.6 + q * 1.8).toFixed(1)}" ${fill(q > 0.5 ? lite(g, 55) : dark(g, 24))}/>`).join('')}</g>`).join('')
    + garnish(r.top, (u, v) => [40 + u * 150, 40 + v * 70], 0.8, s),
};

const shapes = {
  belly: (g, r, s) => cuts[r.art ?? 'slab']('belly', g, r.top, s),
  kapsim: (g, r, s) => cuts[r.art ?? 'slab']('kapsim', g, r.top, s),
  salmon: (g, r, s) => cuts.slab('salmon', g, r.top, s),
  breast: (g, r, s) => `${shadow(122, 128, 100, 12)}
    <path d="M26 88C24 50 72 30 124 40C138 43 146 62 146 84C146 108 138 128 118 130C70 134 28 122 26 88Z" ${fill(dark(g, 34))}/>
    <path d="M26 82C24 46 72 26 124 36C138 39 146 56 146 78C146 102 138 118 118 120C70 124 28 114 26 82Z" ${fill(g)}/>
    <path d="M40 70C48 48 84 36 116 44C90 46 60 54 48 78Z" ${fill(lite(g, 50))} opacity=".7"/>
    ${[150, 176, 202].map((x, i) => `<g transform="rotate(${8 + i * 5} ${x} 90)"><ellipse cx="${x + 5}" cy="${88 + i * 3}" rx="16" ry="${40 - i * 4}" ${fill(dark(g, 30))}/><ellipse cx="${x}" cy="${86 + i * 3}" rx="16" ry="${40 - i * 4}" ${fill(g)}/><ellipse cx="${x + 2}" cy="${87 + i * 3}" rx="12" ry="${35 - i * 4}" fill="#fff0dc"/><path d="M${x - 3} ${70 + i * 3}q6 14 1 30" fill="none" stroke="#ecd3b4" stroke-width="2"/></g>`).join('')}
    ${garnish(r.top, (u, v) => [44 + u * 84, 52 + v * 50], 0.8, s)}`,
  thigh: (g, r, s) => `${shadow(128, 132, 88, 11)}
    <g transform="rotate(-32 52 112)"><rect x="14" y="104" width="62" height="15" rx="7" fill="#fff4e2"/><circle cx="16" cy="105" r="9" fill="#fff4e2"/><circle cx="16" cy="118" r="9" fill="#ead8bf"/></g>
    <path d="M56 98C50 58 98 28 146 36C194 44 220 80 206 108C194 134 146 138 112 132C82 128 60 122 56 98Z" ${fill(dark(g, 34))}/>
    <path d="M56 92C50 54 98 24 146 32C194 40 218 74 204 100C192 124 146 126 112 121C82 117 60 114 56 92Z" ${fill(g)}/>
    <path d="M74 78C82 50 120 36 152 44C122 48 96 60 84 90Z" ${fill(lite(g, 50))} opacity=".7"/>
    <path d="M150 112C176 108 192 96 196 78" fill="none" ${`style="stroke:${dark(g, 22)}"`} stroke-width="5" stroke-linecap="round"/>
    ${garnish(r.top, (u, v) => [82 + u * 104, 52 + v * 54], 1, s)}`,
  dory: (g, r, s) => `${shadow(122, 120, 104, 12)}
    <path d="M16 96C44 58 116 44 176 56C202 61 218 72 228 84C212 100 192 110 160 118C108 130 42 126 16 96Z" fill="#cdbfa6"/>
    <path d="M16 88C44 52 116 38 176 50C202 55 218 66 228 78C212 94 192 102 160 110C108 122 42 118 16 88Z" fill="#fffaf0"/>
    <path d="M30 88Q120 70 218 78" fill="none" stroke="#e0d2b9" stroke-width="2.5"/>
    ${[52, 78, 104, 130, 156, 182].map((x) => `<path d="M${x} 82q12-12 10-24M${x} 84q14 12 10 26" fill="none" stroke="#e9dcc6" stroke-width="2"/>`).join('')}
    <path d="M58 82C62 60 104 52 138 58C170 58 190 70 178 84C170 100 128 100 104 104C78 108 56 100 58 82Z" ${fill(g)}/>
    <path d="M72 78C82 64 108 60 130 62C108 66 90 72 82 86Z" ${fill(lite(g, 55))} opacity=".75"/>
    ${garnish(r.top, (u, v) => [70 + u * 100, 64 + v * 32], 0.9, s)}`,
  sauce: (g, r, s) => bowl(g, r, s, `<path d="M150 70L212 20" stroke="#8f9ba1" stroke-width="7" stroke-linecap="round"/><path d="M149 68L210 19" stroke="#e8eef0" stroke-width="3" stroke-linecap="round"/>`),
};

const seedOf = (id) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 97, 7);
export const art = (r) => `<svg viewBox="0 0 240 160" aria-hidden="true">${(shared[r.art] ?? shapes[r.cat.id])(r.glaze, r, seedOf(r.id))}</svg>`;

// The big picture: a slab of belly in a vacuum bag, in the bath.
export const bath = () => `<svg viewBox="0 0 620 520" role="img" aria-label="A bag of pork belly in a water bath at 70 degrees">
  <path d="M0 0H150L60 520H-80Z M250 0H330L270 520H150Z" fill="#fff" opacity=".07"/>
  <g><path d="M470 -40H580V300Q580 330 550 330H500Q470 330 470 300Z" fill="#23343b"/><path d="M470 -40H496V318Q470 322 470 300Z" fill="#4d646d"/>
    <rect x="488" y="26" width="74" height="42" rx="8" fill="#08161b"/><text x="525" y="55" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="700" font-size="24" fill="#ff5a3c">70.0°</text>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="494" y="${196 + i * 20}" width="62" height="8" rx="4" fill="#08161b"/>`).join('')}</g>
  <g transform="rotate(-5 250 300)">
    <path d="M44 92Q250 78 456 92Q470 290 452 474Q250 492 48 474Q30 290 44 92Z" fill="#d9f6f7" opacity=".28"/>
    <g transform="translate(10 74) scale(1.86)">${block(36, 88, 164, 72, 34, 'belly', '#c9772f', 'none', 1, 3)}</g>
    <g fill="none" stroke="#fff" stroke-linecap="round"><path d="M44 92Q250 78 456 92Q470 290 452 474Q250 492 48 474Q30 290 44 92Z" stroke-width="5" opacity=".75"/>
      <path d="M46 112Q250 98 455 112M46 124Q250 110 456 124" stroke-width="3" opacity=".6"/><path d="M76 150Q66 290 78 440M430 168Q440 240 434 330" stroke-width="7" opacity=".45"/><path d="M62 216L96 236M58 406L92 392M446 420L418 396" stroke-width="4" opacity=".5"/></g>
    <path d="M110 74H170V116H110Z" fill="#e4381f"/><path d="M110 74H122V116H110Z" fill="#ff7a5c"/></g>
  <g fill="none" stroke="#fff" stroke-width="3" opacity=".7">${[[500, 380, 9], [536, 420, 14], [566, 360, 7], [520, 470, 8], [590, 450, 10], [22, 380, 8], [18, 200, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g></svg>`;
