# Sous vide recipes

Pork belly, pork kapsim, chicken breast, chicken thighs, salmon, dory, and the sauces that go with them.

**Site:** https://ianthomaslim.github.io/sous-vide/

## Add or change a recipe

Each cut has one file in `recipes/`. Copy a recipe, change it, and give it a new `id` (the `id` is also its web address, such as `#siu-yuk`).

- `temp` is in °C, `hours` and `hold` (longest time in the bath) in hours, `thick` in cm, `active` (your own working time) in minutes. `total` is the time from starting to eating, such as `'2¾ h'`.
- `before`, `during` and `finish` are the steps before, while and after the meat is in the bath.
- Start each ingredient with its amount (`2 tbsp soy sauce`) so the serving buttons can scale it.
- `[[teriyaki]]` in an ingredient links to that sauce.
- `ways` holds the other cooking methods. Each has its own cooking `time`, `total` and `steps`. A step is text, or a pointer to one that is the same for the bath: `b2` is the second of `before`, `d1` the first of `during`, `f3` the third of `finish`. The steps must say when the food is done and never speak of a bag or a bath; the check looks for both. `skip` leaves out ingredients this method does not use, `add` puts in what only this method needs.
- In `tip` and `kids`, start the part that is only true for the bath with "In the bath," and put it last. The other methods leave it out.
- `kids` is a short note on how to serve it to children. Adding it puts the recipe under the **Kid friendly** filter. The check refuses it if the bath does not pasteurise, or if the recipe has chilli and the note does not say what to do about it.
- The **No chilli** filter works by itself from the ingredients, including linked sauces.

Every recipe also needs a photo:

- `photos/<id>.webp`, 1000 x 750 pixels and under 120 KB, and a small one for the lists in `photos/small/<id>.webp`, 480 x 360.
- An entry in `photos.js` with the author, licence and link. Use only photos with a free licence (CC0, CC BY, CC BY-SA or public domain) from [Wikimedia Commons](https://commons.wikimedia.org/).
- If the picture shows an ingredient or a similar dish, say what it is in `of`. The site then shows that with the picture.
- Keep the pictures alike: the food in the middle, daylight colours, not too dark. `cover` in `recipes.js` picks the picture of a section on the first page.

Then run the check. It fails if a bath is too short to pasteurise that thickness, if a link is broken, or if a photo or its credit is missing.

```
node check.mjs --save
node check.mjs
```

The first line gives the site a new version number, in `index.html` and `sw.js`. Every file is asked for by that version, so a browser never mixes old and new ones. Do this after every change, also a small one: people who visited before keep a saved copy for use without internet, and only a new version replaces it. The second line fails if you forget.

Push to `main` and the site updates in about a minute. There is no build step.

To see it on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Use without internet

`sw.js` saves the pages, recipes and list pictures at the first visit, and large photos when a recipe is opened. A new version is fetched in the background during one visit and used from the next.

## Photos

Each photo has its own author and free licence, listed in `photos.js` and on the site under [Photo credits](https://ianthomaslim.github.io/sous-vide/#credits).

## Where the safety numbers come from

`pasteur.js` holds the pasteurisation tables from Douglas Baldwin's [A Practical Guide to Sous Vide Cooking](https://douglasbaldwin.com/sous-vide.html). The salmon recipes at 50 °C are not pasteurised, and say so on the page.
