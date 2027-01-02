# Sous vide recipes

Pork belly, pork kapsim, chicken breast, chicken thighs, salmon, dory, and the sauces that go with them.

**Site:** https://ianthomaslim.github.io/sous-vide/

## Add or change a recipe

Each cut has one file in `recipes/`. Copy a recipe, change it, and give it a new `id` (the `id` is also its web address, such as `#siu-yuk`).

- `temp` is in °C, `hours` and `hold` (longest time in the bath) in hours, `thick` in cm, `active` in minutes.
- Start each ingredient with its amount (`2 tbsp soy sauce`) so the serving buttons can scale it.
- `[[teriyaki]]` in an ingredient links to that sauce.
- `ways` holds the other cooking methods, each as `[time, from, text]`. `from` is the finishing step to go on with (1 is the first, 0 means the dish is done). Recipes that cook the same way share a set from `recipes/ways.js`, such as `braise(1)`. The text must say when the food is done; the check looks for it.
- `kids` is a short note on how to serve it to children. Adding it puts the recipe under the **Kid friendly** filter. The check refuses it if the bath does not pasteurise, or if the recipe has chilli and the note does not say what to do about it.
- The **No chilli** filter works by itself from the ingredients, including linked sauces.

Every recipe also needs a photo:

- `photos/<id>.webp`, 1000 x 750 pixels and under 120 KB, and a small one for the lists in `photos/small/<id>.webp`, 480 x 360.
- An entry in `photos.js` with the author, licence and link. Use only photos with a free licence (CC0, CC BY, CC BY-SA or public domain) from [Wikimedia Commons](https://commons.wikimedia.org/).
- If the picture shows an ingredient or a similar dish, say what it is in `of`. The site then shows that with the picture.

Then run the check. It fails if a bath is too short to pasteurise that thickness, if a link is broken, or if a photo or its credit is missing.

```
node check.mjs --save
node check.mjs
```

The first line gives the site a new version number. Do this after every change, also a small one: people who visited before keep a saved copy for use without internet, and only a new version replaces it. The second line fails if you forget.

Push to `main` and the site updates in about a minute. There is no build step.

To see it on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Use without internet

`sw.js` saves the pages, recipes and list pictures at the first visit, and large photos when a recipe is opened. A new version is fetched in the background during one visit and used from the next.

## Photos

Each photo has its own author and free licence, listed in `photos.js` and on the site under [Photo credits](https://ianthomaslim.github.io/sous-vide/#credits).

## Where the safety numbers come from

`pasteur.js` holds the pasteurisation tables from Douglas Baldwin's [A Practical Guide to Sous Vide Cooking](https://douglasbaldwin.com/sous-vide.html). The salmon recipes at 50 °C are not pasteurised, and say so on the page.
