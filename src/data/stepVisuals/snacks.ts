import type { StepVisual } from "../../utils/stepScenes";
import {
  C, add, board, bowl, blender, chill, deepFry, grill, inPan, onions, pan, pot, serve, smallPan, step, tawa, temper,
} from "./kit";

/** Flour, a pinch of something, liquids: the start of most doughs */
const mixDough = (flours: string[], liquids: string[], dough: string, seconds = 7) =>
  bowl({
    seconds,
    powders: flours.map((color, i) => ({ color, at: 0.3 + i * 0.8, stay: true })),
    pours: liquids.map((color, i) => ({ color, at: 0.5 + flours.length * 0.8 + i * 2.1 })),
    turns: { color: dough, from: seconds - 3, to: seconds - 0.8 },
  });

/** A dry pan of besan, stirred until it smells nutty */
const toastBesan = (seconds: number) =>
  pan({ seconds, powders: [{ color: C.besan, at: 0.3, stay: true }], turns: { color: "#d9a84a", from: 1.4, to: seconds - 1.5 }, stir: { from: 1.8, to: seconds - 0.4 } });

export const snacks: Record<string, StepVisual[]> = {
  "garlic-naan": [
    step("Mix the flour, yeast, sugar and salt, add yogurt, water and oil, and knead until soft", mixDough([C.flour, "#c9a46a"], [C.yogurt, C.water], C.dough), board({ action: "knead", color: C.dough, seconds: 5 })),
    step("Cover and leave somewhere warm until doubled", board({ action: "rest", color: C.dough, seconds: 7, timer: true })),
    step("Divide into balls and roll each into an oval", board({ action: "shape", item: "doughBall", count: 4, seconds: 4 }), board({ action: "roll", color: C.dough, seconds: 4 })),
    step("Cook in a very hot skillet until bubbles form, then flip, cover and finish", tawa({ bread: "naan", seconds: 9, spots: 1, flip: 5 })),
    step("Brush the hot naan with garlic and coriander butter", tawa({ bread: "naan", seconds: 6, spots: -2, brush: { at: 0.5, color: C.ghee } })),
  ],

  "roti": [
    step("Mix the flour and salt, add the water and oil, and knead to a soft dough", mixDough([C.wheat, C.salt], [C.water, C.oil], C.wheat), board({ action: "knead", color: C.wheat, seconds: 5 })),
    step("Cover the dough and let it rest", board({ action: "rest", color: C.wheat, seconds: 7, timer: true })),
    step("Divide into balls and roll each into a thin, even circle", board({ action: "shape", item: "doughBall", count: 5, seconds: 4 }), board({ action: "roll", color: C.wheat, seconds: 5 })),
    step("Cook on a hot tawa until small bubbles appear, then flip until brown spots form", tawa({ bread: "roti", seconds: 8, spots: 1.5, flip: 4.2 })),
    step("Puff it over an open flame or press with a cloth, then stack", tawa({ bread: "roti", seconds: 6, spots: -2, puff: 1 }), serve({ dish: "stack", seconds: 5 })),
  ],

  "aloo-paratha": [
    step("Boil the potatoes until tender, then peel and cool them", pot({ seconds: 7, contents: C.water, drops: add("potato", 0.3, 4, { gap: 0.3 }), bubbles: true, timer: true })),
    step("Knead the flour with salt and water to a soft dough, then rest", board({ action: "knead", color: C.wheat, seconds: 5 }), board({ action: "rest", color: C.wheat, seconds: 4, timer: true })),
    step("Mash the potatoes smooth and mix in the chillies, ginger, spices and coriander", bowl({ seconds: 9, drops: [...add("potato", 0.3, 5), ...add("greenChilli", 1.6, 1, { slot: 6 }), ...add("ginger", 2, 1, { slot: 7 }), ...add("coriander", 4.4, 3, { slot: 8 })], powders: [{ color: C.cumin, at: 2.4 }, { color: C.amchur, at: 3.1 }, { color: C.garam, at: 3.8 }], mash: { from: 5, to: 8.6 }, turns: { color: C.potatoMash, from: 5.2, to: 7.6 } })),
    step("Fill a small round of dough, gather the edges to seal, then roll out gently", board({ action: "fill", color: C.potatoMash, seconds: 5 }), board({ action: "roll", color: C.wheat, seconds: 4 })),
    step("Cook on a hot tawa, then spread with ghee until golden and crisp", tawa({ bread: "paratha", seconds: 10, spots: 1, flip: 3.6, brush: { at: 5.6, color: C.ghee } })),
  ],

  "paneer-tikka": [
    step("Toast the besan in a dry pan until it smells nutty", toastBesan(7)),
    step("Whisk it with yogurt, ginger-garlic, lemon, spices, oil and salt", bowl({ seconds: 8, contents: C.yogurt, powders: [{ color: "#d9a84a", at: 0.3 }, { color: C.kashmiri, at: 1.1 }, { color: C.garam, at: 1.9 }], drops: [...add("paste", 2.6, 1, { then: "sink" }), ...add("lemon", 3.2, 1, { then: "sink", slot: 2 })], turns: { color: "#f0a04a", from: 4, to: 6 }, stir: { from: 4, to: 7.6, tool: "whisk" } })),
    step("Fold in the paneer, peppers and onion and leave to marinate", bowl({ seconds: 8, contents: "#f0a04a", drops: [...add("paneer", 0.3, 4), ...add("pepper", 1.2, 2, { slot: 4 }), ...add("onionPetal", 1.7, 2, { slot: 6 })], coats: { from: 3, to: 5 }, stir: { from: 3, to: 6 }, timer: true })),
    step("Thread onto skewers, soaking wooden ones in water first", board({ action: "skewer", items: ["paneerCoated", "pepper", "onionPetal", "paneerCoated", "pepperRed"], count: 5, seconds: 7 })),
    step("Grill on high, turning, until charred at the edges", grill({ mode: "grill", seconds: 8, items: ["paneerCoated", "pepper", "paneerCoated", "pepperRed", "paneerCoated"], browns: { from: 1.6, to: 5 }, flip: 4.2 })),
    step("Sprinkle with chaat masala and serve hot", serve({ dish: "plate", seconds: 6, items: ["paneerGrilled", "pepper", "paneerGrilled", "onionPetal", "paneerGrilled", "lemon"], dips: [C.chutney] })),
  ],

  "seekh-kebab": [
    step("Toast the besan in a dry pan for 2 minutes", toastBesan(6)),
    step("Combine everything except the oil with salt and knead until sticky", bowl({ seconds: 9, drops: [...add("mince", 0.3, 4), ...add("onion", 1.2, 2, { slot: 4 }), ...add("greenChilli", 1.7, 2, { slot: 6 }), ...add("coriander", 2.2, 3, { slot: 8 })], powders: [{ color: "#d9a84a", at: 2.8 }, { color: C.garam, at: 3.6 }, { color: C.chilli, at: 4.4 }], mash: { from: 5.4, to: 8.6 }, turns: { color: "#b8545a", from: 5.6, to: 8 } })),
    step("Chill the mixture so it firms up", chill({ seconds: 6, color: "#b8545a", items: ["mince", "mince"], timer: true })),
    step("With wet hands, press the meat around skewers in long, even sausages", board({ action: "skewer", items: ["kebab"], count: 3, seconds: 6 })),
    step(
      "Brush with oil and grill, turning, until browned and cooked through",
      grill({ mode: "grill", seconds: 8, items: ["kebab", "kebab", "kebab"], browns: { from: 1.5, to: 6 }, flip: 4 }),
      serve({ dish: "plate", seconds: 4, items: ["kebabCooked", "onionPetal", "lemon"], dips: [C.chutney] }),
    ),
  ],

  "onion-pakora": [
    step("Toss the sliced onions with salt and leave them to release water", bowl({ seconds: 7, drops: add("onionPetal", 0.3, 8, { gap: 0.15 }), powders: [{ color: C.salt, at: 2.2 }], timer: true })),
    step("Mix in the flours, chilli, spices and coriander with just a splash of water", bowl({ seconds: 9, drops: [...inPan("onionPetal", 8), ...add("greenChilli", 3, 1, { slot: 9 }), ...add("coriander", 3.4, 2, { slot: 10 })], powders: [{ color: C.besan, at: 0.3, stay: true }, { color: C.flour, at: 1.1, stay: true }, { color: C.chilli, at: 1.9 }, { color: C.turmeric, at: 2.6 }], pours: [{ color: C.water, at: 4 }], turns: { color: C.besanBatter, from: 5.4, to: 7.2 }, stir: { from: 5.8, to: 8.6 } })),
    step("Heat the oil to 175°C / 350°F: a drop of batter should sizzle and rise", pan({ seconds: 6, contents: C.oil, drops: add("pakora", 2.6, 1, { slot: 1, size: 0.5 }), browns: { from: 3.4, to: 5 }, sizzle: true })),
    step("Drop in small, loose clusters and fry in batches until deep golden", deepFry("pakora", { count: 6, seconds: 9 })),
    step("Drain on a rack and serve at once", serve({ dish: "plate", seconds: 5, items: ["pakoraFried", "pakoraFried", "pakoraFried", "pakoraFried", "pakoraFried"], dips: [C.chutney, C.tamarind] })),
  ],

  "aloo-tikki": [
    step("Mash the cold potatoes and mix in the peas, cornflour, spices and coriander", bowl({ seconds: 9, drops: [...add("potato", 0.3, 5), ...add("pea", 1.4, 5, { slot: 5, gap: 0.1 })], powders: [{ color: C.flour, at: 2.6 }, { color: C.cuminPowder, at: 3.3 }, { color: C.chaat, at: 4 }], mash: { from: 4.8, to: 8.6 }, turns: { color: C.potatoMash, from: 5, to: 7.6 } })),
    step("Shape into patties and chill", board({ action: "shape", item: "tikki", count: 5, seconds: 5 }), chill({ seconds: 4, color: C.potatoMash, items: ["tikki", "tikki", "tikki"], timer: true })),
    step("Fry the patties without moving them until deep golden, about 5 minutes a side", tawa({ bread: "tikki", seconds: 10, oil: 0.3, spots: 1.5, flip: 5.4, timer: true })),
    step("Repeat with the rest of the oil and patties", tawa({ bread: "tikki", seconds: 8, oil: 0.3, spots: 1.2, flip: 4.4 })),
    step("Serve hot with chutneys", serve({ dish: "plate", seconds: 5, items: ["tikkiFried", "tikkiFried", "tikkiFried"], dips: [C.chutney, C.tamarind] })),
  ],

  "chicken-65": [
    step("Mix the chicken with yogurt, ginger-garlic, chilli, pepper and salt, then marinate", bowl({ seconds: 8, timer: true, drops: add("chicken", 0.3, 5), pours: [{ color: C.yogurt, at: 1.6 }], powders: [{ color: C.kashmiri, at: 3.4 }, { color: C.pepper, at: 4.2 }], coats: { from: 4.8, to: 6.5 }, stir: { from: 4.6, to: 7.6 } })),
    step("Stir in the cornflour and rice flour until the chicken is coated", bowl({ seconds: 7, drops: inPan("chickenCoated", 5), powders: [{ color: C.flour, at: 0.3, stay: true }, { color: C.flour, at: 1.1, stay: true }], stir: { from: 2.4, to: 6.6 } })),
    step("Fry in batches until crisp and cooked through", deepFry("chickenCoated", { count: 5, seconds: 9 })),
    step("Crackle the curry leaves, garlic and green chillies in a little oil", temper({ vessel: "kadai", seeds: [], then: ["curryLeaf", "garlic", "greenChilli"] })),
    step(
      "Toss in the chicken, add the lemon juice and serve straight away",
      pan({ seconds: 7, contents: C.oil, drops: [...inPan("curryLeaf", 2, 5), ...inPan("greenChilli", 2, 7), ...add("chickenCooked", 0.3, 5), ...add("lemon", 4.6, 1, { then: "sink", slot: 9 })], stir: { from: 2, to: 4.4 } }),
      serve({ dish: "plate", seconds: 4, items: ["chickenCooked", "chickenCooked", "curryLeaf", "chickenCooked", "chickenCooked", "lemon"] }),
    ),
  ],

  "vada-pav": [
    step("Pop the mustard seeds, then add curry leaves, garlic, chillies and turmeric", smallPan({ seconds: 8, contents: C.oil, seeds: [{ color: C.mustard, at: 0.3, pop: true }], drops: [...add("curryLeaf", 1.4, 2, { slot: 1 }), ...add("garlic", 2, 2, { slot: 3 }), ...add("greenChilli", 2.6, 2, { slot: 5 })], powders: [{ color: C.turmeric, at: 3.8 }], sizzle: true })),
    step("Mix into the mashed potatoes with salt and shape eight balls", bowl({ seconds: 6, drops: add("potato", 0.3, 5), pours: [{ color: C.oil, at: 1.4 }], mash: { from: 3, to: 5.6 }, turns: { color: C.potatoMash, from: 3, to: 5 } }), board({ action: "shape", item: "bonda", count: 5, seconds: 5 })),
    step("Whisk the besan, turmeric, soda and water into a thick, smooth batter", bowl({ seconds: 8, powders: [{ color: C.besan, at: 0.3, stay: true }, { color: C.turmeric, at: 1.1 }], pours: [{ color: C.water, at: 2 }], turns: { color: C.besanBatter, from: 3, to: 5 }, stir: { from: 3.8, to: 7.6, tool: "whisk" } })),
    step("Dip the balls in the batter and fry in batches until golden", bowl({ seconds: 4, contents: C.besanBatter, drops: add("bonda", 0.3, 3, { then: "sink" }) }), deepFry("bonda", { count: 5, seconds: 8 })),
    step("Split the pav, spread the chutneys, add a hot vada and press lightly", serve({ dish: "plate", seconds: 6, items: ["pav", "bondaFried", "pav"], dips: [C.chutney, "#b8401a"] })),
  ],

  "misal-pav": [
    step("Boil the sprouts with turmeric and salt until tender, keeping the liquid", pot({ seconds: 8, contents: C.water, drops: add("sprout", 0.3, 10, { gap: 0.12 }), powders: [{ color: C.turmeric, at: 2.6 }, { color: C.salt, at: 3.3 }], turns: { color: "#e8d08a", from: 4, to: 6 }, bubbles: true })),
    step(
      "Brown the onions and coconut, cook the ginger-garlic and tomatoes, then blend",
      pan({ seconds: 9, contents: C.oil, drops: [...add("onion", 0.3, 4), ...add("coconut", 1.2, 3, { slot: 4 }), ...add("paste", 3.2, 1, { then: "sink", slot: 7 }), ...add("tomato", 3.8, 3, { then: "sink", slot: 8 })], browns: { from: 2, to: 4.5 }, turns: { color: C.masala, from: 5, to: 7.5 }, stir: { from: 2.4, to: 8.6 } }),
      blender({ seconds: 4, chunks: ["#c98a3c", "#fffdf6", "#dc3b26", "#d9954a", "#dc3b26"], color: "#a8401a" }),
    ),
    step("Pop the mustard seeds with curry leaves, add the paste and spices, and fry until the oil separates", pan({ seconds: 10, contents: C.oil, seeds: [{ color: C.mustard, at: 0.3, pop: true }], drops: add("curryLeaf", 1.4, 3, { slot: 5 }), pours: [{ color: "#a8401a", at: 2.8, fills: true }], powders: [{ color: "#7a3a1a", at: 4.8 }, { color: C.chilli, at: 5.6 }], turns: { color: C.misal, from: 6.2, to: 8 }, stir: { from: 6.4, to: 9.6 }, oilFrom: 7.4 })),
    step("Add the sprouts with their liquid and salt and simmer", pan({ seconds: 8, contents: C.misal, drops: add("sprout", 0.3, 10, { gap: 0.1 }), pours: [{ color: "#e8d08a", at: 1.8 }], bubbles: true, oilFrom: 4 })),
    step("Ladle into bowls, top with farsan, raw onion and lemon, and serve with pav", serve({ seconds: 6, gravy: C.misal, items: ["farsan", "onionPetal", "farsan", "onionPetal", "farsan"], garnish: C.herb, side: "pav" })),
  ],

  "poha": [
    step("Rinse the poha for a few seconds, drain, then toss with sugar and salt", bowl({ seconds: 8, powders: [{ color: "#fbf3dc", at: 0.3, stay: true }, { color: C.sugar, at: 3.6 }, { color: C.salt, at: 4.3 }], pours: [{ color: C.water, at: 1.2 }], turns: { color: "#f6ecd0", from: 1.6, to: 3 }, stir: { from: 5.4, to: 7.7 } })),
    step("Fry the peanuts until golden, then lift them out", pan({ seconds: 8, contents: C.oil, drops: add("peanut", 0.3, 8, { gap: 0.12 }), browns: { from: 2.4, to: 5.5 }, sizzle: true, stir: { from: 3, to: 7.6 } })),
    step("Pop the mustard seeds, then add curry leaves, chillies and onions and soften", onions({ seeds: [C.mustard], whole: ["curryLeaf", "greenChilli"], seconds: 9 })),
    step("Stir in the turmeric and poha, cover and steam on low", pan({ seconds: 9, contents: C.onionGold, powders: [{ color: C.turmeric, at: 0.3 }, { color: "#fbf3dc", at: 1.2, stay: true }], turns: { color: C.poha, from: 2.4, to: 4.4 }, stir: { from: 2.6, to: 5 }, lid: { at: 5.6 } })),
    step(
      "Add the lemon juice, peanuts and fresh coriander",
      pan({ seconds: 7, contents: C.poha, drops: [...add("lemon", 0.3, 1, { then: "sink", slot: 5 }), ...add("peanutGold", 1.2, 5, { gap: 0.15 }), ...add("coriander", 2.6, 5, { gap: 0.12, slot: 5 })], stir: { from: 4.4, to: 6.6 } }),
      serve({ dish: "plate", seconds: 4, mound: C.poha, items: ["peanutGold", "coriander", "lemon"] }),
    ),
  ],

  "upma": [
    step("Dry-roast the semolina until fragrant but not brown, then set aside", pan({ seconds: 7, powders: [{ color: C.semolina, at: 0.3, stay: true }], turns: { color: C.semolina, from: 1, to: 2 }, stir: { from: 2.2, to: 6.6 } })),
    step("Pop the mustard seeds, then fry the urad dal and cashews until golden", pan({ seconds: 8, contents: C.oil, seeds: [{ color: C.mustard, at: 0.3, pop: true }, { color: C.uradDal, at: 1.2, size: 2.4 }], drops: add("cashew", 2, 4, { slot: 4 }), sizzle: true, stir: { from: 4, to: 7.6 } })),
    step("Add curry leaves, onion, chillies, ginger and vegetables and cook until soft", pan({ seconds: 9, contents: C.oil, drops: [...add("curryLeaf", 0.3, 2, { slot: 5 }), ...add("onion", 0.9, 3), ...add("greenChilli", 1.8, 1, { slot: 7 }), ...add("vegetables", 2.4, 3, { slot: 8 })], browns: { from: 4, to: 6.5 }, stir: { from: 4, to: 8.6 } })),
    step("Pour in the hot water with salt and bring to the boil", pan({ seconds: 7, contents: C.oil, drops: inPan("vegetables", 3, 8), pours: [{ color: C.water, at: 0.3, fills: true }], powders: [{ color: C.salt, at: 2.4 }], bubbles: true })),
    step(
      "Pour in the semolina slowly, stirring, then cover, steam and fluff with lemon",
      pan({ seconds: 10, contents: C.water, powders: [{ color: C.semolina, at: 0.3, stay: true }], turns: { color: C.upma, from: 1, to: 3 }, stir: { from: 0.6, to: 4 }, lid: { at: 4.6, off: 7 }, drops: add("lemon", 7.8, 1, { then: "sink" }) }),
      serve({ dish: "plate", seconds: 4, mound: C.upma, items: ["cashew", "curryLeaf", "vegetables"] }),
    ),
  ],

  "medu-vada": [
    step("Soak the urad dal for 4 hours, then drain well", bowl({ seconds: 7, contents: C.water, powders: [{ color: C.uradDal, at: 0.3, stay: true }], timer: true })),
    step("Grind to a thick, fluffy batter with a little ice water", blender({ seconds: 6, chunks: ["#f3ead2", "#ffffff", "#f3ead2", "#e9f4f8", "#f3ead2"], color: C.batter })),
    step("Beat the batter until a drop floats, then mix in rice flour, spices and herbs", bowl({ seconds: 9, contents: C.batter, stir: { from: 0.3, to: 3.6, tool: "whisk" }, powders: [{ color: C.flour, at: 4 }, { color: C.peppercorn, at: 4.8 }], drops: [...add("curryLeaf", 5.6, 2, { slot: 5 }), ...add("greenChilli", 6.2, 1, { slot: 7 })] })),
    step("Shape a ring with wet hands and slide it into the hot oil", board({ action: "shape", item: "vada", count: 4, seconds: 5 }), pan({ seconds: 5, contents: C.oil, drops: add("vada", 0.3, 2, { gap: 0.6 }), sizzle: true })),
    step("Fry in batches, turning, until golden and crisp", deepFry("vada", { count: 4, seconds: 9 }), serve({ dish: "plate", seconds: 4, items: ["vadaFried", "vadaFried", "vadaFried"], dips: [C.coconut, C.sambar] })),
  ],

  "lemon-rice": [
    step("Break up the cooled rice with a fork", bowl({ seconds: 7, contents: C.rice, drops: inPan("rice", 12), stir: { from: 0.5, to: 6.4, tool: "fork" } })),
    step("Fry the peanuts and chana dal over medium heat until golden", pan({ seconds: 8, contents: C.oil, drops: add("peanut", 0.3, 6, { gap: 0.15 }), seeds: [{ color: C.chanaDal, at: 1.4, size: 2.6 }], browns: { from: 2.6, to: 5.6 }, stir: { from: 3, to: 7.6 } })),
    step("Add the mustard seeds; when they pop, add the chillies, ginger and curry leaves", pan({ seconds: 8, contents: C.oil, drops: [...inPan("peanutGold", 6), ...add("redChilli", 1.8, 1, { slot: 6 }), ...add("greenChilli", 2.2, 1, { slot: 7 }), ...add("ginger", 2.6, 1, { slot: 8 }), ...add("curryLeaf", 3, 3, { slot: 9 })], seeds: [{ color: C.mustard, at: 0.3, pop: true }], sizzle: true })),
    step("Stir in turmeric and salt, take the pan off the heat and add the lemon juice", pan({ seconds: 8, contents: C.oil, drops: [...inPan("peanutGold", 6), ...inPan("curryLeaf", 3, 9), ...add("lemon", 3.6, 2, { then: "sink", slot: 2 })], powders: [{ color: C.turmeric, at: 0.3 }, { color: C.salt, at: 1.2 }], turns: { color: "#f0b020", from: 1.6, to: 3 }, stir: { from: 5, to: 7.6 } })),
    step(
      "Add the rice and toss gently over low heat until hot",
      pan({ seconds: 8, contents: "#f0b020", drops: [...inPan("peanutGold", 6), ...add("rice", 0.3, 10, { gap: 0.1, slot: 2 })], turns: { color: C.lemonRice, from: 1.4, to: 3.6 }, stir: { from: 2, to: 7.6 } }),
      serve({ dish: "plate", seconds: 4, mound: C.lemonRice, items: ["peanutGold", "curryLeaf", "peanutGold"] }),
    ),
  ],

  "rasam": [
    step("Coarsely crush the peppercorns, cumin and garlic", board({ action: "pound", color: "#6b5a4a", seconds: 6 })),
    step("Simmer the tomatoes, tamarind, turmeric and salt in water until the raw smell goes", pot({ seconds: 9, contents: C.water, drops: [...add("tomato", 0.3, 3), ...add("tamarind", 1.2, 1, { then: "sink", slot: 4 })], powders: [{ color: C.turmeric, at: 2 }, { color: C.salt, at: 2.8 }], turns: { color: "#e07a4a", from: 3.6, to: 6.4 }, bubbles: true })),
    step("Add the crushed spices and dal; heat until frothy, then turn off before it boils", pot({ seconds: 8, contents: "#e07a4a", drops: inPan("tomato", 3), powders: [{ color: "#6b5a4a", at: 0.3 }], pours: [{ color: C.dal, at: 1.4 }], turns: { color: C.rasam, from: 2.6, to: 4.6 }, bubbles: true })),
    step("Pop the mustard seeds with dried chillies and curry leaves, and pour over", temper({ seeds: [C.mustard], then: ["redChilli", "curryLeaf"] }), { scene: "pan", vessel: "pot", seconds: 5, contents: C.rasam, pours: [{ color: C.oil, at: 0.4, from: "tadka", seeds: C.mustard }], bubbles: true }),
    step("Top with fresh coriander", pot({ seconds: 5, contents: C.rasam, drops: add("coriander", 0.4, 6, { gap: 0.15, slot: 2 }), bubbles: true }), serve({ seconds: 4, gravy: C.rasam, garnish: C.herb, side: "rice" })),
  ],

  "dhokla": [
    step("Grease the tin and bring the water to a boil in the steamer", pot({ seconds: 6, contents: C.water, bubbles: true })),
    step("Whisk the besan, yogurt, ginger, sugar and salt with water until smooth, then rest", bowl({ seconds: 8, powders: [{ color: C.besan, at: 0.3, stay: true }, { color: C.sugar, at: 1.1 }], pours: [{ color: C.yogurt, at: 1.8 }, { color: C.water, at: 3.8 }], turns: { color: C.besanBatter, from: 4, to: 6 }, stir: { from: 5.8, to: 7.7, tool: "whisk" } })),
    step(
      "Stir in the lemon juice and soda, and pour into the tin as it froths",
      bowl({ seconds: 5, contents: C.besanBatter, drops: add("lemon", 0.3, 1, { then: "sink" }), powders: [{ color: "#ffffff", at: 1.2 }], bubbles: true, stir: { from: 2.4, to: 4.6, tool: "whisk" } }),
      { scene: "steamer", holds: "dhokla", batter: C.besanBatter, seconds: 4, fill: 0.4, close: 2.6 },
    ),
    step("Steam on high until a toothpick comes out clean, then cool and cut into squares", { scene: "steamer", holds: "dhokla", batter: C.besanBatter, seconds: 6, fill: -3, close: -3, open: 4.2 }, board({ action: "cut", pattern: "squares", color: "#f2cf4a", seconds: 5 })),
    step("Pop the mustard seeds with curry leaves, chillies, sugar and water, and pour over", temper({ seeds: [C.mustard], then: ["curryLeaf", "greenChilli"] })),
    step("Scatter with fresh coriander", serve({ dish: "plate", seconds: 5, items: ["dhokla", "dhokla", "dhokla", "dhokla", "dhokla"], garnish: C.herb, dips: [C.chutney] })),
  ],

  "thepla": [
    step("Mix the flours, fenugreek, yogurt, ginger, chilli, spices, sesame, sugar, salt and oil", bowl({ seconds: 9, powders: [{ color: C.wheat, at: 0.3, stay: true }, { color: C.besan, at: 1.1, stay: true }, { color: C.turmeric, at: 1.9 }, { color: C.sesame, at: 2.6, stay: true }], drops: add("coriander", 3.4, 4, { size: 0.7, slot: 2 }), pours: [{ color: C.yogurt, at: 4.6 }], turns: { color: "#d9cf8a", from: 6.8, to: 8.4 }, stir: { from: 6.6, to: 8.6 } })),
    step("Knead to a soft dough and rest for 10 minutes", board({ action: "knead", color: "#d9cf8a", seconds: 5 }), board({ action: "rest", color: "#d9cf8a", seconds: 4, timer: true })),
    step("Divide into balls and roll each into a thin circle", board({ action: "shape", item: "doughBall", count: 5, seconds: 4 }), board({ action: "roll", color: "#d9cf8a", seconds: 5 })),
    step("Cook on a hot tawa, drizzling a little oil, until brown spots appear", tawa({ bread: "thepla", seconds: 9, spots: 1, oil: 3, flip: 5 })),
    step("Stack in a towel to keep them soft", serve({ dish: "stack", seconds: 6 })),
  ],

  "khandvi": [
    step("Lightly grease the backs of two large trays", board({ action: "spread", color: "#e9d9a0", seconds: 6 })),
    step("Whisk the besan, yogurt, ginger, turmeric and water until smooth, then strain", bowl({ seconds: 8, contents: C.yogurt, powders: [{ color: C.besan, at: 0.3 }, { color: C.turmeric, at: 1.1 }], pours: [{ color: C.water, at: 1.9 }], turns: { color: C.besanBatter, from: 3.8, to: 5.6 }, stir: { from: 4, to: 7.6, tool: "whisk" } })),
    step("Cook over low heat, whisking all the time, until thick and glossy", pan({ seconds: 9, contents: C.besanBatter, stir: { from: 0.3, to: 8.6, tool: "whisk" }, turns: { color: "#f0c840", from: 3, to: 7 }, bubbles: true })),
    step("Test a little on a tray, then spread the rest very thinly while hot", board({ action: "spread", color: "#f0c840", seconds: 7 })),
    step("Cool, cut into strips and roll them up", board({ action: "cut", pattern: "rolls", color: "#f0c840", seconds: 7 })),
    step("Spoon over the mustard-sesame tempering and top with coconut and coriander", temper({ seeds: [C.mustard, C.sesame], then: ["curryLeaf", "greenChilli"] }), serve({ dish: "plate", seconds: 5, items: ["khandvi", "khandvi", "khandvi", "khandvi", "khandvi", "khandvi"], garnish: C.herb })),
  ],
};
