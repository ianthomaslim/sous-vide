// Salmon at 50 °C is not pasteurised, so those recipes carry `unpasteurised: true` and the page shows a warning.

export const salmon = [
  {
    id: 'miso-salmon', name: 'Miso salmon', aka: 'saikyo yaki, japanese',
    intro: 'Sweet miso glaze, caramelised under a torch, over silky fish.',
    unpasteurised: true,
    temp: 50, hours: 0.75, hold: 1, thick: 2.5, serves: 4, active: 20, total: '1¼ h',
    ingredients: {
      'Salmon': ['4 salmon portions, about 150 g each and 2.5 cm thick', '4 g fine salt', '1 tbsp neutral oil'],
      'Glaze': ['3 tbsp white miso', '2 tbsp mirin', '1 tbsp sake', '1 tbsp sugar'],
      'To serve': ['1 tsp toasted sesame seeds', '1 spring onion, sliced'],
    },
    before: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'Bag in a single layer with the oil and seal gently.'],
    during: ['Simmer the mirin and sake for 1 minute. Stir in the sugar and miso and cool.'],
    finish: ['Slide the salmon onto a foil-lined tray and blot the top dry.', 'Spread on the glaze. Torch, or grill close to the heat for 2 to 3 minutes, until it browns and bubbles.', 'Add the sesame and spring onion.'],
    ways: {
      oven: {
        time: '12 min', total: '40 min',
        steps: ['b1', 'd1', 'Brush the salmon with the oil and bake on a foil-lined tray at 200 °C for 6 minutes.', 'Spread on the glaze and bake for 4 to 6 minutes more, until it bubbles, the fish flakes and the centre reads 63 °C.', 'f3'],
      },
      air: {
        time: '9 min', total: '35 min',
        steps: ['b1', 'd1', 'Brush the salmon with the oil and cook in one layer at 190 °C for 5 minutes.', 'Spread on the glaze and cook for 3 to 4 minutes more, until it browns, the fish flakes and the centre reads 63 °C.', 'f3'],
      },
      stove: {
        time: '9 min', total: '35 min',
        steps: ['b1', 'd1', 'Fry the salmon in the oil over medium-high heat for 5 to 6 minutes, skin side down if it has skin. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'Pour off the oil. Add the glaze and a splash of water to the pan and spoon it over the salmon for 30 seconds, until it bubbles.', 'f3'],
      },
      steam: {
        time: '10 min', total: '40 min',
        steps: ['b1', 'd1', 'Lay the salmon on a plate brushed with the oil and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
      },
    }, sauces: ['miso-butter', 'teriyaki'],
  },
  {
    id: 'salmon-mentai', name: 'Salmon mentai rice', aka: 'mentaiko, mentai jepang bowl',
    intro: 'Flaked salmon on seasoned rice under torched mentai mayo.',
    unpasteurised: true,
    temp: 50, hours: 0.75, hold: 1, thick: 2.5, serves: 4, active: 30, total: '1½ h',
    ingredients: {
      'Salmon': ['500 g salmon fillet, 2.5 cm thick', '4 g fine salt', '1 tbsp neutral oil'],
      'Rice': ['300 g short-grain rice, cooked', '2 tbsp rice vinegar', '1 tbsp sugar', '0.5 tsp fine salt', '2 tbsp furikake or crushed nori'],
      'To serve': ['1 batch [[mentai]]', '1 spring onion, sliced'],
    },
    before: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry, bag with the oil and seal gently.'],
    during: ['Cook the rice and make the mentai sauce. Keep the sauce cold.'],
    finish: ['Season the warm rice with the vinegar, sugar and salt. Press into 4 small heatproof dishes and add the furikake.', 'Flake the salmon over the rice and cover with the mentai sauce.', 'Torch, or grill for 3 minutes, until browned in spots. Top with spring onion.'],
    ways: {
      oven: {
        time: '12 min', total: '50 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Brush the salmon with the oil and bake on a lined tray at 200 °C for 10 to 12 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
      },
      air: {
        time: '9 min', total: '50 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Brush the salmon with the oil and cook at 190 °C for 8 to 9 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
      },
      stove: {
        time: '9 min', total: '50 min',
        steps: ['Cut the salmon into 4 pieces. Salt them and leave them in the fridge for 20 minutes. Pat dry.', 'd1', 'Fry the salmon in the oil over medium-high heat for 5 to 6 minutes, skin side down if it has skin. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
      },
      steam: {
        time: '10 min', total: '50 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Lay the salmon on a plate brushed with the oil and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C. Blot dry.', 'f1', 'f2', 'f3'],
      },
    }, sauces: ['mentai'],
  },
  {
    id: 'lemon-dill-salmon', name: 'Lemon dill salmon', aka: 'western herb butter salmon',
    intro: 'Soft salmon with crisp skin, dill and lemon butter.',
    unpasteurised: true,
    temp: 50, hours: 0.75, hold: 1, thick: 2.5, serves: 4, active: 20, total: '1¼ h',
    ingredients: {
      'Salmon': ['4 salmon portions, skin on, about 150 g each', '6 g fine salt', '2 tbsp olive oil'],
      'Butter': ['50 g butter', '1 small shallot, minced', '0.5 lemon, zest and juice', '2 tbsp chopped dill'],
    },
    before: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry, bag in a single layer with half the oil and seal gently.'],
    finish: ['Lift the salmon out carefully and pat the skin dry.', 'Fry skin side down in the rest of the oil over high heat for 1 minute until crisp. Do not turn it.', 'Soften the shallot in the butter for 2 minutes. Take off the heat, add the lemon and dill, and spoon over.'],
    ways: {
      oven: {
        time: '12 min', total: '40 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'Heat the oven to 200 °C with a baking tray inside while the salmon is in the fridge.', 'Rub the salmon with the oil, lay it skin side down on the hot tray and bake for 10 to 12 minutes, until it flakes and the centre reads 63 °C.', 'f3'],
      },
      air: {
        time: '9 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'Rub the salmon with the oil and lay it skin side up in the basket. Cook at 190 °C for 8 to 9 minutes, until the skin is crisp, the fish flakes and the centre reads 63 °C.', 'f3'],
      },
      stove: {
        time: '9 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'Fry the salmon in the oil over medium-high heat for 5 to 6 minutes, skin side down. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'f3'],
      },
      steam: {
        time: '10 min', total: '40 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'Rub the salmon with the oil, lay it on a plate and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C.', 'f3'],
      },
    }, sauces: ['lemon-caper', 'chimichurri'],
  },
  {
    id: 'ginger-soy-salmon', name: 'Ginger soy salmon', aka: 'chinese scallion salmon',
    intro: 'Hot ginger and spring onion oil poured over at the table. No searing.',
    unpasteurised: true,
    temp: 50, hours: 0.75, hold: 1, thick: 2.5, serves: 4, active: 20, total: '1¼ h',
    ingredients: {
      'Salmon': ['4 salmon portions, skinless, about 150 g each', '4 g fine salt', '1 tsp sesame oil'],
      'To serve': ['2 tbsp light soy sauce', '1 tsp sugar', '1 batch [[ginger-scallion]]', '1 small bunch coriander'],
    },
    before: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry, bag in a single layer with the sesame oil and seal gently.'],
    during: ['Make the ginger scallion oil.'],
    finish: ['Warm the soy and sugar with 2 tbsp water until dissolved.', 'Slide the salmon onto plates, pour the soy around it and spoon over the ginger scallion oil. Top with coriander.'],
    ways: {
      oven: {
        time: '12 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Brush the salmon with the sesame oil and bake on a lined tray at 200 °C for 10 to 12 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2'],
      },
      air: {
        time: '9 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Brush the salmon with the sesame oil and cook at 190 °C for 8 to 9 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2'],
      },
      stove: {
        time: '9 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Rub the salmon with the sesame oil. Heat the neutral oil in a non-stick pan.', 'Fry the salmon over medium-high heat for 5 to 6 minutes. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'f1', 'f2'],
        add: ['1 tbsp neutral oil, for frying'],
      },
      steam: {
        time: '10 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Rub the salmon with the sesame oil, lay it on a plate and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2'],
      },
    }, sauces: ['ginger-scallion'],
  },
  {
    id: 'salmon-dabu-dabu', name: 'Salmon dabu-dabu', aka: 'manado tomato relish salmon',
    intro: 'Rich salmon against sharp Manado tomato, chilli and lime.',
    unpasteurised: true,
    temp: 50, hours: 0.75, hold: 1, thick: 2.5, serves: 4, active: 20, total: '1¼ h',
    ingredients: {
      'Salmon': ['4 salmon portions, skin on, about 150 g each', '6 g fine salt', '0.5 tsp ground coriander', '2 tbsp neutral oil'],
      'To serve': ['1 batch [[dabu-dabu]]'],
    },
    before: ['Rub the salmon with the salt and coriander and leave it in the fridge for 20 minutes. Pat dry, bag in a single layer with half the oil and seal gently.'],
    during: ['Make the dabu-dabu in the last 15 minutes. It is best fresh.'],
    finish: ['Pat the skin dry and fry skin side down in the rest of the oil for 1 minute until crisp.', 'Spoon the dabu-dabu over just before eating.'],
    ways: {
      oven: {
        time: '12 min', total: '35 min',
        steps: ['Rub the salmon with the salt and coriander and leave it in the fridge for 20 minutes. Pat dry.', 'Make the dabu-dabu while the salmon is in the fridge.', 'Heat the oven to 200 °C with a baking tray inside while the salmon is in the fridge.', 'Rub the salmon with the oil, lay it skin side down on the hot tray and bake for 10 to 12 minutes, until it flakes and the centre reads 63 °C.', 'f2'],
      },
      air: {
        time: '9 min', total: '35 min',
        steps: ['Rub the salmon with the salt and coriander and leave it in the fridge for 20 minutes. Pat dry.', 'Make the dabu-dabu while the salmon is in the fridge.', 'Rub the salmon with the oil and lay it skin side up in the basket. Cook at 190 °C for 8 to 9 minutes, until the skin is crisp, the fish flakes and the centre reads 63 °C.', 'f2'],
      },
      stove: {
        time: '9 min', total: '35 min',
        steps: ['Rub the salmon with the salt and coriander and leave it in the fridge for 20 minutes. Pat dry.', 'Make the dabu-dabu while the salmon is in the fridge.', 'Fry the salmon in the oil over medium-high heat for 5 to 6 minutes, skin side down. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'f2'],
      },
      steam: {
        time: '10 min', total: '35 min',
        steps: ['Rub the salmon with the salt and coriander and leave it in the fridge for 20 minutes. Pat dry.', 'Make the dabu-dabu while the salmon is in the fridge.', 'Brush the salmon with the oil, lay it on a plate and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C.', 'f2'],
      },
    }, sauces: ['dabu-dabu', 'sambal-matah'],
  },
  {
    id: 'maple-mustard-salmon', name: 'Maple mustard salmon', aka: 'canadian sweet glaze',
    intro: 'Three-ingredient glaze, torched until it bubbles.',
    unpasteurised: true,
    temp: 50, hours: 0.75, hold: 1, thick: 2.5, serves: 4, active: 15, total: '1¼ h',
    ingredients: {
      'Salmon': ['4 salmon portions, about 150 g each and 2.5 cm thick', '4 g fine salt', '1 tbsp neutral oil'],
      'Glaze': ['3 tbsp maple syrup', '2 tbsp wholegrain mustard', '1 tbsp light soy sauce'],
    },
    before: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry, bag in a single layer with the oil and seal gently.'],
    during: ['Boil the maple syrup, mustard and soy sauce for 2 minutes until sticky.'],
    finish: ['Blot the salmon dry on a foil-lined tray, brush with the glaze and torch or grill for 2 minutes.'],
    ways: {
      oven: {
        time: '12 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Brush the salmon with the oil and bake on a foil-lined tray at 200 °C for 6 minutes.', 'Brush with the glaze and bake for 4 to 6 minutes more, until it bubbles, the fish flakes and the centre reads 63 °C.'],
      },
      air: {
        time: '9 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Brush the salmon with the oil and cook in one layer at 190 °C for 5 minutes.', 'Brush with the glaze and cook for 3 to 4 minutes more, until it browns, the fish flakes and the centre reads 63 °C.'],
      },
      stove: {
        time: '9 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'Fry the salmon in the oil over medium-high heat for 5 to 6 minutes, skin side down if it has skin. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'Lift out the salmon and pour off the oil. Boil the maple syrup, mustard and soy sauce in the pan for 2 minutes until sticky, and spoon over.'],
      },
      steam: {
        time: '10 min', total: '35 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'Lay the salmon on a plate brushed with the oil and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C.', 'f1'],
      },
    }, sauces: ['honey-mustard'],
  },
  {
    id: 'salmon-asam-padeh', name: 'Salmon asam padeh', aka: 'padang hot sour fish asam pedas',
    intro: 'Padang hot and sour broth. Its sharpness suits an oily fish.',
    unpasteurised: true,
    temp: 50, hours: 0.75, hold: 1, thick: 2.5, serves: 4, active: 35, total: '1¼ h',
    ingredients: {
      'Salmon': ['4 salmon portions, about 150 g each and 2.5 cm thick', '4 g fine salt', '1 tbsp neutral oil'],
      'Broth': ['8 large red chillies', '6 shallots', '4 garlic cloves', '2 cm ginger', '2 cm turmeric', '3 cm galangal (lengkuas), bruised', '3 tbsp neutral oil', '1 turmeric leaf, knotted', '4 lime leaves', '400 ml water', '2 tbsp tamarind paste', '1 tsp fine salt', '1 tsp sugar'],
    },
    before: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry, bag in a single layer with the oil and seal gently.'],
    during: ['Blend the chillies, shallots, garlic, ginger and turmeric. Fry in the oil with the galangal and leaves for 8 minutes.', 'Add the water, tamarind, salt and sugar. Simmer for 10 minutes.'],
    finish: ['Put the salmon in warm bowls and pour the hot broth around it.'],
    ways: {
      stove: {
        time: '7 min', total: '40 min',
        steps: ['Salt the salmon and leave it in the fridge for 20 minutes. Pat dry.', 'd1', 'd2', 'Slide the salmon into the simmering broth. Poach at a bare simmer for 6 to 7 minutes, spooning the broth over, until it flakes and the centre reads 63 °C.', 'f1'],
        skip: ['1 tbsp neutral oil'],
      },
    }, sauces: ['sambal-ijo'],
  },
  {
    id: 'teriyaki-salmon-bowl', name: 'Teriyaki salmon rice bowl', aka: 'donburi kids salmon fully cooked',
    intro: 'Fully cooked salmon that still flakes softly, with rice, edamame and cucumber.',
    kids: 'Flake it and check for pin bones with your fingers. In the bath, the salmon cooks at 60 °C for long enough to be pasteurised.',
    temp: 60, hours: 1.5, hold: 2, thick: 2.5, serves: 4, active: 20, total: '1¾ h',
    ingredients: {
      'Salmon': ['4 salmon portions, skinless, about 130 g each', '3 g fine salt', '1 tbsp neutral oil'],
      'Bowl': ['1 batch [[teriyaki]]', '300 g short-grain rice, cooked', '150 g edamame, shelled', '1 cucumber, sliced', '2 sheets nori, in strips', '1 tbsp toasted sesame seeds'],
    },
    before: ['Salt the salmon, bag in a single layer with the oil and seal gently.'],
    during: ['Cook the rice and the edamame, and make the teriyaki sauce.'],
    finish: ['Warm the teriyaki sauce.', 'Blot the salmon dry, brush with the sauce and torch or grill for 1 to 2 minutes.', 'Flake over the rice with a little more sauce and add the edamame, cucumber, nori and sesame.'],
    ways: {
      oven: {
        time: '12 min', total: '45 min',
        steps: ['d1', 'Salt the salmon and brush it with the oil. Bake on a foil-lined tray at 200 °C for 6 minutes.', 'Spoon half the sauce over and bake for 4 to 6 minutes more, until it is glossy, the fish flakes and the centre reads 63 °C.', 'f3'],
      },
      air: {
        time: '9 min', total: '45 min',
        steps: ['d1', 'Salt the salmon and brush it with the oil. Cook in one layer at 190 °C for 5 minutes.', 'Spoon half the sauce over and cook for 3 to 4 minutes more, until it is glossy, the fish flakes and the centre reads 63 °C.', 'f3'],
      },
      stove: {
        time: '9 min', total: '45 min',
        steps: ['d1', 'Salt the salmon. Fry in the oil over medium-high heat for 5 to 6 minutes. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'Pour off the oil. Add half the sauce to the pan and spoon it over the salmon for 30 seconds, until glossy.', 'f3'],
      },
      steam: {
        time: '10 min', total: '45 min',
        steps: ['d1', 'Salt the salmon, lay it on a plate brushed with the oil and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C.', 'f2', 'f3'],
      },
    },
    tip: 'Mash the edamame for children under 4. Whole beans are a choking risk.',
    sauces: ['teriyaki', 'mentai'],
  },
  {
    id: 'salmon-onigiri', name: 'Salmon onigiri', aka: 'rice balls bento lunchbox',
    intro: 'Rice triangles for lunchboxes, with a creamy salmon middle.',
    kids: 'Good to make together. Use cling film to shape them, and wrap the nori on just before eating.',
    temp: 60, hours: 1.5, hold: 2, thick: 2.5, serves: 4, active: 30, total: '2¾ h',
    ingredients: {
      'Salmon': ['300 g salmon fillet, skinless, 2.5 cm thick', '3 g fine salt'],
      'Filling': ['2 tbsp Japanese mayonnaise', '1 tsp soy sauce'],
      'Rice': ['300 g short-grain rice, cooked and warm', '0.5 tsp fine salt', '1 tbsp toasted sesame seeds', '2 sheets nori, in strips'],
    },
    before: ['Salt the salmon, bag and seal gently.'],
    finish: ['Chill the bag in ice water for 50 minutes. Cook the rice while you wait.', 'Flake the salmon, check for bones and mix with the mayonnaise and soy sauce.', 'Season the rice with the salt and sesame.', 'With wet hands, press rice around a spoonful of salmon to make 8 triangles. Wrap with nori.'],
    ways: {
      oven: {
        time: '12 min', total: '1½ h',
        steps: ['Start cooking the rice.', 'Salt the salmon and bake on a lined tray at 200 °C for 10 to 12 minutes, until it flakes and the centre reads 63 °C.', 'Break the salmon into large pieces on a cold plate and chill it in the fridge for 50 minutes.', 'f2', 'f3', 'f4'],
      },
      air: {
        time: '9 min', total: '1½ h',
        steps: ['Start cooking the rice.', 'Salt the salmon and brush it with the oil. Cook at 190 °C for 8 to 9 minutes, until it flakes and the centre reads 63 °C.', 'Break the salmon into large pieces on a cold plate and chill it in the fridge for 50 minutes.', 'f2', 'f3', 'f4'],
        add: ['1 tsp neutral oil, for brushing'],
      },
      stove: {
        time: '9 min', total: '1½ h',
        steps: ['Start cooking the rice.', 'Salt the salmon. Fry in the oil over medium-high heat for 5 to 6 minutes. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'Break the salmon into large pieces on a cold plate and chill it in the fridge for 50 minutes.', 'f2', 'f3', 'f4'],
        add: ['1 tbsp neutral oil, for frying'],
      },
      steam: {
        time: '10 min', total: '1½ h',
        steps: ['Start cooking the rice.', 'Salt the salmon, lay it on a plate and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C. Blot dry.', 'Break the salmon into large pieces on a cold plate and chill it in the fridge for 50 minutes.', 'f2', 'f3', 'f4'],
      },
    },
    tip: 'Eat them the same day, and put an ice pack in the lunchbox. Cooked rice should not sit out warm.',
    sauces: ['mentai'],
  },
  {
    id: 'salmon-pasta', name: 'Creamy salmon pasta', aka: 'salmon cream peas pasta kids',
    intro: 'Peas, lemon and big soft flakes of salmon in a light cream sauce.',
    kids: 'Use small shells. They catch the peas and the sauce. Check the salmon for pin bones with your fingers.',
    temp: 60, hours: 1.5, hold: 2, thick: 2.5, serves: 4, active: 25, total: '2 h',
    ingredients: {
      'Salmon': ['400 g salmon fillet, skinless, 2.5 cm thick', '3 g fine salt', '1 tbsp olive oil'],
      'Pasta': ['250 g small pasta shells', '20 g butter', '1 small leek, sliced fine', '200 ml cream', '150 g frozen peas', '40 g parmesan, grated', '0.5 lemon, zest and juice'],
    },
    before: ['Salt the salmon, bag with the oil and seal gently.'],
    finish: ['Boil the pasta, adding the peas for the last 2 minutes. Keep a cup of the water, then drain.', 'Soften the leek in the butter for 5 minutes. Add the cream and simmer for 2 minutes.', 'Take off the heat. Stir in the pasta, parmesan and lemon, loosening with the water. Fold in the salmon in large flakes.'],
    ways: {
      oven: {
        time: '12 min', total: '35 min',
        steps: ['Salt the salmon and brush it with the oil. Bake on a lined tray at 200 °C for 10 to 12 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
      },
      air: {
        time: '9 min', total: '35 min',
        steps: ['Salt the salmon and brush it with the oil. Cook at 190 °C for 8 to 9 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
      },
      stove: {
        time: '9 min', total: '35 min',
        steps: ['Salt the salmon. Fry in the oil over medium-high heat for 5 to 6 minutes. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
      },
      steam: {
        time: '10 min', total: '35 min',
        steps: ['Salt the salmon, lay it on a plate brushed with the oil and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C. Blot dry.', 'f1', 'f2', 'f3'],
      },
    },
    tip: 'Add the lemon juice off the heat, or the cream can split.',
    sauces: ['pesto'],
  },
  {
    id: 'salmon-perkedel', name: 'Salmon perkedel', aka: 'fishcakes potato patties croquettes',
    intro: 'Indonesian potato cakes with flaked salmon, nutmeg and fried shallots.',
    kids: 'Soft inside and easy to hold. They freeze well before frying.',
    temp: 60, hours: 1.5, hold: 2, thick: 2.5, serves: 4, active: 40, total: '2¾ h',
    ingredients: {
      'Salmon': ['400 g salmon fillet, skinless, 2.5 cm thick', '3 g fine salt'],
      'Potato': ['500 g floury potatoes, peeled', '2 tbsp fried shallots', '2 tbsp chopped Chinese celery leaves', '0.25 tsp grated nutmeg', '0.25 tsp ground white pepper', '0.5 tsp fine salt'],
      'Coating': ['2 eggs, beaten', '150 ml oil, for shallow frying'],
    },
    before: ['Salt the salmon, bag and seal gently.'],
    during: ['Steam the potatoes until soft, mash dry and cool. Mix in the shallots, celery leaves, nutmeg, pepper and salt.'],
    finish: ['Chill the bag in ice water for 20 minutes. Flake the fish and check for bones.', 'Fold the salmon into the potato. Shape into 12 flat cakes and chill for 20 minutes.', 'Dip in the egg and fry for 2 minutes a side until golden.'],
    ways: {
      oven: {
        time: '12 min', total: '1½ h',
        steps: ['d1', 'Salt the salmon and bake on a lined tray at 200 °C for 10 to 12 minutes, until it flakes and the centre reads 63 °C.', 'Chill the salmon in the fridge for 20 minutes. Flake it and check for bones.', 'f2', 'f3'],
      },
      air: {
        time: '9 min', total: '1½ h',
        steps: ['d1', 'Salt the salmon and brush it with a little of the oil. Cook at 190 °C for 8 to 9 minutes, until it flakes and the centre reads 63 °C.', 'Chill the salmon in the fridge for 20 minutes. Flake it and check for bones.', 'f2', 'f3'],
      },
      stove: {
        time: '9 min', total: '1½ h',
        steps: ['d1', 'Salt the salmon. Fry in a little of the oil over medium-high heat for 5 to 6 minutes. Turn and fry for 2 to 3 minutes more, until it flakes and the centre reads 63 °C.', 'Chill the salmon in the fridge for 20 minutes. Flake it and check for bones.', 'f2', 'f3'],
      },
      steam: {
        time: '10 min', total: '1½ h',
        steps: ['d1', 'Salt the salmon, lay it on a plate and steam over boiling water for 8 to 10 minutes, until it flakes and the centre reads 63 °C. Blot dry.', 'Chill the salmon in the fridge for 20 minutes. Flake it and check for bones.', 'f2', 'f3'],
      },
    },
    tip: 'Steam or fry the potatoes. Boiled ones hold water and the cakes fall apart.',
    sauces: ['tartar', 'tonkatsu-sauce'],
  },
];

export const dory = [
  {
    id: 'cantonese-dory', name: 'Cantonese steamed-style dory', aka: 'ikan tim, steamed fish soy ginger',
    intro: 'The ikan tim treatment: soy, ginger, spring onion and sizzling oil.',
    kids: 'Leave off the raw ginger strips, and keep small hands away from the hot oil.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 20, total: '1¼ h',
    ingredients: {
      'Fish': ['4 dory fillets, about 180 g each', '5 g fine salt', '4 slices ginger'],
      'Sauce': ['3 tbsp light soy sauce', '1 tsp sugar', '1 tsp sesame oil', '3 tbsp water'],
      'To finish': ['3 cm ginger, in fine strips', '3 spring onions, in fine strips', '1 small bunch coriander', '4 tbsp neutral oil'],
    },
    before: ['Pat the fillets dry and salt them. Bag in a single layer with the ginger slices and seal gently.'],
    finish: ['Warm the sauce ingredients until the sugar dissolves.', 'Slide the fish onto a warm plate and blot up any liquid. Pour the sauce around it.', 'Pile on the ginger, spring onions and coriander. Heat the oil until it smokes and pour it over.'],
    ways: {
      steam: {
        time: '9 min', total: '25 min',
        steps: ['Pat the fillets dry and salt them.', 'Lay the fish on a plate on top of the ginger slices and steam over boiling water for 7 to 9 minutes, until it flakes and the centre reads 63 °C. Pour off the water on the plate.', 'f1', 'f2', 'f3'],
      },
      oven: {
        time: '14 min', total: '30 min',
        steps: ['Pat the fillets dry and salt them.', 'Lay the fish on the ginger slices in an oiled dish, cover with foil and bake at 200 °C for 12 to 14 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
        add: ['1 tsp neutral oil, for the dish'],
      },
      stove: {
        time: '8 min', total: '25 min',
        steps: ['Pat the fillets dry and salt them.', 'Warm the ginger slices in the frying oil in a large non-stick pan. They flavour the oil and help to stop the fish sticking.', 'Fry the fish over medium-high heat for 3 to 4 minutes a side, turning once, until it flakes and the centre reads 63 °C.', 'f1', 'Slide the fish onto a warm plate, leaving the ginger slices behind. Pour the sauce around it.', 'f3'],
        add: ['1 tbsp neutral oil, for frying'],
      },
      air: {
        time: '11 min', total: '25 min',
        steps: ['Pat the fillets dry and salt them.', 'Brush the fish with oil and lay it on the ginger slices in the basket. Cook at 190 °C for 9 to 11 minutes, until it flakes and the centre reads 63 °C.', 'f1', 'f2', 'f3'],
        add: ['1 tsp neutral oil, for brushing'],
      },
    },
    tip: 'Thaw frozen fillets fully and press them dry. Dory holds a lot of water.',
    sauces: ['ginger-scallion', 'padang', 'sambal-bawang'],
  },
  {
    id: 'dory-woku', name: 'Dory woku', aka: 'woku belanga manado fish',
    intro: 'Manado yellow spice paste with turmeric, lemon basil and lime leaf.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 35, total: '1¾ h',
    ingredients: {
      'Fish': ['4 dory fillets, about 180 g each', '7 g fine salt', '1 lime, juiced'],
      'Woku paste': ['6 large red chillies', '5 bird’s eye chillies', '8 shallots', '3 candlenuts (kemiri)', '3 cm turmeric', '2 cm ginger', '4 tbsp neutral oil', '2 lemongrass stalks, bruised', '5 lime leaves, torn', '1 pandan leaf, knotted'],
      'To finish': ['2 tomatoes, in wedges', '2 spring onions, in lengths', '1 bunch lemon basil (kemangi)'],
    },
    before: ['Blend the chillies, shallots, candlenuts, turmeric and ginger. Fry in the oil with the lemongrass and leaves for 10 minutes. Cool.', 'Salt the fish. Bag in a single layer with half the paste and seal gently.'],
    finish: ['Lift the fish onto a warm dish. Pour the juices into the pan with the rest of the paste, the tomatoes and the spring onions. Boil for 4 minutes.', 'Stir in the lime juice and basil, and pour over the fish.'],
    ways: {
      stove: {
        time: '10 min', total: '40 min',
        steps: ['Pat the fish dry and salt it.', 'Blend the chillies, shallots, candlenuts, turmeric and ginger. Fry in the oil in a wide pan with the lemongrass and leaves for 10 minutes.', 'Add the tomatoes, spring onions and 150 ml water and bring to a simmer.', 'Lay the fish in the sauce, cover and simmer for 8 to 10 minutes without stirring, until it flakes and the centre reads 63 °C.', 'Take off the heat. Add the lime juice and basil, and spoon the sauce over the fish.'],
      },
      steam: {
        time: '12 min', total: '50 min',
        steps: ['b1', 'Salt the fish, lay it on a deep plate and spread it with half the paste.', 'Steam over boiling water for 9 to 12 minutes, until it flakes and the centre reads 63 °C. Keep the juices.', 'f1', 'f2'],
      },
    },
    tip: 'Do not stir the fish in the pan. It flakes as soon as you touch it.',
    sauces: ['dabu-dabu'],
  },
  {
    id: 'dory-lemon-caper', name: 'Dory in lemon caper butter', aka: 'fish meuniere western',
    intro: 'A mild fish that takes on all the butter you give it.',
    kids: 'Leave out the capers and use half the lemon.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 20, total: '1¼ h',
    ingredients: {
      'Fish': ['4 dory fillets, about 180 g each', '6 g fine salt', '0.25 tsp ground white pepper', '1 tbsp olive oil'],
      'To serve': ['1 batch [[lemon-caper]]', '400 g small potatoes, boiled', '200 g green beans, steamed'],
    },
    before: ['Pat the fillets dry and season. Bag in a single layer with the oil and seal gently.'],
    during: ['Boil the potatoes until tender and steam the beans.'],
    finish: ['Make the lemon caper butter.', 'Lift the fish onto warm plates, blot up any liquid, and pour the butter over. Serve with the potatoes and beans.'],
    ways: {
      steam: {
        time: '9 min', total: '35 min',
        steps: ['d1', 'Pat the fillets dry and season with the salt and pepper.', 'Lay the fish on a plate brushed with the oil and steam over boiling water for 7 to 9 minutes, until it flakes and the centre reads 63 °C. Pour off the water on the plate.', 'While it cooks, make the lemon caper butter.', 'f2'],
      },
      oven: {
        time: '14 min', total: '35 min',
        steps: ['d1', 'Pat the fillets dry and season with the salt and pepper.', 'Lay the fish in a dish brushed with the oil, cover with foil and bake at 200 °C for 12 to 14 minutes, until it flakes and the centre reads 63 °C.', 'While it cooks, make the lemon caper butter.', 'f2'],
      },
      stove: {
        time: '8 min', total: '40 min',
        steps: ['d1', 'Pat the fillets dry and season with the salt and pepper.', 'Dust the fish with the flour and shake off the rest. Fry in the hot oil for 3 to 4 minutes a side, turning once, until it flakes and the centre reads 63 °C.', 'Keep the fish warm. Wipe out the pan and make the lemon caper butter in it.', 'Pour the butter over the fish and serve with the potatoes and beans.'],
        add: ['3 tbsp plain flour', '1 tbsp olive oil, extra for frying'],
      },
      air: {
        time: '11 min', total: '35 min',
        steps: ['d1', 'Pat the fillets dry and season with the salt and pepper.', 'Brush the fish with the oil and cook at 190 °C for 9 to 11 minutes, until it flakes and the centre reads 63 °C.', 'While it cooks, make the lemon caper butter.', 'f2'],
      },
    },
    tip: 'For colour, brush the top with butter and torch it for 20 seconds.',
    sauces: ['lemon-caper', 'mushroom-cream'],
  },
  {
    id: 'dory-acar-kuning', name: 'Dory acar kuning', aka: 'yellow pickle fish turmeric',
    intro: 'Sweet-sour turmeric sauce with crunchy carrot and cucumber.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 35, total: '1¼ h',
    ingredients: {
      'Fish': ['4 dory fillets, about 180 g each', '6 g fine salt', '0.5 tsp ground turmeric'],
      'Acar': ['6 shallots', '3 garlic cloves', '3 candlenuts (kemiri)', '3 cm turmeric', '2 cm ginger', '3 tbsp neutral oil', '1 lemongrass stalk, bruised', '2 salam leaves', '100 ml water', '3 tbsp white vinegar', '2 tbsp sugar', '1 tsp fine salt', '1 carrot, in matchsticks', '1 cucumber, seeded, in matchsticks', '6 bird’s eye chillies, whole'],
    },
    before: ['Rub the fish with the salt and turmeric. Bag in a single layer and seal gently.'],
    during: ['Blend the shallots, garlic, candlenuts, turmeric and ginger. Fry in the oil with the lemongrass and salam for 8 minutes.'],
    finish: ['Add the water, vinegar, sugar, salt and bag juices and boil for 3 minutes.', 'Add the carrot for 1 minute, then the cucumber and chillies for 30 seconds. Pour over the fish.'],
    ways: {
      steam: {
        time: '9 min', total: '40 min',
        steps: ['Pat the fish dry and rub it with the salt and ground turmeric.', 'd1', 'Lay the fish on a plate and steam over boiling water for 7 to 9 minutes, until it flakes and the centre reads 63 °C. Pour off the water on the plate.', 'Five minutes before it is done, add the water, vinegar, sugar and salt to the paste and boil for 3 minutes.', 'f2'],
      },
      oven: {
        time: '14 min', total: '40 min',
        steps: ['Pat the fish dry and rub it with the salt and ground turmeric.', 'd1', 'Lay the fish in an oiled dish, cover with foil and bake at 200 °C for 12 to 14 minutes, until it flakes and the centre reads 63 °C.', 'Five minutes before it is done, add the water, vinegar, sugar and salt to the paste and boil for 3 minutes.', 'f2'],
        add: ['1 tsp neutral oil, for the dish'],
      },
      stove: {
        time: '8 min', total: '40 min',
        steps: ['Pat the fish dry and rub it with the salt and ground turmeric.', 'd1', 'Fry the fish in the hot oil in a large non-stick pan for 3 to 4 minutes a side, turning once, until it flakes and the centre reads 63 °C. Lift onto a warm dish.', 'Add the water, vinegar, sugar and salt to the paste and boil for 3 minutes.', 'f2'],
        add: ['2 tbsp neutral oil, for frying'],
      },
      air: {
        time: '11 min', total: '40 min',
        steps: ['Pat the fish dry and rub it with the salt and ground turmeric.', 'd1', 'Brush the fish with oil and cook at 190 °C for 9 to 11 minutes, until it flakes and the centre reads 63 °C.', 'Five minutes before it is done, add the water, vinegar, sugar and salt to the paste and boil for 3 minutes.', 'f2'],
        add: ['1 tbsp neutral oil, for brushing'],
      },
    },
    tip: 'The acar tastes better after a day. Make it ahead and warm it while the fish cooks.',
    sauces: ['sambal-bawang'],
  },
  {
    id: 'pepes-dory', name: 'Pepes dory', aka: 'banana leaf spiced fish, pais ikan',
    intro: 'Spiced fish with tomato and basil in banana leaf parcels.',
    temp: 65, hours: 1.25, hold: 1.5, thick: 2.5, serves: 4, active: 40, total: '2¼ h',
    ingredients: {
      'Fish': ['4 dory fillets, about 180 g each', '7 g fine salt', '4 large banana leaf pieces, softened over a flame'],
      'Spice paste': ['5 large red chillies', '8 shallots', '4 garlic cloves', '4 candlenuts (kemiri)', '3 cm turmeric', '2 cm ginger', '1 tbsp palm sugar', '1 tbsp tamarind paste', '3 tbsp neutral oil'],
      'For the parcels': ['2 tomatoes, sliced', '4 salam leaves', '1 lemongrass stalk, in 4 pieces', '1 bunch lemon basil (kemangi)', '8 wooden cocktail sticks'],
    },
    before: ['Blend the chillies, shallots, garlic, candlenuts, turmeric and ginger. Fry in the oil with the sugar and tamarind for 8 minutes. Cool.', 'Salt the fish and coat it with the paste. Lay each fillet on a leaf with the tomato, salam, lemongrass and basil. Fold into flat parcels and pin with cocktail sticks laid flat.', 'Trim the stick ends so they cannot pierce the bag. Bag in a single layer and seal gently.'],
    finish: ['Grill the parcels over high heat, or in a dry pan, for 2 minutes a side until the leaf chars.', 'Open at the table.'],
    ways: {
      steam: {
        time: '20 min', total: '1¼ h',
        steps: ['b1', 'b2', 'Steam the parcels over boiling water for 15 to 20 minutes, until the centre of the fish reads 63 °C. Push the thermometer in through the leaf.', 'f1', 'f2'],
      },
      oven: {
        time: '25 min', total: '1¼ h',
        steps: ['b1', 'b2', 'Bake the parcels on a tray at 200 °C for 20 to 25 minutes, until the centre of the fish reads 63 °C. Push the thermometer in through the leaf.', 'f1', 'f2'],
      },
      grill: {
        time: '20 min', total: '1¼ h',
        steps: ['b1', 'b2', 'Grill the parcels over medium heat for 8 to 10 minutes a side, until the leaf chars and the centre of the fish reads 63 °C. Push the thermometer in through the leaf.', 'f2'],
      },
    },
    tip: 'The charred leaf makes the flavour, so do not skip the grill.',
    sauces: ['sambal-bawang', 'sambal-ijo'],
  },
  {
    id: 'fish-fingers', name: 'Dory fish fingers', aka: 'fish sticks kids crumbed',
    intro: 'Crunchy outside, soft white fish inside, and done in 2 minutes once the fish is cooked.',
    kids: 'Run your fingers along the fillet for bones before crumbing. Serve with peas and mash.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 35, total: '2 h',
    ingredients: {
      'Fish': ['600 g dory fillets', '5 g fine salt'],
      'Coating': ['50 g plain flour', '2 eggs, beaten', '150 g panko', '400 ml oil, for frying'],
      'To serve': ['1 batch [[tartar]]', '1 lemon, in wedges'],
    },
    before: ['Pat the fillets very dry and salt them. Bag in a single layer and seal gently.'],
    during: ['Make the tartar sauce and keep it cold.'],
    finish: ['Chill in ice water for 35 minutes, until cold and firm. Blot dry and cut into thick fingers.', 'Coat gently in flour, then egg, then panko.', 'Fry at 180 °C for 2 minutes until golden. Or spray with oil and bake at 220 °C for 12 minutes.', 'Serve with the tartar sauce and lemon wedges.'],
    ways: {
      oven: {
        time: '18 min', total: '50 min',
        steps: ['Pat the fillets very dry and freeze them for 20 minutes so they firm up.', 'd1', 'Cut the fish into thick fingers and salt them. Coat in flour, then egg, then panko.', 'Lay on a lined tray and spray well with oil. Bake at 220 °C for 15 to 18 minutes, turning once, until golden and 63 °C inside.', 'f4'],
        skip: ['400 ml oil'],
        add: ['2 tbsp neutral oil, for spraying'],
      },
      air: {
        time: '12 min', total: '45 min',
        steps: ['Pat the fillets very dry and freeze them for 20 minutes so they firm up.', 'd1', 'Cut the fish into thick fingers and salt them. Coat in flour, then egg, then panko.', 'Spray well with oil. Cook in one layer at 200 °C for 10 to 12 minutes, turning once, until golden and 63 °C inside.', 'f4'],
        skip: ['400 ml oil'],
        add: ['2 tbsp neutral oil, for spraying'],
      },
      stove: {
        time: '5 min a batch', total: '45 min',
        steps: ['Pat the fillets very dry and freeze them for 20 minutes so they firm up.', 'd1', 'Cut the fish into thick fingers and salt them. Coat in flour, then egg, then panko.', 'Heat the oil to 180 °C. Fry a few at a time for 4 to 5 minutes, until golden and 63 °C inside. Drain on kitchen paper.', 'f4'],
      },
    },
    tip: 'Handle the fish cold. Warm dory falls apart.',
    sauces: ['tartar', 'tonkatsu-sauce'],
  },
  {
    id: 'dory-corn', name: 'Dory in sweetcorn sauce', aka: 'hong kong corn fish rice',
    intro: 'The Hong Kong café favourite: soft fish on rice under silky sweetcorn sauce.',
    kids: 'Mild, sweet and soft. A good first fish dish.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 20, total: '1¼ h',
    ingredients: {
      'Fish': ['4 dory fillets, about 180 g each', '5 g fine salt', '0.25 tsp ground white pepper'],
      'To serve': ['1 batch [[corn-sauce]]', '300 g rice, cooked', '1 spring onion, sliced'],
    },
    before: ['Pat the fillets dry and season. Bag in a single layer and seal gently.'],
    during: ['Cook the rice. Make the sweetcorn sauce and keep it hot.'],
    finish: ['Lay the fish on the rice, blot up any liquid, pour over the sauce and top with spring onion.'],
    ways: {
      steam: {
        time: '9 min', total: '45 min',
        steps: ['d1', 'Pat the fillets dry and season with the salt and pepper.', 'Lay the fish on a plate and steam over boiling water for 7 to 9 minutes, until it flakes and the centre reads 63 °C. Pour off the water on the plate.', 'f1'],
      },
      oven: {
        time: '14 min', total: '45 min',
        steps: ['d1', 'Pat the fillets dry and season with the salt and pepper.', 'Lay the fish in an oiled dish, cover with foil and bake at 200 °C for 12 to 14 minutes, until it flakes and the centre reads 63 °C.', 'f1'],
        add: ['1 tsp neutral oil, for the dish'],
      },
      stove: {
        time: '8 min', total: '45 min',
        steps: ['d1', 'Pat the fillets dry and season with the salt and pepper.', 'Dust the fish with the cornflour and shake off the rest. Fry in the hot oil for 3 to 4 minutes a side, turning once, until it flakes and the centre reads 63 °C.', 'Lay the fish on the rice, pour over the hot sauce and top with spring onion.'],
        add: ['3 tbsp cornflour, for dusting', '2 tbsp neutral oil, for frying'],
      },
      air: {
        time: '11 min', total: '45 min',
        steps: ['d1', 'Pat the fillets dry and season with the salt and pepper.', 'Brush the fish with oil and cook at 190 °C for 9 to 11 minutes, until it flakes and the centre reads 63 °C.', 'f1'],
        add: ['1 tbsp neutral oil, for brushing'],
      },
    },
    tip: 'Poached chicken breast is just as good under this sauce.',
    sauces: ['corn-sauce'],
  },
  {
    id: 'dory-asam-manis', name: 'Dory asam manis', aka: 'sweet and sour fish',
    intro: 'Sweet and sour fish with pineapple, without the deep fryer.',
    kids: 'No chilli in it. Dice the carrot small so it softens in the sauce.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 25, total: '1¼ h',
    ingredients: {
      'Fish': ['4 dory fillets, about 180 g each', '5 g fine salt'],
      'To finish': ['1 tbsp neutral oil', '1 onion, in wedges', '1 carrot, in matchsticks', '100 g pineapple chunks', '1 batch [[sweet-sour]]', '1 cucumber, seeded, in matchsticks'],
    },
    before: ['Pat the fillets dry and salt them. Bag in a single layer and seal gently.'],
    during: ['Make the sweet and sour sauce.'],
    finish: ['Fry the onion and carrot in the oil for 3 minutes. Add the sauce and pineapple and boil for 1 minute.', 'Lay the fish on a warm plate and blot up any liquid. Pour over the sauce and top with cucumber.'],
    ways: {
      steam: {
        time: '9 min', total: '30 min',
        steps: ['d1', 'Pat the fillets dry and salt them.', 'Lay the fish on a plate and steam over boiling water for 7 to 9 minutes, until it flakes and the centre reads 63 °C. Pour off the water on the plate.', 'While it cooks, fry the onion and carrot in the oil for 3 minutes. Add the sauce and pineapple and boil for 1 minute.', 'f2'],
      },
      oven: {
        time: '14 min', total: '35 min',
        steps: ['d1', 'Pat the fillets dry and salt them.', 'Lay the fish in an oiled dish, cover with foil and bake at 200 °C for 12 to 14 minutes, until it flakes and the centre reads 63 °C.', 'While it cooks, fry the onion and carrot in the oil for 3 minutes. Add the sauce and pineapple and boil for 1 minute.', 'f2'],
        add: ['1 tsp neutral oil, for the dish'],
      },
      stove: {
        time: '8 min', total: '35 min',
        steps: ['d1', 'Pat the fillets dry and salt them.', 'Dust the fish with the cornflour and shake off the rest. Fry in the hot frying oil for 3 to 4 minutes a side, turning once, until it flakes and the centre reads 63 °C.', 'Keep the fish warm on a plate and wipe out the pan.', 'f1', 'Pour the sauce over the fish and top with cucumber.'],
        add: ['3 tbsp cornflour, for dusting', '2 tbsp neutral oil, for frying'],
      },
      air: {
        time: '11 min', total: '35 min',
        steps: ['d1', 'Pat the fillets dry and salt them.', 'Brush the fish with oil and cook at 190 °C for 9 to 11 minutes, until it flakes and the centre reads 63 °C.', 'While it cooks, fry the onion and carrot in the oil for 3 minutes. Add the sauce and pineapple and boil for 1 minute.', 'f2'],
        add: ['1 tbsp neutral oil, for brushing'],
      },
    },
    tip: 'In the bath, the fish stays soft. For crunch, chill it, dust it with cornflour and shallow-fry it for 1 minute a side.',
    sauces: ['sweet-sour'],
  },
  {
    id: 'dory-tacos', name: 'Dory fish tacos', aka: 'mexican baja fish',
    intro: 'Soft tacos with smoky fish, cabbage and mango.',
    kids: 'Leave the chilli out of the salsa. Serve the parts in bowls so they can build their own.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 30, total: '1¼ h',
    ingredients: {
      'Fish': ['600 g dory fillets', '5 g fine salt', '2 tsp smoked paprika', '1 tsp ground cumin', '1 tsp garlic powder', '1 tbsp neutral oil'],
      'To serve': ['12 small tortillas, warm', '0.25 cabbage, shredded', '100 g sour cream', '1 batch [[mango-salsa]]', '1 lime, in wedges'],
    },
    before: ['Pat the fillets dry, rub with the salt, spices and oil, bag in a single layer and seal gently.'],
    during: ['Make the mango salsa.'],
    finish: ['Blot the fish dry and torch it, or put it under a very hot grill for 2 minutes.', 'Flake into large pieces and serve in the tortillas with the cabbage, sour cream, salsa and lime.'],
    ways: {
      steam: {
        time: '9 min', total: '30 min',
        steps: ['d1', 'Pat the fillets dry and rub with the salt, spices and oil.', 'Lay the fish on a plate and steam over boiling water for 7 to 9 minutes, until it flakes and the centre reads 63 °C. Pour off the water on the plate.', 'f2'],
      },
      oven: {
        time: '14 min', total: '35 min',
        steps: ['d1', 'Pat the fillets dry and rub with the salt, spices and oil.', 'Lay the fish in a dish, cover with foil and bake at 200 °C for 12 to 14 minutes, until it flakes and the centre reads 63 °C.', 'f2'],
      },
      stove: {
        time: '8 min', total: '30 min',
        steps: ['d1', 'Pat the fillets dry and rub with the salt, spices and oil.', 'Fry the fish in the hot oil in a large non-stick pan for 3 to 4 minutes a side, turning once, until it flakes and the centre reads 63 °C.', 'f2'],
        add: ['1 tbsp neutral oil, for frying'],
      },
      air: {
        time: '11 min', total: '30 min',
        steps: ['d1', 'Pat the fillets dry and rub with the salt, spices and oil.', 'Lay the fish in the basket in one layer and cook at 190 °C for 9 to 11 minutes, until it flakes and the centre reads 63 °C.', 'f2'],
      },
    },
    tip: 'Warm the tortillas over an open flame for 10 seconds a side.',
    sauces: ['mango-salsa', 'tartar'],
  },
  {
    id: 'dory-gulai', name: 'Dory gulai', aka: 'padang coconut fish curry',
    intro: 'Padang coconut curry, golden with turmeric and sour with tamarind.',
    temp: 60, hours: 1, hold: 1.25, thick: 2, serves: 4, active: 35, total: '1¼ h',
    ingredients: {
      'Fish': ['4 dory fillets, about 180 g each', '5 g fine salt'],
      'Gulai': ['6 large red chillies', '8 shallots', '4 garlic cloves', '3 candlenuts (kemiri)', '3 cm turmeric', '2 cm ginger', '3 tbsp neutral oil', '1 lemongrass stalk, bruised', '1 turmeric leaf, knotted', '3 lime leaves', '400 ml coconut milk', '1 tbsp tamarind paste', '1 tsp fine salt'],
    },
    before: ['Pat the fillets dry and salt them. Bag in a single layer and seal gently.'],
    during: ['Blend the chillies, shallots, garlic, candlenuts, turmeric and ginger. Fry in the oil with the lemongrass and leaves for 8 minutes.', 'Add the coconut milk, tamarind and salt. Simmer for 10 minutes, stirring.'],
    finish: ['Strain the bag juices into the sauce and simmer for 2 minutes.', 'Lay the fish in bowls and pour over the sauce.'],
    ways: {
      stove: {
        time: '8 min', total: '45 min',
        steps: ['Pat the fillets dry and salt them.', 'd1', 'd2', 'Lay the fish in the sauce, cover and simmer gently for 7 to 8 minutes without stirring, until it flakes and the centre reads 63 °C.', 'f2'],
      },
    },
    tip: 'Keep the coconut milk at a gentle simmer so it does not split.',
    sauces: ['sambal-ijo'],
  },
];
