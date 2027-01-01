import belly from './recipes/belly.js';
import kapsim from './recipes/kapsim.js';
import breast from './recipes/breast.js';
import thigh from './recipes/thigh.js';
import { salmon, dory } from './recipes/fish.js';
import sauce from './recipes/sauce.js';

// `table` names the pasteurisation table in pasteur.js. `textures` are [temp, time, result].
export const CATS = [
  { id: 'belly', name: 'Pork belly', short: 'Belly', field: '#f6b3ab', table: 'pork', list: belly,
    blurb: 'Samcan. Long baths melt the fat without drying the meat. Chill it before you crisp it.',
    textures: [['65 °C', '24 to 36 h', 'Firm slices, like a steak'], ['70 °C', '16 to 24 h', 'Tender, holds a clean slice'], ['77 °C', '9 to 12 h', 'Soft enough for chopsticks']] },
  { id: 'kapsim', name: 'Pork kapsim', short: 'Kapsim', field: '#c23f2b', table: 'pork', list: kapsim,
    blurb: 'Shoulder and collar. Ask for kapsim atas if you can: more marbling, more tender.',
    textures: [['60 °C', '4 to 8 h', 'Pink, juicy steaks and sate'], ['65 °C', '10 to 14 h', 'Char siu slices'], ['74 °C', '18 to 24 h', 'Pulls apart']] },
  { id: 'breast', name: 'Chicken breast', short: 'Breast', field: '#f8cd4f', table: 'poultry', list: breast,
    blurb: 'The cut that gains most. At 62 °C it stays juicy for up to 4 hours, even if dinner is late.',
    textures: [['60 °C', '2¾ to 4 h', 'Very soft, best cold'], ['62 °C', '2 to 4 h', 'Juicy, the all-rounder'], ['65 °C', '2 to 4 h', 'Firmer, closer to roast']] },
  { id: 'thigh', name: 'Chicken thighs', short: 'Thighs', field: '#f0913a', table: 'poultry', list: thigh,
    blurb: 'More fat, more flavour, more forgiving. Go hotter than breast so the fat renders.',
    textures: [['65 °C', '2 to 4 h', 'Juicy with some bite'], ['70 °C', '2 to 4 h', 'Tender all through'], ['74 °C', '2 to 5 h', 'Slips off the bone']] },
  { id: 'salmon', name: 'Salmon', field: '#12808c', table: 'fatty', list: salmon,
    blurb: 'Quick and silky. Use fish that has been frozen, and read the note on each recipe.',
    textures: [['50 °C', '45 min', 'Silky, just flaking'], ['52 °C', '45 min', 'Moist flakes'], ['60 °C', '1½ h', 'Firm, pasteurised']] },
  { id: 'dory', name: 'Dory', field: '#93cfe3', table: 'lean', list: dory,
    blurb: 'Dory fillet here is usually pangasius (patin). It is mild, wet and delicate, so the sauce does the talking.',
    textures: [['60 °C', '1 h', 'Firm flakes'], ['65 °C', '1¼ h', 'Firmer, for parcels and curry']] },
  { id: 'sauce', name: 'Sauces', field: '#b5cf5c', list: sauce,
    blurb: 'Most take 10 minutes, which is less time than the bath needs to warm up.', textures: [] },
];

export const RECIPES = CATS.flatMap((c) => c.list.map((r) => ({ ...r, cat: c })));
export const byId = Object.fromEntries(RECIPES.map((r) => [r.id, r]));

// What is really in a recipe, including any sauce it links to with [[...]].
const everything = (r) => {
  const lines = Object.values(r.ingredients).flat();
  return lines.flatMap((l) => [l, ...[...l.matchAll(/\[\[(.+?)\]\]/g)].flatMap((m) => (byId[m[1]] ? everything(byId[m[1]]) : []))]);
};
for (const r of RECIPES) {
  const text = everything(r).join('\n');
  r.hot = /chilli|cayenne|gochujang|sriracha|sichuan pepper|kimchi|mentaiko|curry (paste|roux)/i.test(text);
  r.honey = /honey/i.test(text);
  r.alcohol = /sake\b|mirin|(wine|cider)(?! vinegar)/i.test(text);
}
