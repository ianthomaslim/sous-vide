// Keeps the site working without internet.
// The four values below are written by `node check.mjs --save`. Do not change them by hand.
const VERSION = '5f827e918c';
const FILES = {
  './': 'sha256-45TEQWkSSceLEIkrQyYfuS1oNUktYCgteiotHdeb/xY=',
  'style.css': 'sha256-w8uqVZumXmXQn0UeUJCsZbedbNCg7Uc1+hVbySI0/n8=',
  'manifest.webmanifest': 'sha256-56Ld8YIzy5Fm4xUJ4GcGylqqsTiAEWCBzb/UAXQcbd0=',
  'app.js': 'sha256-X3ktjcUBZFRQLqdIqff0Amv3bbihB+P22WQGn9vsp30=',
  'pasteur.js': 'sha256-9jDBCEB9PkA09mZHQi9FaD07a1+8pcm4WI5keFOPmvY=',
  'photos.js': 'sha256-T6l0yvNVWO4NWl1ujxjEtcuXVF53P/m5wwTFVtqfTts=',
  'recipes.js': 'sha256-76tdRQ5n3T/p58HWLngCqCvmzx0//TPb4OLqaeS6RgQ=',
  'recipes/belly.js': 'sha256-wfPE5sSQDQnfgxSRyShCNicOVFLAURDC21WtLTOam0M=',
  'recipes/breast.js': 'sha256-ueyNgkFOlcsShdHHA61wA4MOtKA3V20OxRNU9fNWGb8=',
  'recipes/fish.js': 'sha256-eq7/4CERhBUktRU1pQ/7vvjQQp9yJ3Q99h+roo5yU8c=',
  'recipes/kapsim.js': 'sha256-rDtWCV+eqypf73O9SCWvg6yGFh2FaOs1KTmhWD+337g=',
  'recipes/sauce.js': 'sha256-cQFQZ6ZuO2Xc2grwslpDuajemaetT5Y9Swc1YmnJNQM=',
  'recipes/thigh.js': 'sha256-OwcFKhuPtnpyDCFnswAR/+Vw58JHg0KfuK2kvPFkxH8=',
  'recipes/ways.js': 'sha256-dUeps+6VsRtpJxFLd9Yue1QZ3tBbJFyWF8CN6bLPiBg=',
  'fonts/text.woff2': 'sha256-59lV+WKD7VYvvvPPdyronF7Gh8zUbiegCuzhpstpf6c=',
  'fonts/title.woff2': 'sha256-Tltj3IrXPPoGuthCZnMH55bN1asbYBMRKC/fAhYUXa0=',
  'icons/192.png': 'sha256-JLyHmwo4/4FVUogtsXxL1vrFY6UTJ7Yia1ybr3DkAYA=',
  'icons/512.png': 'sha256-om9E9mb8PChJeBiujyxyT8o4SW6yoCwKIlbkLoeEFPg=',
  'icons/apple-180.png': 'sha256-NgNIJMkFsi6fx6EkR11+D6KNpPyg7hAbGoS15ZFZU7Q=',
  'icons/maskable-512.png': 'sha256-1bEaCvu2Rzwo5rHPT/C6z+Fl76J9Ung35EyJv2H4VNs=',
};
const PHOTOS_VERSION = 'a249a65780';
const PHOTOS = [
  'photos/kapsim-katsu.webp',
  'photos/small/adobo.webp',
  'photos/small/al-pastor.webp',
  'photos/small/alfredo.webp',
  'photos/small/apple-pork.webp',
  'photos/small/ayam-bakar.webp',
  'photos/small/ayam-betutu.webp',
  'photos/small/ayam-geprek.webp',
  'photos/small/ayam-goreng-lengkuas.webp',
  'photos/small/ayam-rendang.webp',
  'photos/small/babi-guling.webp',
  'photos/small/babi-kecap.webp',
  'photos/small/bag-juice.webp',
  'photos/small/bakut-teh.webp',
  'photos/small/bossam.webp',
  'photos/small/breast-sambal-matah.webp',
  'photos/small/brown-gravy.webp',
  'photos/small/bubur-ayam.webp',
  'photos/small/butter-chicken.webp',
  'photos/small/caesar.webp',
  'photos/small/cantonese-dory.webp',
  'photos/small/carnitas.webp',
  'photos/small/char-siu-belly.webp',
  'photos/small/char-siu-glaze.webp',
  'photos/small/char-siu.webp',
  'photos/small/chashu.webp',
  'photos/small/cheese-sauce.webp',
  'photos/small/chimichurri.webp',
  'photos/small/cider-belly.webp',
  'photos/small/corn-sauce.webp',
  'photos/small/crispy-thigh.webp',
  'photos/small/dabu-dabu.webp',
  'photos/small/dory-acar-kuning.webp',
  'photos/small/dory-asam-manis.webp',
  'photos/small/dory-corn.webp',
  'photos/small/dory-gulai.webp',
  'photos/small/dory-lemon-caper.webp',
  'photos/small/dory-tacos.webp',
  'photos/small/dory-woku.webp',
  'photos/small/fajitas.webp',
  'photos/small/fish-fingers.webp',
  'photos/small/garlic-butter-breast.webp',
  'photos/small/garlic-yoghurt.webp',
  'photos/small/ginger-scallion.webp',
  'photos/small/ginger-soy-salmon.webp',
  'photos/small/gochujang-thigh.webp',
  'photos/small/green-curry.webp',
  'photos/small/gua-bao.webp',
  'photos/small/hainan-chilli.webp',
  'photos/small/hainan.webp',
  'photos/small/honey-garlic-belly.webp',
  'photos/small/honey-garlic.webp',
  'photos/small/honey-mustard.webp',
  'photos/small/hong-shao-rou.webp',
  'photos/small/hui-guo-rou.webp',
  'photos/small/japanese-curry.webp',
  'photos/small/kakuni.webp',
  'photos/small/kapsim-katsu.webp',
  'photos/small/karaage.webp',
  'photos/small/kau-yuk.webp',
  'photos/small/kou-shui-ji.webp',
  'photos/small/kra-pao.webp',
  'photos/small/ku-lo-yuk.webp',
  'photos/small/lada-hitam-thigh.webp',
  'photos/small/lada-hitam.webp',
  'photos/small/lemon-caper.webp',
  'photos/small/lemon-dill-salmon.webp',
  'photos/small/lemongrass-pork.webp',
  'photos/small/mango-salsa.webp',
  'photos/small/maple-mustard-salmon.webp',
  'photos/small/meal-prep.webp',
  'photos/small/mentai.webp',
  'photos/small/mie-ayam.webp',
  'photos/small/miso-butter.webp',
  'photos/small/miso-salmon.webp',
  'photos/small/mushroom-breast.webp',
  'photos/small/mushroom-cream.webp',
  'photos/small/mustard-dip.webp',
  'photos/small/nuggets.webp',
  'photos/small/nuoc-cham.webp',
  'photos/small/opor-ayam.webp',
  'photos/small/orange-chicken.webp',
  'photos/small/padang.webp',
  'photos/small/parmigiana.webp',
  'photos/small/peanut.webp',
  'photos/small/pepes-dory.webp',
  'photos/small/pesto.webp',
  'photos/small/piccata.webp',
  'photos/small/pulled-pork.webp',
  'photos/small/rica-rica.webp',
  'photos/small/salmon-asam-padeh.webp',
  'photos/small/salmon-dabu-dabu.webp',
  'photos/small/salmon-mentai.webp',
  'photos/small/salmon-onigiri.webp',
  'photos/small/salmon-pasta.webp',
  'photos/small/salmon-perkedel.webp',
  'photos/small/salted-egg.webp',
  'photos/small/sambal-bawang.webp',
  'photos/small/sambal-ijo.webp',
  'photos/small/sambal-kecap.webp',
  'photos/small/sambal-matah.webp',
  'photos/small/sambal-terasi.webp',
  'photos/small/sate-babi.webp',
  'photos/small/saus-mentega.webp',
  'photos/small/semur-ayam.webp',
  'photos/small/shawarma.webp',
  'photos/small/shogayaki.webp',
  'photos/small/siu-yuk.webp',
  'photos/small/soto-ayam.webp',
  'photos/small/souvlaki.webp',
  'photos/small/ssamjang.webp',
  'photos/small/sup-makaroni.webp',
  'photos/small/sweet-sour.webp',
  'photos/small/tartar.webp',
  'photos/small/teriyaki-salmon-bowl.webp',
  'photos/small/teriyaki-thigh.webp',
  'photos/small/teriyaki.webp',
  'photos/small/thit-kho.webp',
  'photos/small/tomato-sauce.webp',
  'photos/small/tonkatsu-sauce.webp',
  'photos/small/vindaloo.webp',
];

