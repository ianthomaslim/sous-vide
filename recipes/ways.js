// Other ways to cook a main, without the bath. Each way is [time, from, text]:
// `from` is the finishing step to go on with (1 is the first, 0 means the dish is done).
export const WAYS = {
  oven: 'Oven', air: 'Air fryer', stove: 'Stovetop', pressure: 'Pressure cooker', slow: 'Slow cooker', grill: 'Grill', steam: 'Steamer',
};

// The sets below are shared by recipes that cook the same way. A recipe can add to or replace any of them.

export const braise = (from) => ({
  stove: ['1½ h', from, 'Put the pork with all its sauce or seasoning in a heavy pot with 300 ml water. Cover and simmer gently for 1¼ to 1½ hours, turning now and then, until a fork slides in and the meat is tender.'],
  pressure: ['50 min', from, 'Put the pork with all its sauce or seasoning in the cooker with 150 ml water. Cook at high pressure for 30 minutes, then let it release by itself for 15 minutes. The pork should be tender.'],
  slow: ['8 h', from, 'Put the pork with all its sauce or seasoning in the slow cooker with 100 ml water. Cook on low for 7 to 8 hours, or high for 4 to 5, until tender.'],
  oven: ['2½ h', from, 'Put the pork with all its sauce or seasoning in a lidded pot with 300 ml water. Cook at 150 °C for 2 to 2½ hours until tender.'],
});

export const cracklingSlab = (from) => ({
  oven: ['1¾ h', from, 'Prick the raw skin all over, brush it with the vinegar, sprinkle with the salt and dry it uncovered in the fridge overnight. Wipe it and wrap the sides in foil. Roast at 180 °C for 1¼ hours until the meat is tender, then at 240 °C for 20 to 25 minutes until the skin is blistered.'],
  air: ['1 h', from, 'Prick, salt and dry the raw skin overnight in the fridge, as for the oven. Wrap the sides in foil. Cook at 160 °C for 40 minutes, then at 200 °C for 15 to 20 minutes until the skin is blistered and the meat is tender.'],
});

export const crispCubes = (from) => ({
  air: ['25 min', from, 'Cut the raw belly into 2 cm cubes and season. Cook at 190 °C for 20 to 25 minutes, shaking three times, until crisp outside and tender inside.'],
  oven: ['50 min', from, 'Cut the raw belly into 2 cm cubes and season. Roast on a rack at 200 °C for 45 to 50 minutes, turning once, until crisp outside and tender inside.'],
  stove: ['25 min', from, 'Cut the raw belly into 2 cm cubes and season. Start in a cold dry pan and fry over medium-low heat for 25 minutes, turning, until crisp outside and tender inside. Pour off the fat.'],
});

export const porkSteak = (from) => ({
  stove: ['10 min', from, 'Season or marinate the raw steaks. Fry in a little hot oil over medium-high heat for 4 to 5 minutes a side, until the centre reads 63 °C. Rest for 3 minutes.'],
  grill: ['10 min', from, 'Season or marinate the raw steaks. Grill over medium-high heat for 4 to 5 minutes a side, until the centre reads 63 °C. Rest for 3 minutes.'],
  air: ['13 min', from, 'Season or marinate the raw steaks and brush with oil. Cook at 190 °C for 11 to 13 minutes, turning once, until the centre reads 63 °C. Rest for 3 minutes.'],
});

export const porkSkewers = (from) => ({
  grill: ['10 min', from, 'Marinate the raw cubes for 2 hours, then thread them onto the skewers. Grill over hot charcoal for 8 to 10 minutes, turning often, until the centre reads 70 °C.'],
  air: ['14 min', from, 'Marinate the raw cubes for 2 hours, then thread them onto short skewers. Cook at 190 °C for 12 to 14 minutes, turning once, until the centre reads 70 °C.'],
  oven: ['15 min', from, 'Marinate the raw cubes for 2 hours, then thread them onto the skewers. Cook close to a very hot oven grill for 12 to 15 minutes, turning twice, until the centre reads 70 °C.'],
});

