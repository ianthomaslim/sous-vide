// Run with: node check.mjs
// Fails if a bath is too short to pasteurise, a link points nowhere, a field is missing, a photo or its credit is
// missing, or something changed without a new version. `node check.mjs --save` writes that version into index.html and sw.js.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { CATS, RECIPES, byId } from './recipes.js';
import { minutesNeeded } from './pasteur.js';
import { WAYS, stepsFor } from './recipes/ways.js';
import { PHOTOS, LICENCES } from './photos.js';

process.chdir(import.meta.dirname);

// Every other way to cook a main must name a safe or tender end point.
const DONE = {
  belly: /tender|7\d °C/, kapsim: /tender|pulls? apart|63 °C|70 °C/, breast: /74 °C/, thigh: /74 °C|80 °C|bone|tender/, salmon: /63 °C/, dory: /63 °C/,
};

const errors = [];
const ids = new Set();
for (const r of RECIPES) {
  const bad = (msg) => errors.push(`${r.id}: ${msg}`);
  if (ids.has(r.id)) bad('id used twice');
  ids.add(r.id);

  const isSauce = r.cat.id === 'sauce';
  const needed = ['name', 'intro', 'ingredients', 'active',
    ...(isSauce ? ['makes', 'keeps', 'method'] : ['temp', 'hours', 'hold', 'thick', 'serves', 'total', 'before', 'finish', 'sauces', 'ways'])];
  for (const key of needed) if (r[key] === undefined) bad(`missing ${key}`);

  for (const id of [...(r.sauces ?? []), ...[...JSON.stringify(r.ingredients).matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1])]) {
    if (byId[id]?.cat.id !== 'sauce') bad(`no sauce called ${id}`);
  }
  if (r.kids && r.unpasteurised) bad('kid friendly, but not pasteurised');
  if (r.kids && r.hot && !/chilli|cayenne|mild|sambal|spicy/i.test(r.kids)) bad('kid friendly and has chilli, but the kids note does not deal with it');
  if (isSauce) continue;

  if (!Object.keys(r.ways ?? {}).length) bad('no other way to cook it');
  const lines = Object.values(r.ingredients).flat();
  const isTime = (text) => /^[\d¼½¾]+ (min|h)$/.test(text ?? '');
  if (!isTime(r.total)) bad(`odd total ${r.total}`);
  for (const [way, { time, total, skip = [] }] of Object.entries(r.ways ?? {})) {
    if (!WAYS[way]) bad(`unknown way ${way}`);
    if (!isTime(time?.replace(/ a batch$/, '')) || !isTime(total)) bad(`${way}: odd time ${time} or total ${total}`);
    const steps = stepsFor(r, way);
    if (steps.includes(undefined)) bad(`${way}: points to a step that does not exist`);
    if (!DONE[r.cat.id].test(steps.join(' '))) bad(`${way}: does not say when it is done`);
    if (/\b(bags?|seal|sealed|bath)\b/i.test(steps.join(' '))) bad(`${way}: speaks of a bag or a bath`);
    for (const s of skip) if (lines.filter((l) => l.includes(s)).length !== 1) bad(`${way}: skips "${s}", which is not exactly one ingredient`);
  }

  const minutes = minutesNeeded(r.cat.table, r.thick * 10, r.temp);
  const safe = r.hours * 60 >= minutes;
  if (!safe && !r.unpasteurised) bad(`${r.hours} h at ${r.temp} °C is too short for ${r.thick} cm, needs ${minutes} min`);
  if (safe && r.unpasteurised) bad('marked unpasteurised, but it is pasteurised');
  if (r.hold < r.hours) bad('hold is shorter than hours');
  if (r.temp < 54.4 && r.hold > 4) bad('over 4 h below 54.4 °C');
}