// Other sites on the same github.io address share this storage, so only touch names that start with sous-vide-.
const CODE = `sous-vide-code-${VERSION}`;
const PICTURES = `sous-vide-photos-${PHOTOS_VERSION}`;
const at = (path) => new URL(path, registration.scope).href;

// All files of a version are saved together or not at all. The checksum refuses a file from another version,
// for instance when a server still hands out an old copy just after an update. The old version then stays in use.
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const code = await caches.open(CODE);
  await Promise.all(Object.entries(FILES).map(async ([path, integrity]) => {
    const res = await fetch(`${at(path)}?v=${VERSION}`, { cache: 'reload', integrity });
    if (!res.ok) throw new Error(`${path}: ${res.status}`);
    await code.put(at(path), res);
  }));
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('sous-vide-') && name !== CODE && name !== PICTURES) await caches.delete(name);
  await clients.claim();
})()));

// The page asks for these: 'use' switches to a version that is waiting, 'photos' saves the list pictures that are still missing.
self.addEventListener('message', (e) => {
  if (e.data === 'use') self.skipWaiting();
  if (e.data === 'photos') e.waitUntil(savePhotos());
});

const getPhoto = async (path, cache) => {
  const res = await fetch(`${at(path)}?v=${PHOTOS_VERSION}`);
  if (res.ok) await cache.put(at(path), res.clone());
  return res;
};
const savePhotos = async () => {
  const cache = await caches.open(PICTURES);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const missing = PHOTOS.filter((path) => !have.has(at(path)));
  const worker = async () => { while (missing.length) await getPhoto(missing.shift(), cache).catch(() => {}); };
  await Promise.all([1, 2, 3, 4].map(worker));
};

// Large photos are saved when a recipe is opened. Without internet, one that was never opened shows its small version.
const photo = async (path) => {
  const cache = await caches.open(PICTURES);
  const saved = await cache.match(at(path));
  if (saved) return saved;
  try {
    return await getPhoto(path, cache);
  } catch (err) {
    const small = await cache.match(at(path.replace('photos/', 'photos/small/')));
    if (small) return small;
    throw err;
  }
};
const file = async (path) => (await (await caches.open(CODE)).match(at(path))) ?? fetch(at(path));

self.addEventListener('fetch', (e) => {
  const { origin, pathname } = new URL(e.request.url);
  const url = origin + pathname;
  if (e.request.method !== 'GET' || !url.startsWith(registration.scope)) return;
  const path = url.slice(registration.scope.length).replace(/^(index\.html)?$/, './');
  if (path.startsWith('photos/')) e.respondWith(photo(path));
  else if (FILES[path]) e.respondWith(file(path));
});