export const breast = (from) => ({
  stove: ['12 min', from, 'Beat the thick end flat to about 2.5 cm and season. Fry in 1 tbsp oil over medium heat for 5 to 6 minutes a side, until the centre reads 74 °C. Rest for 5 minutes.'],
  oven: ['18 min', from, 'Beat the thick end flat to about 2.5 cm, season and brush with oil. Roast at 220 °C for 15 to 18 minutes, until the centre reads 74 °C. Rest for 5 minutes.'],
  air: ['15 min', from, 'Beat the thick end flat to about 2.5 cm, season and brush with oil. Cook at 190 °C for 12 to 15 minutes, turning once, until the centre reads 74 °C. Rest for 5 minutes.'],
  grill: ['12 min', from, 'Beat the thick end flat to about 2.5 cm, season and brush with oil. Grill over medium-high heat for 5 to 6 minutes a side, until the centre reads 74 °C. Rest for 5 minutes.'],
});

export const poachedBreast = (from) => ({
  stove: ['15 min', from, 'Cover the raw chicken and its seasonings with cold water or stock. Bring to a bare simmer and poach for 12 to 15 minutes, until the centre reads 74 °C. Keep the liquid: those are your cooking juices.'],
  steam: ['15 min', from, 'Season the raw chicken and lay it on a deep plate. Steam over boiling water for 13 to 15 minutes, until the centre reads 74 °C. Keep the juices on the plate.'],
});

export const bonelessThigh = (from) => ({
  grill: ['14 min', from, 'Season or marinate the raw thighs for 1 hour. Grill over medium heat for 6 to 7 minutes a side, until the centre reads at least 74 °C. Do not brush on raw marinade in the last 5 minutes.'],
  oven: ['25 min', from, 'Season or marinate the raw thighs for 1 hour. Roast flat at 220 °C for 22 to 25 minutes, until browned and at least 74 °C.'],
  air: ['16 min', from, 'Season or marinate the raw thighs for 1 hour. Cook flat at 190 °C for 14 to 16 minutes, turning once, until browned and at least 74 °C.'],
  stove: ['14 min', from, 'Season or marinate the raw thighs for 1 hour. Fry over medium heat for 6 to 7 minutes a side, skin side first if they have skin, until at least 74 °C.'],
});

export const stewedThigh = (from) => ({
  stove: ['40 min', from, 'Put the raw chicken with all its sauce or seasoning in a wide pan with 300 ml water. Cover and simmer for 35 to 40 minutes, turning once, until the meat pulls away from the bone.'],
  pressure: ['25 min', from, 'Put the raw chicken with all its sauce or seasoning in the cooker with 150 ml water. Cook at high pressure for 10 minutes, then let it release by itself for 10 minutes. The meat should pull away from the bone.'],
  slow: ['5 h', from, 'Put the raw chicken with all its sauce or seasoning in the slow cooker with 100 ml water. Cook on low for 4 to 5 hours, until the meat pulls away from the bone.'],
});

export const salmonFillet = (from) => ({
  oven: ['12 min', from, 'Season the raw salmon and lay it on a lined tray. Bake at 200 °C for 10 to 12 minutes, until it flakes and the centre reads 63 °C.'],
  air: ['9 min', from, 'Season the raw salmon and brush with oil. Cook at 190 °C for 8 to 9 minutes, until it flakes and the centre reads 63 °C.'],
  stove: ['9 min', from, 'Season the raw salmon. Fry in hot oil for 5 to 6 minutes, skin side first, then turn for 2 to 3 minutes, until it flakes and the centre reads 63 °C.'],
  steam: ['10 min', from, 'Season the raw salmon and lay it on a plate. Steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C.'],
});

export const doryFillet = (from) => ({
  steam: ['9 min', from, 'Season the raw fish and lay it on a plate. Steam over boiling water for 7 to 9 minutes, until it flakes and the centre reads 63 °C. Pour off the water on the plate.'],
  oven: ['14 min', from, 'Season the raw fish and lay it in an oiled dish. Cover with foil and bake at 200 °C for 12 to 14 minutes, until it flakes and the centre reads 63 °C.'],
  stove: ['8 min', from, 'Season the raw fish, dust with flour and fry in hot oil for 3 to 4 minutes a side, turning once, until it flakes and the centre reads 63 °C.'],
  air: ['11 min', from, 'Season the raw fish and brush with oil. Cook at 190 °C for 9 to 11 minutes, until it flakes and the centre reads 63 °C.'],
});