// Photos
const FREE = /^(CC0|Public domain|CC BY(-SA)? \d\.\d( [a-z]{2})?)$/;
const webpSize = (path) => { // [width, height] of a lossy WebP file
  const b = readFileSync(path);
  return b.toString('latin1', 12, 16) === 'VP8 ' ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : [];
};
const usedBy = {};
for (const { id, cat } of RECIPES) {
  const bad = (msg) => errors.push(`${id}: ${msg}`);
  for (const [path, size, most] of [[`photos/${id}.webp`, '1000,750', 120], [`photos/small/${id}.webp`, '480,360', 45]]) {
    if (!existsSync(path)) { bad(`no photo ${path}`); continue; }
    if (String(webpSize(path)) !== size) bad(`${path} is not ${size.replace(',', ' x ')}`);
    if (statSync(path).size > most * 1024) bad(`${path} is over ${most} KB`);
  }
  const p = PHOTOS[id];
  if (!p) { bad('no photo credit in photos.js'); continue; }
  for (const key of ['alt', 'file', 'author', 'licence', 'url']) if (!p[key]) bad(`photo credit has no ${key}`);
  if (!FREE.test(p.licence) || !LICENCES[p.licence]) bad(`photo licence ${p.licence} is not a free one with a link`);
  if (!p.url?.startsWith('https://commons.wikimedia.org/wiki/File:')) bad('photo does not link to its source');
  if (usedBy[p.url] && cat.id !== 'sauce') bad(`same photo as ${usedBy[p.url]}`);
  usedBy[p.url] = id;
}
for (const c of CATS) if (byId[c.cover]?.cat !== c) errors.push(`${c.id}: the cover ${c.cover} is not one of its recipes`);
for (const id of Object.keys(PHOTOS)) if (!byId[id]) errors.push(`${id}: photo credit without a recipe`);
for (const f of [...readdirSync('photos'), ...readdirSync('photos/small')]) if (f.endsWith('.webp') && !byId[f.slice(0, -5)]) errors.push(`${f}: photo without a recipe`);

// Versions. The version is made from the checksum of every file. index.html asks for each file by version, so a browser never
// mixes old and new ones, and sw.js lists the checksums for the offline copy.
const hash = (data) => createHash('sha256').update(data);
const sum = (data) => `sha256-${hash(data).digest('base64')}`;
const version = (data) => hash(data).digest('hex').slice(0, 10);
const list = (dir, type) => readdirSync(dir).filter((f) => f.endsWith(type)).sort().map((f) => (dir === '.' ? f : `${dir}/${f}`));
const html = readFileSync('index.html', 'utf8');
const plain = html.replace(/\?v=\w+/g, '').replace(/(<script type="importmap">).*?(?=<\/script>)/, '$1{}');
const modules = [...list('.', '.js').filter((f) => f !== 'sw.js' && f !== 'app.js'), ...list('recipes', '.js')];
const sums = { './': sum(plain), ...Object.fromEntries(['style.css', 'app.js', 'manifest.webmanifest', ...modules, ...list('fonts', '.woff2'), ...list('icons', '.png')].map((f) => [f, sum(readFileSync(f))])) };
const sw = readFileSync('sw.js', 'utf8');
const logic = sw.slice(sw.indexOf('// Other sites'));
const VERSION = version(JSON.stringify(sums) + logic);
const page = plain.replace(/"(style\.css|app\.js)"/g, `"$1?v=${VERSION}"`)
  .replace('"importmap">{}', `"importmap">${JSON.stringify({ imports: Object.fromEntries(modules.map((f) => [`./${f}`, `./${f}?v=${VERSION}`])) })}`);
const wanted = {
  VERSION,
  FILES: { ...sums, './': sum(page) },
  PHOTOS_VERSION: version(Buffer.concat([...list('photos', '.webp'), ...list('photos/small', '.webp')].map((f) => readFileSync(f)))),
  PHOTOS: list('photos/small', '.webp'),
};
if (process.argv.includes('--save')) {
  const values = Object.entries(wanted).map(([k, v]) => `const ${k} = ${JSON.stringify(v, null, 2).replace(/"/g, "'").replace(/'(,?)\n(?=[}\]])/g, "',\n")};\n`).join('');
  writeFileSync('sw.js', sw.slice(0, sw.indexOf('const VERSION')) + values + '\n' + logic);
  writeFileSync('index.html', page);
} else {
  const now = new Function(`${sw.slice(0, sw.indexOf('// Other sites'))}; return { VERSION, FILES, PHOTOS_VERSION, PHOTOS };`)();
  for (const [f, s] of Object.entries(wanted.FILES)) if (now.FILES[f] !== s) errors.push(`${f} is new or changed`);
  if (JSON.stringify(now) !== JSON.stringify(wanted) || html !== page) errors.push('The version was not raised, so visitors would keep the old site. Run: node check.mjs --save');
}
// Everything the page asks for must be in that list, or it would be missing without internet.
const asked = [
  ...[...plain.matchAll(/<(?:link|script)[^>]* (?:href|src)="([^"#:]+)"/g)].map((m) => m[1]),
  ...[...readFileSync('style.css', 'utf8').matchAll(/url\((.+?)\)/g)].map((m) => m[1]),
  ...JSON.parse(readFileSync('manifest.webmanifest', 'utf8')).icons.map((i) => i.src),
];
for (const f of asked) if (!sums[f]) errors.push(`${f} is used, but it is not in the offline list`);

console.log(errors.length ? errors.join('\n') : `${RECIPES.length} recipes OK`);
process.exit(errors.length ? 1 : 0);
