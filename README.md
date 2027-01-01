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
- `glaze` is the colour in the drawing. `top` is the garnish: `sesame`, `scallion`, `chilli`, `herb`, `lime`, `crackle` or `none`. `art` picks another drawing: `bowl` or `bites` for anything, `cubes` or `slices` for pork.

Then run the check. It fails if a bath is too short to pasteurise that thickness, or if a link is broken.

```
node check.mjs
```

Push to `main` and the site updates in about a minute. There is no build step.

To see it on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Where the safety numbers come from

`pasteur.js` holds the pasteurisation tables from Douglas Baldwin's [A Practical Guide to Sous Vide Cooking](https://douglasbaldwin.com/sous-vide.html). The salmon recipes at 50 °C are not pasteurised, and say so on the page.
