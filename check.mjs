// Run with: node check.mjs
// Fails if a bath is too short to pasteurise, a link points nowhere, or a field is missing.
import { RECIPES, byId } from './recipes.js';
import { minutesNeeded } from './pasteur.js';

const errors = [];
const ids = new Set();
for (const r of RECIPES) {
  const bad = (msg) => errors.push(`${r.id}: ${msg}`);
  if (ids.has(r.id)) bad('id used twice');
  ids.add(r.id);

  const isSauce = r.cat.id === 'sauce';
  const needed = ['name', 'intro', 'glaze', 'ingredients', 'active',
    ...(isSauce ? ['makes', 'keeps', 'method'] : ['temp', 'hours', 'hold', 'thick', 'serves', 'before', 'finish', 'tip', 'sauces'])];
  for (const key of needed) if (r[key] === undefined) bad(`missing ${key}`);

  for (const id of [...(r.sauces ?? []), ...[...JSON.stringify(r.ingredients).matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1])]) {
    if (byId[id]?.cat.id !== 'sauce') bad(`no sauce called ${id}`);
  }
  if (r.kids && r.unpasteurised) bad('kid friendly, but not pasteurised');
  if (r.kids && r.hot && !/chilli|cayenne|mild|sambal|spicy/i.test(r.kids)) bad('kid friendly and has chilli, but the kids note does not deal with it');
  if (isSauce) continue;

  const minutes = minutesNeeded(r.cat.table, r.thick * 10, r.temp);
  const safe = r.hours * 60 >= minutes;
  if (!safe && !r.unpasteurised) bad(`${r.hours} h at ${r.temp} °C is too short for ${r.thick} cm, needs ${minutes} min`);
  if (safe && r.unpasteurised) bad('marked unpasteurised, but it is pasteurised');
  if (r.hold < r.hours) bad('hold is shorter than hours');
  if (r.temp < 54.4 && r.hold > 4) bad('over 4 h below 54.4 °C');
}
console.log(errors.length ? errors.join('\n') : `${RECIPES.length} recipes OK`);
process.exit(errors.length ? 1 : 0);
