import belly from './recipes/belly.js';
import kapsim from './recipes/kapsim.js';
import breast from './recipes/breast.js';
import thigh from './recipes/thigh.js';
import { salmon, dory } from './recipes/fish.js';
import sauce from './recipes/sauce.js';

// `cover` is the recipe whose photo stands for the section on the home page. `table` names the pasteurisation table in pasteur.js. `textures` are [temp, time, result].
export const CATS = [
  { id: 'belly', cover: 'hong-shao-rou', name: 'Pork belly', short: 'Belly', table: 'pork', list: belly,
    blurb: 'Samcan. Long baths melt the fat without drying the meat. Chill it before you crisp it.',
    textures: [['65 °C', '24 to 36 h', 'Firm slices, like a steak'], ['70 °C', '16 to 24 h', 'Tender, holds a clean slice'], ['77 °C', '9 to 12 h', 'Soft enough for chopsticks']] },
  { id: 'kapsim', cover: 'kapsim-katsu', name: 'Pork kapsim', short: 'Kapsim', table: 'pork', list: kapsim,
    blurb: 'Shoulder and collar. Ask for kapsim atas if you can: more marbling, more tender.',
    textures: [['60 °C', '4 to 8 h', 'Pink, juicy steaks and sate'], ['65 °C', '10 to 14 h', 'Char siu slices'], ['74 °C', '18 to 24 h', 'Pulls apart']] },
  { id: 'breast', cover: 'garlic-butter-breast', name: 'Chicken breast', short: 'Breast', table: 'poultry', list: breast,
    blurb: 'The cut that gains most. At 62 °C it stays juicy for up to 4 hours, even if dinner is late.',
    textures: [['60 °C', '2¾ to 4 h', 'Very soft, best cold'], ['62 °C', '2 to 4 h', 'Juicy, the all-rounder'], ['65 °C', '2 to 4 h', 'Firmer, closer to roast']] },
  { id: 'thigh', cover: 'butter-chicken', name: 'Chicken thighs', short: 'Thighs', table: 'poultry', list: thigh,
    blurb: 'More fat, more flavour, more forgiving. Go hotter than breast so the fat renders.',
    textures: [['65 °C', '2 to 4 h', 'Juicy with some bite'], ['70 °C', '2 to 4 h', 'Tender all through'], ['74 °C', '2 to 5 h', 'Slips off the bone']] },
  { id: 'salmon', cover: 'teriyaki-salmon-bowl', name: 'Salmon', table: 'fatty', list: salmon,
    blurb: 'Quick and silky. Use fish that has been frozen, and read the note on each recipe.',
    textures: [['50 °C', '45 min', 'Silky, just flaking. Not pasteurised'], ['52 °C', '45 min', 'Moist flakes. Not pasteurised'], ['60 °C', '1½ h', 'Firm. Pasteurised up to 2.5 cm thick']] },
  { id: 'dory', cover: 'dory-lemon-caper', name: 'Dory', table: 'lean', list: dory,
    blurb: 'Dory fillet here is usually pangasius (patin). It is mild, wet and delicate, so the sauce does the talking.',
    textures: [['60 °C', '1 h', 'Firm flakes'], ['65 °C', '1¼ h', 'Firmer, for parcels and curry']] },
  { id: 'sauce', cover: 'sambal-bawang', name: 'Sauces', list: sauce,
    textures: [] },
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
