// Run with: node check.mjs
// Fails if a bath is too short to pasteurise, a link points nowhere, or a field is missing.
import { RECIPES, byId } from './recipes.js';
import { minutesNeeded } from './pasteur.js';
import { WAYS } from './recipes/ways.js';

// Every other way to cook a main must name a safe or tender end point.
const DONE = {
  belly: /tender|7\d °C/, kapsim: /tender|pulls apart|63 °C|70 °C/, breast: /74 °C/, thigh: /74 °C|80 °C|bone|tender/, salmon: /63 °C/, dory: /63 °C/,
};

const errors = [];
const ids = new Set();
for (const r of RECIPES) {
  const bad = (msg) => errors.push(`${r.id}: ${msg}`);
  if (ids.has(r.id)) bad('id used twice');
  ids.add(r.id);

  const isSauce = r.cat.id === 'sauce';
  const needed = ['name', 'intro', 'glaze', 'ingredients', 'active',
    ...(isSauce ? ['makes', 'keeps', 'method'] : ['temp', 'hours', 'hold', 'thick', 'serves', 'before', 'finish', 'tip', 'sauces', 'ways'])];
  for (const key of needed) if (r[key] === undefined) bad(`missing ${key}`);

  for (const id of [...(r.sauces ?? []), ...[...JSON.stringify(r.ingredients).matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1])]) {
    if (byId[id]?.cat.id !== 'sauce') bad(`no sauce called ${id}`);
  }
  if (r.kids && r.unpasteurised) bad('kid friendly, but not pasteurised');
  if (r.kids && r.hot && !/chilli|cayenne|mild|sambal|spicy/i.test(r.kids)) bad('kid friendly and has chilli, but the kids note does not deal with it');
  if (isSauce) continue;

  if (!Object.keys(r.ways ?? {}).length) bad('no other way to cook it');
  for (const [way, [time, from, text]] of Object.entries(r.ways ?? {})) {
    if (!WAYS[way]) bad(`unknown way ${way}`);
    if (!/^[\d¼½¾]+ (min|h)$/.test(time)) bad(`${way}: odd time ${time}`);
    if (!Number.isInteger(from) || from < 0 || from > r.finish.length) bad(`${way}: no finishing step ${from}`);
    if (!DONE[r.cat.id].test(text)) bad(`${way}: does not say when it is done`);
  }

  const minutes = minutesNeeded(r.cat.table, r.thick * 10, r.temp);
  const safe = r.hours * 60 >= minutes;
  if (!safe && !r.unpasteurised) bad(`${r.hours} h at ${r.temp} °C is too short for ${r.thick} cm, needs ${minutes} min`);
  if (safe && r.unpasteurised) bad('marked unpasteurised, but it is pasteurised');
  if (r.hold < r.hours) bad('hold is shorter than hours');
  if (r.temp < 54.4 && r.hold > 4) bad('over 4 h below 54.4 °C');
}
console.log(errors.length ? errors.join('\n') : `${RECIPES.length} recipes OK`);
process.exit(errors.length ? 1 : 0);
