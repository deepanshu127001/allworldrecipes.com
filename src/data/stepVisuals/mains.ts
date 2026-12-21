import type { StepVisual } from "../../utils/stepScenes";
import {
  C, add, blender, board, bowl, chill, cooker, garnish, gingerGarlic, grill, inPan, masala, onions,
  pan, pot, pourTadka, serve, step, temper, deepFry,
} from "./kit";

const marinateChicken = (caption: string, powders: string[], o: { lemon?: boolean; item?: "chicken" | "drumstick" } = {}) =>
  step(
    caption,
    bowl({
      seconds: 8,
      timer: true,
      drops: [...add(o.item ?? "chicken", 0.3, o.item === "drumstick" ? 3 : 5), ...(o.lemon ? add("lemon", 1.2, 1, { slot: 6, then: "sink" }) : [])],
      pours: [{ color: C.yogurt, at: 1.6 }],
      powders: powders.map((color, i) => ({ color, at: 3.4 + i * 0.8 })),
      coats: { from: 4.8, to: 6.5 },
      stir: { from: 4.6, to: 7.6 },
    }),
  );

export const mains: Record<string, StepVisual[]> = {
  "butter-chicken": [
    marinateChicken("Coat the chicken in spiced yogurt and leave it to marinate", [C.kashmiri, C.garam]),
    step("Grill the chicken until charred in spots", grill({ mode: "grill", seconds: 8, items: ["chickenCoated", "chickenCoated", "chickenCoated", "chickenCoated"], browns: { from: 1.6, to: 5 }, flip: 4.2 })),
    step("Melt the butter and cook the ginger-garlic paste", pan({ seconds: 7, drops: [{ item: "butter", at: 0.3, x: 160, then: "melt" }, ...add("paste", 2.6, 2, { then: "sink" })], turns: { color: C.gingerGarlic, from: 3.6, to: 5.3 }, stir: { from: 3.8, to: 6.7 } })),
    step("Cook the tomatoes and chilli down until the oil shows", masala({ base: C.gingerGarlic, tomato: "puree", powders: [C.kashmiri], result: C.makhani })),
    step("Blend the sauce smooth, then strain it back into the pan", blender({ seconds: 6, chunks: ["#dc3b26", "#e2682f", "#f7cf52", "#dc3b26", "#e2b65a", "#dc3b26"], color: C.makhani })),
    step(
      "Add chicken, cream and butter, simmer, then crush in kasuri methi",
      pan({ seconds: 9, contents: C.makhani, bubbles: true, drops: [...add("chickenCooked", 0.3, 5), { item: "butter", at: 2, x: 200, y: 104, then: "melt" }], pours: [{ color: C.cream, at: 3.2, swirl: true }], turns: { color: "#e27a3f", from: 4, to: 6 }, crush: { color: C.kasuri, from: 5.6, to: 8.6 } }),
      serve({ seconds: 4, gravy: "#e27a3f", items: ["chickenCooked", "chickenCooked", "chickenCooked", "chickenCooked", "chickenCooked"], garnish: C.herb, side: "naan" }),
    ),
  ],

  "dal-tadka": [
    step("Pressure cook the washed dal with turmeric until soft", pot({ seconds: 5, contents: C.water, powders: [{ color: C.dal, at: 0.3, stay: true }, { color: C.turmeric, at: 1.6 }], turns: { color: "#d9d0a0", from: 2.6, to: 4.4 } }), cooker({ seconds: 6, whistles: [1.2, 2.8, 4.4] })),
    step("Fry the onion golden, then cook the tomatoes until soft", onions({ fat: C.ghee, seconds: 7 }), masala({ base: C.onionGold, result: C.masala, oil: false, seconds: 6 })),
    step("Stir the onion-tomato masala into the dal and simmer", pot({ seconds: 8, contents: C.dal, pours: [{ color: C.masala, at: 0.4 }], turns: { color: "#e0a030", from: 2, to: 4 }, stir: { from: 2, to: 6 }, bubbles: true })),
    step("Heat ghee until smoking, sizzle cumin, then add garlic and dried chillies", temper({ fat: C.ghee, seeds: [C.cumin], then: ["garlic", "redChilli"] })),
    step("Pour the sizzling tadka over the dal and add coriander", pourTadka("#e0a030", { vessel: "pot", seeds: C.cumin }), garnish("#e0a030", { vessel: "pot" })),
  ],

  "palak-paneer": [
    step(
      "Blanch the spinach, cool it in ice water, then blend with green chilli",
      pot({ seconds: 5, contents: C.water, bubbles: true, drops: add("spinach", 0.3, 6, { then: "sink", gap: 0.25 }) }),
      blender({ seconds: 4, chunks: ["#3f8a32", "#2f6b26", "#3f9a2f", "#3f8a32", "#4fa84a", "#3f8a32"], color: C.palak }),
    ),
    step("Splutter the cumin, then soften the onion", onions({ seeds: [C.cumin], seconds: 8 })),
    step("Add the ginger-garlic paste and cook until fragrant", gingerGarlic(C.onionGold)),
    step("Simmer the spinach purée with salt and garam masala", pan({ seconds: 8, contents: C.onionGold, pours: [{ color: C.palak, at: 0.3, fills: true }], powders: [{ color: C.salt, at: 2.6 }, { color: C.garam, at: 3.5 }], stir: { from: 4.6, to: 7.6 }, bubbles: true })),
    step(
      "Fold in the paneer and cream and simmer gently",
      pan({ seconds: 8, contents: C.palak, drops: add("paneer", 0.3, 6), pours: [{ color: C.cream, at: 2.8, swirl: true }], turns: { color: "#5f9a42", from: 4, to: 6 }, bubbles: true }),
      serve({ seconds: 4, gravy: "#5f9a42", items: ["paneer", "paneer", "paneer", "paneer", "paneer"], side: "naan" }),
    ),
  ],

  "chicken-biryani": [
    step(
      "Soak saffron in warm milk, then fry sliced onions until deep golden",
      bowl({ seconds: 4, contents: C.milk, powders: [{ color: C.saffron, at: 0.4, stay: true }], turns: { color: "#f6c46a", from: 1.4, to: 3.4 } }),
      onions({ to: C.onionBrown, count: 6, seconds: 8 }),
    ),
    marinateChicken("Marinate the chicken with yogurt, biryani masala and ginger-garlic", ["#8a3a1a", C.gingerGarlic]),
    step("Boil the rice with whole spices until 70% cooked, then drain", pot({ seconds: 8, contents: C.water, bubbles: true, drops: [...add("bayLeaf", 0.3, 1, { slot: 5 }), ...add("cardamom", 0.6, 2, { slot: 6 }), ...add("clove", 1, 2, { slot: 8 }), ...add("rice", 1.8, 10, { gap: 0.1 })], powders: [{ color: C.salt, at: 4.4 }] })),
    step("Spread the marinated chicken across the base of a heavy pot", pot({ seconds: 6, drops: add("chickenCoated", 0.3, 8, { gap: 0.3 }) })),
    step(
      "Layer the rice, then add fried onions, herbs, saffron milk and ghee",
      pot({ seconds: 9, contents: C.curry, drops: [...add("rice", 0.3, 10, { gap: 0.12 }), ...add("onionGold", 2.4, 4, { slot: 2 }), ...add("mint", 3.4, 3, { slot: 6 }), ...add("coriander", 4, 3, { slot: 9 })], turns: { color: C.rice, from: 0.8, to: 2.2 }, pours: [{ color: "#f6c46a", at: 5, swirl: true }, { color: C.ghee, at: 7 }] }),
    ),
    step(
      "Seal the pot, cook on dum, then rest before opening",
      pot({ seconds: 8, contents: "#f3d9a0", drops: inPan("mint", 3, 6), lid: { at: 0.4, off: 6 }, timer: true }),
      serve({ dish: "plate", seconds: 4, mound: "#f3d9a0", items: ["chickenCooked", "onionGold", "mint"] }),
    ),
  ],

  "masala-dosa": [
    step(
      "Boil the potatoes until tender, then peel and crush them",
      pot({ seconds: 5, contents: C.water, bubbles: true, drops: add("potato", 0.3, 4) }),
      bowl({ seconds: 5, drops: add("potato", 0.2, 5), mash: { from: 1.2, to: 4.6 }, turns: { color: C.potatoMash, from: 1.6, to: 4 } }),
    ),
    step("Pop mustard seeds, add curry leaves and chilli, then soften the onion", pan({ seconds: 9, contents: C.oil, seeds: [{ color: C.mustard, at: 0.3, pop: true }], drops: [...add("curryLeaf", 1.6, 3, { slot: 5 }), ...add("greenChilli", 2.2, 2, { slot: 8 }), ...add("onion", 3, 4)], browns: { from: 5.5, to: 7.5 }, stir: { from: 5, to: 8.7 } })),
    step("Add turmeric and the crushed potato and stir to coat", pan({ seconds: 7, contents: C.onionGold, powders: [{ color: C.turmeric, at: 0.3 }], drops: add("potato", 1.4, 5, { slot: 2 }), turns: { color: C.potatoMash, from: 3, to: 5 }, stir: { from: 3, to: 6.7 } })),
    step("Grease the hot tawa, then spread a ladle of batter in a thin spiral", { scene: "tawa", bread: "dosa", seconds: 6, pour: 0.5, spots: 4 }),
    step("Drizzle oil round the edges and cook until golden and crisp", { scene: "tawa", bread: "dosa", seconds: 6, oil: 0.5, spots: 1.6 }),
    step("Spoon in the potato filling, fold the dosa and serve", { scene: "tawa", bread: "dosa", seconds: 7, spots: -2, fill: { at: 0.5, color: C.potatoMash }, fold: 2.8 }),
  ],

  "idli-sambhar": [
    step("Pressure cook the toor dal with turmeric, then mash it smooth", cooker({ seconds: 6, whistles: [1.2, 2.8, 4.4] }), pot({ seconds: 4, contents: C.dal, mash: { from: 0.4, to: 3.6 } })),
    step("Cook the vegetables with sambar powder and a little water", pot({ seconds: 8, contents: C.water, drops: [...add("drumstickVeg", 0.3, 2), ...add("vegetables", 0.8, 3, { slot: 2 }), ...add("tomato", 1.6, 1, { slot: 5 })], powders: [{ color: "#b8501f", at: 3 }], turns: { color: "#d9a060", from: 4, to: 6 }, bubbles: true })),
    step("Add the mashed dal and tamarind and simmer", pot({ seconds: 8, contents: "#d9a060", drops: [...inPan("drumstickVeg", 2), ...inPan("vegetables", 3, 2)], pours: [{ color: C.dal, at: 0.3 }, { color: C.tamarind, at: 2.6 }], turns: { color: C.sambar, from: 2, to: 5 }, bubbles: true })),
    step("Pop mustard seeds with curry leaves and chilli, then pour into the sambar", temper({ seeds: [C.mustard], then: ["curryLeaf", "redChilli"] }), pourTadka(C.sambar, { vessel: "pot", fat: C.oil })),
    step("Fill the greased moulds with batter and steam until set", { scene: "steamer", holds: "idli", batter: C.batter, seconds: 9, fill: 0.4, close: 3.2, open: 6.6 }),
    step("Rest, unmould and serve with sambar and coconut chutney", serve({ dish: "plate", seconds: 5, items: ["idli", "idli", "idli"], dips: [C.sambar, C.coconut] })),
  ],

  "chana-masala": [
    step("Splutter the cumin, then caramelise the onions until deep brown", onions({ seeds: [C.cumin], to: C.onionBrown, count: 6, seconds: 9 })),
    step("Stir in the ginger-garlic paste and chana masala until fragrant", pan({ seconds: 7, contents: C.onionBrown, drops: add("paste", 0.3, 2, { then: "sink" }), powders: [{ color: "#7a3a1a", at: 1.8 }], turns: { color: "#8a4a22", from: 2.6, to: 4.6 }, stir: { from: 2.6, to: 6.6 } })),
    step("Add the tomatoes and cook until the oil separates", masala({ base: "#8a4a22", tomato: "puree", result: "#9a3a1a" })),
    step("Add the chickpeas and water, cover and simmer", pan({ seconds: 9, contents: "#9a3a1a", drops: add("chickpea", 0.3, 10, { gap: 0.12 }), pours: [{ color: C.water, at: 2.2 }], turns: { color: C.chole, from: 3, to: 5 }, bubbles: true, lid: { at: 5.6 } })),
    step(
      "Stir in amchur, then finish with plenty of coriander",
      garnish(C.chole, { powders: [C.amchur], extra: inPan("chickpea", 10) }),
      serve({ seconds: 4, gravy: C.chole, items: ["chickpea", "chickpea", "chickpea", "chickpea", "chickpea"], garnish: C.herb, side: "rice" }),
    ),
  ],

  "aloo-gobi": [
    step("Cut the cauliflower and potato into even pieces and pat them dry", board({ action: "chop", item: "cauli", seconds: 6 })),
    step("Sizzle the cumin, then fry the potatoes until half-cooked and golden", pan({ seconds: 9, contents: C.oil, seeds: [{ color: C.cumin, at: 0.3 }], drops: add("potato", 1.3, 6, { gap: 0.2 }), browns: { from: 4, to: 7 }, stir: { from: 4.5, to: 8.6 }, sizzle: true })),
    step("Add the cauliflower, turmeric, spices and ginger and toss", pan({ seconds: 8, contents: C.oil, drops: [...inPan("potatoGold", 5), ...add("cauli", 0.3, 5, { slot: 5 })], powders: [{ color: C.turmeric, at: 2.4 }, { color: C.corianderPowder, at: 3.2 }], coats: { from: 4, to: 6 }, stir: { from: 4, to: 7.6 } })),
    step("Cover and cook on low, stirring once halfway", pan({ seconds: 8, contents: C.oil, drops: [...inPan("potatoGold", 5), ...inPan("cauliGold", 5, 5)], lid: { at: 0.4, off: 3.6 }, stir: { from: 4.4, to: 6.4 }, timer: true })),
    step("Add the tomatoes and cook uncovered until dry, then garnish", pan({ seconds: 8, contents: C.oil, drops: [...inPan("potatoGold", 5), ...inPan("cauliGold", 5, 5), ...add("tomato", 0.3, 3, { slot: 10, then: "sink" }), ...add("coriander", 4.6, 5, { gap: 0.15, slot: 2 })], stir: { from: 2, to: 4.3 } })),
  ],

  "matar-paneer": [
    step("Purée the tomatoes, then fry the onion in cumin until golden", blender({ seconds: 4, chunks: ["#dc3b26", "#e0442a", "#dc3b26", "#f58b75", "#dc3b26"], color: C.tomatoPuree }), onions({ seeds: [C.cumin], seconds: 8 })),
    step("Add ginger-garlic and the tomato purée with spices; cook until the oil separates", masala({ base: C.onionGold, tomato: "puree", powders: [C.cuminPowder, C.corianderPowder], result: C.masala })),
    step("Add the peas and water, cover and cook", pan({ seconds: 8, contents: C.masala, drops: add("pea", 0.3, 10, { gap: 0.1 }), pours: [{ color: C.water, at: 2 }], turns: { color: C.curry, from: 2.8, to: 4.6 }, bubbles: true, lid: { at: 5 } })),
    step("Add the paneer and garam masala and stir gently", pan({ seconds: 8, contents: C.curry, drops: [...inPan("pea", 6, 6), ...add("paneer", 0.3, 5)], powders: [{ color: C.garam, at: 2.2 }], stir: { from: 3.6, to: 7.6 }, bubbles: true })),
    step(
      "Season, add a little cream and garnish with coriander",
      pan({ seconds: 6, contents: C.curry, drops: [...inPan("paneer", 5), ...inPan("pea", 6, 6), ...add("coriander", 2.4, 5, { gap: 0.15, slot: 2 })], pours: [{ color: C.cream, at: 0.4, swirl: true }], bubbles: true }),
      serve({ seconds: 4, gravy: C.curry, items: ["paneer", "pea", "paneer", "pea", "paneer"], garnish: C.herb, side: "rice" }),
    ),
  ],

  "vegetable-samosas": [
    step(
      "Rub oil into the spiced flour, add cold water and knead a stiff dough, then rest",
      bowl({ seconds: 5, powders: [{ color: C.flour, at: 0.3, stay: true }, { color: C.ajwain, at: 1.1, stay: true }], pours: [{ color: C.oil, at: 2 }], turns: { color: C.dough, from: 3, to: 4.6 } }),
      board({ action: "knead", color: C.dough, seconds: 4 }),
      board({ action: "rest", color: C.dough, seconds: 4, timer: true }),
    ),
    step("Crush the boiled potatoes and mix with toasted cumin, peas and spices", bowl({ seconds: 9, drops: [...add("potato", 0.3, 5), ...add("pea", 1.6, 6, { slot: 5, gap: 0.1 }), ...add("coriander", 2.6, 2, { slot: 9 })], powders: [{ color: C.cumin, at: 3.2 }, { color: C.corianderPowder, at: 3.9 }, { color: C.amchur, at: 4.6 }], mash: { from: 5.4, to: 8.6 }, turns: { color: C.potatoMash, from: 5.6, to: 8 } })),
    step("Roll the dough thin, shape cones, fill them and seal the edges", board({ action: "roll", color: C.dough, seconds: 4 }), board({ action: "fill", color: C.potatoMash, becomes: "samosa", seconds: 5 })),
    step("Deep-fry slowly in batches, turning, until golden and crisp", deepFry("samosa", { count: 4, seconds: 10 })),
    step("Drain and serve with coriander and tamarind chutneys", serve({ dish: "plate", seconds: 5, items: ["samosaFried", "samosaFried", "samosaFried"], dips: [C.chutney, C.tamarind] })),
  ],

  "tandoori-chicken": [
    step("Score the chicken deeply so the marinade can get in", board({ action: "score", item: "drumstick", seconds: 5 })),
    step("Whisk yogurt, chilli, garam masala, ginger-garlic and lemon into a marinade", bowl({ seconds: 8, contents: C.yogurt, powders: [{ color: C.kashmiri, at: 0.3 }, { color: C.garam, at: 1.2 }], drops: [...add("paste", 2.1, 1, { then: "sink" }), ...add("lemon", 2.8, 1, { slot: 2, then: "sink" })], turns: { color: "#e0582e", from: 3.8, to: 6 }, stir: { from: 3.8, to: 7.6, tool: "whisk" } })),
    step(
      "Coat the chicken, pressing the marinade into the cuts, then chill it",
      bowl({ seconds: 6, contents: "#e0582e", drops: add("drumstick", 0.3, 3), coats: { from: 1.8, to: 3.6 }, stir: { from: 1.6, to: 5.6 } }),
      chill({ seconds: 4, color: "#e0582e", items: ["drumstickCoated"], timer: true }),
    ),
    step("Arrange the chicken on a rack over a tray in the hot oven", grill({ mode: "oven", seconds: 6, items: ["drumstickCoated", "drumstickCoated"] })),
    step("Roast, then grill until charred in spots", grill({ mode: "oven", seconds: 9, items: ["drumstickCoated", "drumstickCoated"], browns: { from: 1.5, to: 6 }, timer: true })),
    step("Rest, sprinkle with chaat masala and serve with onion and lemon", serve({ dish: "plate", seconds: 5, items: ["drumstickCooked", "onionPetal", "lemon", "drumstickCooked"], dips: [C.chutney] })),
  ],

  "jeera-rice": [
    step("Wash the rice and soak it for 20 minutes", bowl({ seconds: 7, contents: C.water, drops: add("rice", 0.3, 10, { gap: 0.1 }), timer: true })),
    step("Sizzle the whole spices in ghee, then add the cumin", pot({ seconds: 7, contents: C.ghee, drops: [...add("bayLeaf", 0.3, 1, { slot: 5 }), ...add("cardamom", 0.7, 2, { slot: 6 }), ...add("clove", 1.1, 2, { slot: 8 })], seeds: [{ color: C.cumin, at: 3 }], sizzle: true })),
    step("Add the drained rice and stir gently to coat every grain", pot({ seconds: 7, contents: C.ghee, drops: [...inPan("bayLeaf", 1, 5), ...add("rice", 0.3, 12, { gap: 0.1 })], stir: { from: 3, to: 6.6 } })),
    step("Pour in the water and salt and bring to the boil", pot({ seconds: 7, contents: C.ghee, drops: inPan("rice", 12), pours: [{ color: C.water, at: 0.3, fills: true }], powders: [{ color: C.salt, at: 2.4 }], bubbles: true })),
    step("Cover tightly, cook on the lowest heat, then rest undisturbed", pot({ seconds: 8, contents: "#f3ecd8", lid: { at: 0.4 }, timer: true })),
    step(
      "Fluff the rice with a fork, from the edges inward",
      pot({ seconds: 6, contents: "#f3ecd8", drops: inPan("rice", 12), seeds: [{ color: C.cumin, at: -3 }], stir: { from: 0.5, to: 4.5, tool: "fork" } }),
      serve({ dish: "plate", seconds: 4, mound: "#f6efd9" }),
    ),
  ],

  "pav-bhaji": [
    step(
      "Pressure cook the potatoes and vegetables until very soft",
      pot({ seconds: 5, contents: C.water, drops: [...add("potato", 0.3, 3), ...add("vegetables", 1, 3, { slot: 3 }), ...add("pea", 1.6, 4, { slot: 6 })] }),
      cooker({ seconds: 6, whistles: [1.2, 2.8, 4.4] }),
    ),
    step("Melt butter on the tawa, brown the onions, then add ginger-garlic", pan({ seconds: 10, drops: [{ item: "butter", at: 0.3, x: 160, then: "melt" }, ...add("onion", 2.2, 5), ...add("paste", 7, 2, { then: "sink", slot: 5 })], browns: { from: 4, to: 6.5 }, turns: { color: C.onionGold, from: 4.4, to: 6.6 }, stir: { from: 4.2, to: 9.6 } })),
    step("Add the tomatoes, pav bhaji masala and chilli and cook them down", masala({ base: C.onionGold, powders: ["#a8401a", C.kashmiri], result: C.bhaji, oil: false })),
    step("Add the cooked vegetables and mash everything together", pan({ seconds: 9, contents: C.bhaji, drops: [...add("potato", 0.3, 4), ...add("vegetables", 0.9, 3, { slot: 4 })], mash: { from: 2.4, to: 8.4 }, turns: { color: "#c8602a", from: 3.5, to: 7 } })),
    step("Add water and cook until thick and glossy", pan({ seconds: 7, contents: "#c8602a", pours: [{ color: C.water, at: 0.3 }], bubbles: true, oilFrom: 4.5, stir: { from: 2, to: 4 } })),
    step(
      "Butter and toast the pav on the tawa, then serve with the bhaji",
      { scene: "tawa", bread: "pav", seconds: 6, brush: { at: 0.4, color: C.ghee }, spots: 2.4 },
      serve({ seconds: 4, gravy: "#c8602a", items: ["butter"], garnish: C.herb, side: "pav" }),
    ),
  ],

  "gulab-jamun": [
    step("Simmer sugar, water, cardamom and saffron into a light syrup, then add rose water", pot({ seconds: 8, contents: C.water, powders: [{ color: C.sugar, at: 0.3 }, { color: C.saffron, at: 1.4, stay: true }], drops: add("cardamom", 2.4, 3, { slot: 5 }), turns: { color: C.syrup, from: 3, to: 6 }, bubbles: true })),
    step("Mix milk powder and flour, rub in ghee and bring together with warm milk", bowl({ seconds: 8, powders: [{ color: C.milk, at: 0.3, stay: true }, { color: C.flour, at: 1.1, stay: true }], pours: [{ color: C.ghee, at: 2 }, { color: C.milk, at: 4 }], turns: { color: C.dough, from: 3, to: 6.5 }, stir: { from: 5.8, to: 7.7 } })),
    step("Roll the dough into smooth, crack-free balls", board({ action: "shape", item: "jamun", count: 6, seconds: 7 })),
    step("Fry slowly in batches, turning all the time, until deep golden", deepFry("jamun", { count: 6, seconds: 10 })),
    step("Drop the hot jamuns into the warm syrup and leave them to soak", pot({ seconds: 8, contents: C.syrup, drops: add("jamunFried", 0.3, 6, { gap: 0.25 }), timer: true })),
    step("Serve warm or at room temperature with chopped pistachios", serve({ seconds: 5, gravy: C.syrup, items: ["jamunFried", "jamunFried", "jamunFried", "jamunFried"], garnish: "#8fb84e" })),
  ],

  "chicken-tikka-masala": [
    marinateChicken("Mix yogurt, lemon, ginger-garlic and spices, then marinate the chicken", [C.kashmiri, C.cuminPowder], { lemon: true }),
    step("Grill the chicken on a rack, turning once, until charred at the edges", grill({ mode: "grill", seconds: 8, items: ["chickenCoated", "chickenCoated", "chickenCoated", "chickenCoated"], browns: { from: 1.6, to: 5 }, flip: 4.2 })),
    step(
      "Brown the onions, then stir in the ginger-garlic and spices",
      onions({ seconds: 7 }),
      pan({ seconds: 6, contents: C.onionGold, drops: add("paste", 0.3, 2, { then: "sink" }), powders: [{ color: C.cuminPowder, at: 1.3 }, { color: C.kashmiri, at: 2.1 }], turns: { color: C.masala, from: 3, to: 4.6 }, stir: { from: 3, to: 5.7 } }),
    ),
    step("Add the tomatoes and simmer until thick and the oil separates", masala({ base: C.masala, tomato: "puree", result: "#c8461f" })),
    step(
      "Stir in the cream and chicken, simmer, then top with coriander",
      pan({ seconds: 8, contents: "#c8461f", pours: [{ color: C.cream, at: 0.3, swirl: true }], drops: add("chickenCooked", 1.6, 5), turns: { color: "#d9622f", from: 2.4, to: 4.4 }, bubbles: true, stir: { from: 4.6, to: 7.6 } }),
      serve({ seconds: 4, gravy: "#d9622f", items: ["chickenCooked", "chickenCooked", "chickenCooked", "chickenCooked", "chickenCooked"], garnish: C.herb, side: "rice" }),
    ),
  ],

  "chicken-curry": [
    step("Sizzle the cumin, then cook the onions until deep golden brown", onions({ seeds: [C.cumin], to: C.onionBrown, seconds: 9 })),
    step("Add the ginger-garlic paste and green chillies and stir until fragrant", gingerGarlic(C.onionBrown, { chilli: true })),
    step("Add the tomatoes, ground spices and salt; cook until the oil separates", masala({ base: C.onionBrown, powders: [C.corianderPowder, C.turmeric, C.chilli], result: C.curry })),
    step("Sear the chicken in the masala, add hot water, cover and simmer", pan({ seconds: 10, contents: C.curry, drops: add("chicken", 0.3, 5), browns: { from: 2, to: 4.5 }, stir: { from: 2, to: 4.6 }, pours: [{ color: C.water, at: 5 }], lid: { at: 7.4 }, bubbles: true })),
    step(
      "Stir in garam masala and coriander, then rest before serving",
      garnish(C.curry, { powders: [C.garam], extra: inPan("chickenCooked", 5) }),
      serve({ seconds: 4, gravy: C.curry, items: ["chickenCooked", "chickenCooked", "chickenCooked", "chickenCooked"], garnish: C.herb, side: "rice" }),
    ),
  ],

  "chicken-korma": [
    step("Soak the cashews in hot water", bowl({ seconds: 6, contents: C.water, drops: add("cashew", 0.3, 8, { gap: 0.15 }), timer: true })),
    step("Fry the onions evenly golden, then blend them with the cashews", onions({ fat: C.ghee, seconds: 8 }), blender({ seconds: 4, chunks: ["#f3dcae", "#c98a3c", "#f3dcae", "#d9954a", "#f3dcae"], color: C.korma })),
    step("Sizzle the whole spices, then cook the chicken with ginger-garlic until opaque", pan({ seconds: 10, contents: C.ghee, drops: [...add("cardamom", 0.3, 2, { slot: 5 }), ...add("clove", 0.6, 2, { slot: 7 }), ...add("bayLeaf", 0.9, 1, { slot: 9 }), ...add("paste", 2, 2, { then: "sink", slot: 2 }), ...add("chickenPale", 3, 5)], sizzle: true, stir: { from: 5, to: 9.6 }, turns: { color: "#f0d9a8", from: 5.6, to: 8 } })),
    step("Lower the heat, add coriander powder, then stir in the yogurt a spoonful at a time", pan({ seconds: 8, contents: "#f0d9a8", drops: inPan("chickenPale", 5), powders: [{ color: C.corianderPowder, at: 0.3 }], pours: [{ color: C.yogurt, at: 1.6, swirl: true }, { color: C.yogurt, at: 3.8, swirl: true }], stir: { from: 5.8, to: 7.7 } })),
    step("Add the onion-cashew paste and water, cover and simmer until tender", pan({ seconds: 9, contents: "#f0d9a8", drops: inPan("chickenPale", 5), pours: [{ color: C.korma, at: 0.3, fills: true }, { color: C.water, at: 2.4 }], lid: { at: 5.6 }, bubbles: true })),
    step(
      "Stir in the cream and garam masala and serve",
      pan({ seconds: 6, contents: C.korma, drops: inPan("chickenPale", 5), pours: [{ color: C.cream, at: 0.3, swirl: true }], powders: [{ color: C.garam, at: 2.4 }], bubbles: true }),
      serve({ seconds: 4, gravy: C.korma, items: ["chickenPale", "chickenPale", "chickenPale", "chickenPale"], garnish: C.herb, side: "naan" }),
    ),
  ],

  "lamb-rogan-josh": [
    step("Brown the lamb in batches in hot ghee", pot({ seconds: 9, contents: C.ghee, drops: add("lamb", 0.3, 6, { gap: 0.3 }), browns: { from: 3, to: 6.5 }, sizzle: true, stir: { from: 6.6, to: 8.7 } })),
    step("Return all the lamb with the cinnamon, cardamom, cloves and bay leaves", pot({ seconds: 7, contents: C.ghee, drops: [...inPan("lambCooked", 6), ...add("cinnamon", 0.3, 1, { slot: 7 }), ...add("cardamom", 0.7, 2, { slot: 8 }), ...add("clove", 1.1, 2, { slot: 10 }), ...add("bayLeaf", 1.5, 1, { slot: 6 })], stir: { from: 3, to: 6.6 }, sizzle: true })),
    step("Off the heat, stir in the Kashmiri chilli mixed with water", pot({ seconds: 7, contents: C.ghee, drops: inPan("lambCooked", 6), pours: [{ color: C.kashmiri, at: 0.3 }], turns: { color: C.red, from: 1.4, to: 3.6 }, stir: { from: 2.4, to: 6.6 } })),
    step("Back on low heat, add the yogurt a spoonful at a time, stirring", pot({ seconds: 8, contents: C.red, drops: inPan("lambCooked", 6), pours: [{ color: C.yogurt, at: 0.3, swirl: true }, { color: C.yogurt, at: 2.4, swirl: true }], turns: { color: "#b8402a", from: 4, to: 6 }, stir: { from: 4.2, to: 7.6 } })),
    step("Add fennel, ginger, salt and hot water; cover and simmer until tender", pot({ seconds: 9, contents: "#b8402a", drops: inPan("lambCooked", 6), powders: [{ color: C.fennel, at: 0.3 }, { color: "#d9b178", at: 1.1 }], pours: [{ color: C.water, at: 2.2 }], lid: { at: 5 }, bubbles: true, timer: true })),
    step(
      "Stir in the garam masala and rest for 10 minutes",
      pot({ seconds: 5, contents: "#a8321e", drops: inPan("lambCooked", 6), powders: [{ color: C.garam, at: 0.3 }], oilFrom: 1.6, bubbles: true }),
      serve({ seconds: 4, gravy: "#a8321e", items: ["lambCooked", "lambCooked", "lambCooked", "lambCooked", "lambCooked"], side: "rice" }),
    ),
  ],

  "chicken-vindaloo": [
    step("Soak the dried chillies in hot water", bowl({ seconds: 6, contents: C.water, drops: add("redChilli", 0.3, 6, { gap: 0.15 }), timer: true })),
    step("Blend the chillies, whole spices, garlic, ginger and vinegar to a paste", blender({ seconds: 6, chunks: ["#a8231b", "#f6f0e0", "#a8231b", "#d9b178", "#6b4a2a", "#a8231b", "#2a2a2a"], color: C.vindaloo })),
    step(
      "Coat the chicken in the paste, turmeric and salt, then marinate in the fridge",
      bowl({ seconds: 6, contents: C.vindaloo, drops: add("chicken", 0.3, 5), coats: { from: 2, to: 3.8 }, stir: { from: 2, to: 5.6 } }),
      chill({ seconds: 4, color: C.vindaloo, items: ["chickenCoated", "chickenCoated"], timer: true }),
    ),
    step("Cook the onions until deep golden", onions({ to: C.onionBrown, seconds: 8 })),
    step("Add the chicken and marinade and cook until the paste darkens", pan({ seconds: 9, contents: C.onionBrown, drops: add("chickenCoated", 0.3, 5), pours: [{ color: C.vindaloo, at: 1.8, fills: true }], browns: { from: 4, to: 7 }, stir: { from: 3.6, to: 8.6 }, turns: { color: "#7a2210", from: 5, to: 8 } })),
    step(
      "Add water and sugar, cover and simmer until the sauce is thick",
      pan({ seconds: 8, contents: "#7a2210", drops: inPan("chickenCooked", 5), pours: [{ color: C.water, at: 0.3 }], powders: [{ color: C.jaggery, at: 2.2 }], lid: { at: 4.6 }, bubbles: true }),
      serve({ seconds: 4, gravy: "#8a2a14", items: ["chickenCooked", "chickenCooked", "chickenCooked", "chickenCooked"], side: "rice" }),
    ),
  ],

  "goan-fish-curry": [
    step("Sprinkle the fish with salt and turmeric", bowl({ seconds: 6, drops: add("fish", 0.3, 3, { gap: 0.3 }), powders: [{ color: C.salt, at: 1.6 }, { color: C.turmeric, at: 2.4 }], coats: { from: 3.2, to: 5 } })),
    step("Blend the chillies, spices, garlic and some coconut milk until smooth", blender({ seconds: 6, chunks: ["#a8231b", "#b9965a", "#6b4a2a", "#f6f0e0", "#e8b10f", "#f6f0e2"], color: "#d9622a" })),
    step(
      "Soften the onion, then add the paste and cook until fragrant",
      onions({ seconds: 7, count: 4 }),
      pan({ seconds: 5, contents: C.onionGold, pours: [{ color: "#d9622a", at: 0.3, fills: true }], stir: { from: 1.8, to: 4.7 }, oilFrom: 3 }),
    ),
    step("Add the coconut milk, tamarind, green chillies and water and simmer gently", pan({ seconds: 9, contents: "#d9622a", pours: [{ color: C.coconutMilk, at: 0.3, swirl: true }], drops: [...add("tamarind", 2.2, 1, { then: "sink", slot: 3 }), ...add("greenChilli", 2.8, 2, { slot: 5 })], turns: { color: C.fishCurry, from: 2.2, to: 4.5 }, bubbles: true })),
    step(
      "Slide in the fish and cook without stirring until it just flakes",
      pan({ seconds: 8, contents: C.fishCurry, drops: [...inPan("greenChilli", 2, 5), ...add("fishCoated", 0.3, 3, { gap: 0.4 })], bubbles: true }),
      serve({ seconds: 4, gravy: C.fishCurry, items: ["fishCoated", "greenChilli", "fishCoated"], side: "rice" }),
    ),
  ],

  "saag-chicken": [
    step(
      "Wilt the spinach, cool and squeeze it, then blend with green chilli",
      pot({ seconds: 5, contents: C.water, bubbles: true, drops: add("spinach", 0.3, 6, { then: "sink", gap: 0.25 }) }),
      blender({ seconds: 4, chunks: ["#3f8a32", "#2f6b26", "#3f9a2f", "#3f8a32", "#4fa84a"], color: C.palak }),
    ),
    step("Sizzle the cumin, cook the onion golden, then add the garlic and ginger", onions({ seeds: [C.cumin], seconds: 8 }), gingerGarlic(C.onionGold, { extra: ["garlic", "ginger"] })),
    step("Add the tomatoes, coriander powder and salt and cook until soft", masala({ base: C.onionGold, powders: [C.corianderPowder], result: C.masala, oil: false })),
    step("Add the chicken, stir to coat, cover and cook", pan({ seconds: 9, contents: C.masala, drops: add("chicken", 0.3, 5), coats: { from: 2, to: 4 }, stir: { from: 2, to: 4.6 }, lid: { at: 5.4 }, bubbles: true })),
    step("Stir in the spinach and simmer uncovered", pan({ seconds: 8, contents: C.masala, drops: inPan("chickenCoated", 5), pours: [{ color: C.palak, at: 0.3, fills: true }], stir: { from: 2.4, to: 5.4 }, bubbles: true })),
    step(
      "Finish with the cream and garam masala",
      pan({ seconds: 6, contents: C.palak, drops: inPan("chickenCoated", 5), pours: [{ color: C.cream, at: 0.3, swirl: true }], powders: [{ color: C.garam, at: 2.2 }], bubbles: true }),
      serve({ seconds: 4, gravy: "#5f9a42", items: ["chickenCoated", "chickenCoated", "chickenCoated", "chickenCoated"], side: "naan" }),
    ),
  ],

  "keema-matar": [
    step("Sizzle the cumin and cook the onion until golden", onions({ seeds: [C.cumin], seconds: 8 })),
    step("Add ginger-garlic and chilli, then brown the meat, breaking up any lumps", pan({ seconds: 10, contents: C.onionGold, drops: [...add("paste", 0.3, 2, { then: "sink" }), ...add("greenChilli", 0.9, 2, { slot: 5 }), ...add("mince", 2, 6, { gap: 0.2 })], browns: { from: 4.5, to: 7.5 }, stir: { from: 4, to: 9.6 } })),
    step("Add the tomatoes, ground spices and salt and cook until they break down", masala({ base: C.keema, powders: [C.corianderPowder, C.chilli, C.turmeric], result: "#8a3a1e", extra: inPan("minceCooked", 6), oil: false })),
    step("Add the peas and water, cover and simmer", pan({ seconds: 8, contents: "#8a3a1e", drops: [...inPan("minceCooked", 6), ...add("pea", 0.3, 8, { slot: 4, gap: 0.1 })], pours: [{ color: C.water, at: 2.2 }], lid: { at: 5 }, bubbles: true })),
    step(
      "Stir in the garam masala and fresh coriander",
      garnish("#8a3a1e", { powders: [C.garam], extra: [...inPan("minceCooked", 6), ...inPan("pea", 6, 4)] }),
      serve({ seconds: 4, gravy: "#8a3a1e", items: ["minceCooked", "pea", "minceCooked", "pea", "minceCooked"], garnish: C.herb, side: "pav" }),
    ),
  ],

  "egg-curry": [
    step("Boil the eggs for 9 minutes, cool, peel and make shallow slits", pot({ seconds: 7, contents: C.water, drops: add("egg", 0.3, 4, { gap: 0.3 }), bubbles: true, timer: true })),
    step("Fry the eggs with a pinch of turmeric and chilli until lightly golden", pan({ seconds: 8, contents: C.oil, drops: add("egg", 0.3, 4), powders: [{ color: C.turmeric, at: 1.6 }, { color: C.chilli, at: 2.4 }], browns: { from: 3.4, to: 6 }, sizzle: true, stir: { from: 3.4, to: 7.6 } })),
    step("Sizzle the cumin, brown the onions, then add the ginger-garlic", onions({ seeds: [C.cumin], to: C.onionBrown, seconds: 8 }), gingerGarlic(C.onionBrown)),
    step("Add the tomatoes and spices and cook until the oil separates", masala({ base: C.onionBrown, powders: [C.corianderPowder, C.chilli, C.turmeric], result: C.curry })),
    step("Add water and simmer, then add the eggs and cook gently", pan({ seconds: 9, contents: C.curry, pours: [{ color: C.water, at: 0.3 }], turns: { color: "#c8602a", from: 1.4, to: 3.4 }, drops: add("eggFried", 3.6, 4, { gap: 0.3 }), bubbles: true })),
    step(
      "Finish with garam masala and fresh coriander",
      garnish("#c8602a", { powders: [C.garam], extra: inPan("eggFried", 4) }),
      serve({ seconds: 4, gravy: "#c8602a", items: ["eggFried", "eggFried", "eggFried"], garnish: C.herb, side: "rice" }),
    ),
  ],

  "dal-makhani": [
    step("Rinse the lentils and beans and soak them overnight", bowl({ seconds: 7, contents: C.water, powders: [{ color: "#2a1a14", at: 0.3, stay: true }], drops: add("bean", 1.4, 5, { gap: 0.15 }), timer: true })),
    step("Pressure cook in fresh water with salt until completely soft", cooker({ seconds: 8, whistles: [1.4, 3.2, 5, 6.6], timer: true })),
    step(
      "Melt butter, cook the onion golden, then add the ginger-garlic",
      pot({ seconds: 9, drops: [{ item: "butter", at: 0.3, x: 160, then: "melt" }, ...add("onion", 2, 5)], browns: { from: 4, to: 6.4 }, turns: { color: C.onionGold, from: 4.2, to: 6.4 }, stir: { from: 4.2, to: 8.6 } }),
      gingerGarlic(C.onionGold, { vessel: "pot" }),
    ),
    step("Add the tomato purée and chilli and cook until thick", masala({ vessel: "pot", base: C.onionGold, tomato: "puree", powders: [C.kashmiri], result: C.masala, oil: false })),
    step("Add the lentils with their liquid, mash a few and simmer low, stirring often", pot({ seconds: 10, contents: C.masala, pours: [{ color: C.blackDal, at: 0.3, fills: true }], drops: add("bean", 1.6, 5, { slot: 3 }), mash: { from: 3.4, to: 5.6 }, stir: { from: 6, to: 9.6 }, bubbles: true, timer: true })),
    step(
      "Stir in butter, cream, garam masala and crushed kasuri methi",
      pot({ seconds: 9, contents: C.blackDal, drops: [{ item: "butter", at: 0.3, x: 190, y: 104, then: "melt" }], pours: [{ color: C.cream, at: 2, swirl: true }], powders: [{ color: C.garam, at: 3.8 }], turns: { color: C.creamyDal, from: 4, to: 6 }, crush: { color: C.kasuri, from: 5.4, to: 8.6 } }),
      serve({ seconds: 4, gravy: C.creamyDal, garnish: C.cream, side: "naan" }),
    ),
  ],

  "rajma-masala": [
    step("Heat the oil with cumin and bay leaf, then cook the onions golden brown", onions({ seeds: [C.cumin], whole: ["bayLeaf"], seconds: 9 })),
    step("Add the ginger-garlic paste and green chilli and stir for a minute", gingerGarlic(C.onionGold, { chilli: true })),
    step("Add the tomatoes, ground spices and salt and cook until the oil separates", masala({ base: C.onionGold, powders: [C.corianderPowder, C.turmeric, C.kashmiri], result: C.masala })),
    step("Add the beans and water, mash a few, cover and simmer", pan({ seconds: 10, contents: C.masala, drops: add("bean", 0.3, 10, { gap: 0.12 }), pours: [{ color: C.water, at: 2 }], mash: { from: 3.8, to: 5.6 }, turns: { color: C.rajma, from: 4, to: 6.5 }, lid: { at: 7 }, bubbles: true })),
    step(
      "Stir in the garam masala and fresh coriander",
      garnish(C.rajma, { powders: [C.garam], extra: inPan("bean", 8) }),
      serve({ seconds: 4, gravy: C.rajma, items: ["bean", "bean", "bean", "bean", "bean"], garnish: C.herb, side: "rice" }),
    ),
  ],

  "malai-kofta": [
    step(
      "Knead paneer, potato and cornflour smooth, then shape balls around raisins",
      bowl({ seconds: 5, drops: [...add("paneer", 0.3, 3), ...add("potato", 0.9, 3, { slot: 3 })], powders: [{ color: C.flour, at: 1.8 }], mash: { from: 2.6, to: 4.7 }, turns: { color: "#f3ead2", from: 3, to: 4.6 } }),
      board({ action: "shape", item: "kofta", count: 5, seconds: 6 }),
    ),
    step("Fry a test ball, then fry the rest in batches until golden", deepFry("kofta", { count: 5, seconds: 9 })),
    step(
      "Simmer onions, tomatoes and cashews until soft, then blend smooth",
      pot({ seconds: 6, contents: C.water, drops: [...add("onion", 0.3, 2), ...add("tomato", 0.8, 2, { slot: 2 }), ...add("cashew", 1.4, 3, { slot: 5 })], bubbles: true }),
      blender({ seconds: 4, chunks: ["#dc3b26", "#f3dcae", "#f6dfe8", "#dc3b26", "#f3dcae"], color: "#ef8a4e" }),
    ),
    step("Melt the butter, cook the ginger-garlic, then add the purée and chilli and simmer", pan({ seconds: 10, drops: [{ item: "butter", at: 0.3, x: 160, then: "melt" }, ...add("paste", 2.2, 2, { then: "sink" })], pours: [{ color: "#ef8a4e", at: 3.6, fills: true }], powders: [{ color: C.kashmiri, at: 5.6 }], turns: { color: "#e0602a", from: 6.4, to: 8.4 }, stir: { from: 6.6, to: 9.6 }, bubbles: true })),
    step(
      "Stir in the cream and garam masala, then pour the hot sauce over the koftas",
      pan({ seconds: 6, contents: "#e0602a", pours: [{ color: C.cream, at: 0.3, swirl: true }], powders: [{ color: C.garam, at: 2.2 }], turns: { color: "#e8823f", from: 3, to: 5 }, bubbles: true }),
      serve({ seconds: 4, gravy: "#e8823f", items: ["koftaFried", "koftaFried", "koftaFried"], garnish: C.cream, side: "naan" }),
    ),
  ],

  "kadai-paneer": [
    step(
      "Dry-roast the coriander seeds, chillies and cumin, then crush them coarsely",
      pan({ seconds: 6, seeds: [{ color: C.corianderSeed, at: 0.3, size: 2.6 }, { color: C.cumin, at: 0.8 }], drops: add("redChilli", 1.2, 2, { slot: 5 }), stir: { from: 2.6, to: 5.7 } }),
      board({ action: "pound", color: "#9a6a3a", seconds: 4 }),
    ),
    step("Toss the peppers and onion petals on high heat until lightly charred", pan({ seconds: 8, contents: C.oil, drops: [...add("pepper", 0.3, 3), ...add("pepperRed", 0.9, 2, { slot: 3 }), ...add("onionPetal", 1.5, 3, { slot: 5 })], sizzle: true, stir: { from: 3, to: 7.6 } })),
    step("Cook the chopped onion until golden, then add the ginger-garlic", onions({ seconds: 7 }), gingerGarlic(C.onionGold)),
    step("Add the tomatoes, crushed spices and salt; cook until thick and the oil separates", masala({ base: C.onionGold, powders: ["#9a6a3a"], result: C.masala })),
    step("Fold in the paneer, peppers, onion, garam masala and kasuri methi", pan({ seconds: 9, contents: C.masala, drops: [...add("paneer", 0.3, 4), ...add("pepper", 1.4, 2, { slot: 4 }), ...add("pepperRed", 1.8, 1, { slot: 6 }), ...add("onionPetal", 2.2, 2, { slot: 7 })], powders: [{ color: C.garam, at: 3.4 }], crush: { color: C.kasuri, from: 4.4, to: 7.2 }, stir: { from: 7.2, to: 8.8 } })),
  ],

  "baingan-bharta": [
    step("Roast the eggplant over a flame, turning, until blackened and collapsed", grill({ mode: "flame", seconds: 8, items: ["eggplant"], browns: { from: 1, to: 6 } })),
    step("Cover for 10 minutes, then peel and mash the flesh roughly", bowl({ seconds: 7, drops: add("eggplantCharred", 0.3, 2, { then: "sink", size: 1.6 }), mash: { from: 1.4, to: 6.6 }, turns: { color: C.bharta, from: 1.2, to: 3 }, timer: true })),
    step("Sizzle the cumin and cook the onion golden, then add garlic, ginger and chillies", onions({ seeds: [C.cumin], seconds: 7 }), gingerGarlic(C.onionGold, { chilli: true, extra: ["garlic"] })),
    step("Add the tomatoes, spices and salt and cook until soft", masala({ base: C.onionGold, powders: [C.corianderPowder, C.turmeric], result: C.masala, oil: false })),
    step("Add the eggplant and cook, stirring, until thick; top with coriander", pan({ seconds: 9, contents: C.masala, drops: [...add("mashedEggplant", 0.3, 4), ...add("coriander", 6, 6, { gap: 0.12, slot: 4 })], turns: { color: C.bharta, from: 1.8, to: 4 }, stir: { from: 2, to: 5.8 } })),
  ],

  "bhindi-masala": [
    step("Dry the okra completely, trim it and cut into short pieces", board({ action: "chop", item: "okra", seconds: 6 })),
    step("Cook the okra uncovered until the stickiness goes and the edges brown", pan({ seconds: 9, contents: C.oil, drops: add("okra", 0.3, 10, { gap: 0.12 }), browns: { from: 3, to: 7 }, sizzle: true, stir: { from: 4, to: 8.6 } })),
    step("Add the cumin, onions and green chilli and cook until light golden", onions({ seeds: [C.cumin], whole: ["greenChilli"], seconds: 8 })),
    step("Add the tomatoes, spices and salt and cook until soft", masala({ base: C.onionGold, powders: [C.turmeric, C.corianderPowder, C.chilli], result: C.masala, oil: false })),
    step("Return the okra, sprinkle in amchur and toss for 2 minutes", pan({ seconds: 7, contents: C.masala, drops: add("okraCooked", 0.3, 10, { gap: 0.1 }), powders: [{ color: C.amchur, at: 2.6 }], stir: { from: 3.6, to: 6.7 } })),
  ],

  "chicken-chettinad": [
    step("Dry-roast the whole spices and chillies, then the coconut, until golden", pan({ seconds: 9, seeds: [{ color: C.peppercorn, at: 0.3 }, { color: C.corianderSeed, at: 0.7, size: 2.6 }, { color: C.fennel, at: 1.1 }, { color: C.cumin, at: 1.5 }], drops: [...add("redChilli", 1.9, 2, { slot: 5 }), ...add("coconut", 3.2, 4, { slot: 1 })], stir: { from: 4.4, to: 8.6 } })),
    step("Cool, then grind to a paste with a little water", blender({ seconds: 6, chunks: ["#2a2a2a", "#b9965a", "#a8231b", "#fffdf6", "#9aa56a", "#fffdf6"], color: "#8a5a2a" })),
    step("Crackle the curry leaves, cook the onions golden, then add the ginger-garlic", onions({ whole: ["curryLeaf", "curryLeaf"], seconds: 8 }), gingerGarlic(C.onionGold)),
    step("Add the tomatoes, turmeric and salt and cook until soft", masala({ base: C.onionGold, powders: [C.turmeric], result: C.masala, oil: false })),
    step(
      "Add the chicken and spice paste, stir, then add water and simmer covered",
      pan({ seconds: 11, contents: C.masala, drops: add("chicken", 0.3, 5), pours: [{ color: "#8a5a2a", at: 1.8, fills: true }, { color: C.water, at: 5.6 }], browns: { from: 3, to: 5.4 }, stir: { from: 3.4, to: 5.4 }, lid: { at: 8 }, bubbles: true }),
      serve({ seconds: 4, gravy: "#7a4a24", items: ["chickenCooked", "chickenCooked", "curryLeaf", "chickenCooked", "chickenCooked"], side: "rice" }),
    ),
  ],

  "macher-jhol": [
    step("Rub the fish with half the turmeric and salt", bowl({ seconds: 6, drops: add("fish", 0.3, 3, { gap: 0.3 }), powders: [{ color: C.turmeric, at: 1.4 }, { color: C.salt, at: 2.2 }], coats: { from: 3, to: 5 } })),
    step("Fry the fish in hot mustard oil until lightly golden", pan({ seconds: 9, contents: C.mustardOil, drops: add("fishCoated", 0.3, 3, { gap: 0.4 }), browns: { from: 3, to: 6.5 }, sizzle: true })),
    step("Fry the potato wedges in the same oil until golden at the edges", pan({ seconds: 8, contents: C.mustardOil, drops: add("potato", 0.3, 6), browns: { from: 2.6, to: 6 }, sizzle: true, stir: { from: 5, to: 7.6 } })),
    step("Add nigella, chillies, ginger, tomato and spices and cook until soft", pan({ seconds: 10, contents: C.mustardOil, seeds: [{ color: C.nigella, at: 0.3 }], drops: [...inPan("potatoGold", 4, 5), ...add("greenChilli", 1.4, 2, { slot: 1 }), ...add("ginger", 2, 1, { slot: 3 }), ...add("tomato", 2.6, 2, { then: "sink" })], powders: [{ color: C.cuminPowder, at: 4.2 }, { color: C.turmeric, at: 5 }], turns: { color: "#c8602a", from: 5.6, to: 8 }, stir: { from: 6, to: 9.6 } })),
    step("Add hot water and salt and simmer until the potatoes are nearly tender", pan({ seconds: 8, contents: "#c8602a", drops: inPan("potatoGold", 4, 5), pours: [{ color: C.water, at: 0.3 }], turns: { color: C.jhol, from: 2, to: 4 }, bubbles: true })),
    step(
      "Slip in the fish, simmer gently, then finish with coriander",
      pan({ seconds: 8, contents: C.jhol, drops: [...inPan("potatoGold", 4, 5), ...add("fishCooked", 0.3, 3, { gap: 0.4 }), ...add("coriander", 4.4, 4, { gap: 0.15, slot: 9 })], bubbles: true }),
      serve({ seconds: 4, gravy: C.jhol, items: ["fishCooked", "potatoGold", "fishCooked"], side: "rice" }),
    ),
  ],

  "laal-maas": [
    step("Soak the chillies in hot water, then blend them with the garlic", bowl({ seconds: 5, contents: C.water, drops: add("redChilli", 0.3, 6, { gap: 0.15 }), timer: true }), blender({ seconds: 4, chunks: ["#a8231b", "#f6f0e0", "#a8231b", "#a8231b", "#f6f0e0"], color: C.red })),
    step("Heat the ghee, sizzle the whole spices and brown the onions", onions({ fat: C.ghee, whole: ["clove", "cardamom", "bayLeaf"], to: C.onionBrown, seconds: 9 })),
    step("Add the lamb and sear it on high heat", pan({ seconds: 8, contents: C.onionBrown, drops: add("lamb", 0.3, 6), browns: { from: 2.4, to: 5.5 }, sizzle: true, stir: { from: 3, to: 7.6 } })),
    step("Add the chilli-garlic paste and spices and cook until the ghee turns red", pan({ seconds: 9, contents: C.onionBrown, drops: inPan("lambCooked", 6), pours: [{ color: C.red, at: 0.3, fills: true }], powders: [{ color: C.corianderPowder, at: 2.2 }, { color: C.cuminPowder, at: 3 }], stir: { from: 4, to: 8.6 }, oilFrom: 6 })),
    step(
      "Stir in the yogurt slowly, add hot water, cover and simmer until very tender",
      pan({ seconds: 10, contents: C.red, drops: inPan("lambCooked", 6), pours: [{ color: C.yogurt, at: 0.3, swirl: true }, { color: C.water, at: 2.6 }], turns: { color: "#9a2214", from: 2, to: 4 }, lid: { at: 6 }, bubbles: true, timer: true }),
      serve({ seconds: 4, gravy: "#9a2214", items: ["lambCooked", "lambCooked", "lambCooked", "lambCooked"], side: "rice" }),
    ),
  ],

  "gatte-ki-sabzi": [
    step(
      "Mix the besan with spices, oil and yogurt into a firm dough, then roll into logs",
      bowl({ seconds: 5, powders: [{ color: C.besan, at: 0.3, stay: true }, { color: C.ajwain, at: 1.1, stay: true }, { color: C.chilli, at: 1.7, stay: true }], pours: [{ color: C.yogurt, at: 2.3 }], turns: { color: C.besanDough, from: 3, to: 4.6 } }),
      board({ action: "knead", color: C.besanDough, seconds: 4 }),
    ),
    step("Boil the logs until they float, then slice them", pot({ seconds: 6, contents: C.water, drops: add("gatte", 0.3, 4, { size: 1.5 }), bubbles: true }), board({ action: "cut", pattern: "slices", color: C.besanDough, seconds: 5 })),
    step("Whisk the remaining yogurt with besan and the ground spices", bowl({ seconds: 7, contents: C.yogurt, powders: [{ color: C.besan, at: 0.3 }, { color: C.turmeric, at: 1.1 }, { color: C.corianderPowder, at: 1.9 }, { color: C.chilli, at: 2.7 }], turns: { color: C.kadhi, from: 3.6, to: 5.6 }, stir: { from: 3.6, to: 6.7, tool: "whisk" } })),
    step("Sizzle cumin and ginger, then add the yogurt mix and stir until it simmers", pan({ seconds: 10, contents: C.oil, seeds: [{ color: C.cumin, at: 0.3 }], drops: add("ginger", 1.2, 1, { slot: 2 }), pours: [{ color: C.kadhi, at: 3, fills: true }], stir: { from: 5, to: 9.6 }, bubbles: true })),
    step(
      "Add the cooking water and dumplings, simmer, then finish with garam masala",
      pan({ seconds: 9, contents: C.kadhi, pours: [{ color: C.water, at: 0.3 }], drops: [...add("gatte", 1.6, 6, { gap: 0.2 }), ...add("coriander", 6.6, 4, { gap: 0.15, slot: 7 })], turns: { color: "#e0a83a", from: 3, to: 5 }, powders: [{ color: C.garam, at: 5.4 }], bubbles: true }),
      serve({ seconds: 4, gravy: "#e0a83a", items: ["gatte", "gatte", "gatte", "gatte", "gatte"], garnish: C.herb }),
    ),
  ],

  "dal-baati-churma": [
    step(
      "Mix the flour, semolina, salt and ghee with just enough water for a stiff dough, then rest",
      bowl({ seconds: 6, powders: [{ color: C.wheat, at: 0.3, stay: true }, { color: C.semolina, at: 1.1, stay: true }], pours: [{ color: C.ghee, at: 1.8 }, { color: C.water, at: 3.8 }], turns: { color: C.wheat, from: 3, to: 5.6 } }),
      board({ action: "rest", color: C.wheat, seconds: 4, timer: true }),
    ),
    step("Shape the dough into balls and bake until golden and cracked", board({ action: "shape", item: "baati", count: 5, seconds: 5 }), grill({ mode: "oven", seconds: 7, items: ["baati", "baati", "baati"], browns: { from: 1, to: 5 } })),
    step("Cook the lentils with turmeric and salt until soft", pot({ seconds: 8, contents: C.water, powders: [{ color: C.chanaDal, at: 0.3, stay: true }, { color: C.turmeric, at: 1.4 }, { color: C.salt, at: 2.2 }], turns: { color: C.dal, from: 3, to: 6 }, bubbles: true, timer: true })),
    step(
      "Fry cumin, onion, ginger-garlic, tomato and chilli, then stir into the dal",
      onions({ fat: C.ghee, seeds: [C.cumin], seconds: 7 }),
      masala({ base: C.onionGold, powders: [C.chilli], result: C.masala, oil: false, seconds: 6 }),
      pot({ seconds: 5, contents: C.dal, pours: [{ color: C.masala, at: 0.3 }], turns: { color: "#e0a030", from: 1.6, to: 3.6 }, stir: { from: 1.6, to: 4.7 }, bubbles: true }),
    ),
    step(
      "Pulse four baatis to crumbs and mix with sugar, cardamom and ghee for the churma",
      blender({ seconds: 4, chunks: ["#c98a3c", "#e3ad62", "#c98a3c", "#e3ad62", "#c98a3c"], color: "#d9a050" }),
      bowl({ seconds: 6, contents: "#d9a050", powders: [{ color: C.sugar, at: 0.3, stay: true }, { color: C.cardamom, at: 1.2, stay: true }], pours: [{ color: C.ghee, at: 2 }], stir: { from: 3.8, to: 5.7 } }),
    ),
    step("Crack the baatis open, pour over ghee and serve with the dal and churma", serve({ dish: "plate", seconds: 6, items: ["baatiBaked", "baatiBaked", "baatiBaked"], dips: [C.dal, "#d9a050"] })),
  ],

  "haleem": [
    step("Soak the wheat, chana dal and red lentils together", bowl({ seconds: 7, contents: C.water, powders: [{ color: "#d9b878", at: 0.3, stay: true }, { color: C.chanaDal, at: 1.1, stay: true }, { color: "#e8743a", at: 1.9, stay: true }], timer: true })),
    step("Fry the onions in ghee until crisp and brown; keep half for topping", onions({ fat: C.ghee, to: C.onionBrown, count: 6, seconds: 9 })),
    step("Add ginger-garlic, meat, spices, chillies and yogurt; cook until reduced", pot({ seconds: 10, contents: C.onionBrown, drops: [...add("paste", 0.3, 2, { then: "sink" }), ...add("lamb", 1, 5, { slot: 2 }), ...add("greenChilli", 2.4, 2, { slot: 7 })], powders: [{ color: C.pepper, at: 3.2 }, { color: C.garam, at: 3.9 }, { color: C.turmeric, at: 4.6 }], pours: [{ color: C.yogurt, at: 5.4, swirl: true }], browns: { from: 5, to: 8 }, stir: { from: 7.4, to: 9.6 } })),
    step("Add water, cover and simmer until the meat is falling apart", pot({ seconds: 8, contents: "#9a5a2a", drops: inPan("lambCooked", 5, 2), pours: [{ color: C.water, at: 0.3 }], lid: { at: 3 }, bubbles: true, timer: true })),
    step("Boil the grains and lentils until completely soft", pot({ seconds: 8, contents: C.water, powders: [{ color: "#d9b878", at: 0.3, stay: true }, { color: "#e8743a", at: 1.1, stay: true }], turns: { color: "#e8c88a", from: 2.5, to: 6 }, bubbles: true, timer: true })),
    step("Shred the meat, combine everything and mash to a thick, stringy paste", pot({ seconds: 10, contents: "#e8c88a", pours: [{ color: "#9a5a2a", at: 0.3, swirl: true }], drops: add("lambCooked", 0.3, 4, { then: "sink" }), mash: { from: 2.2, to: 6.6 }, turns: { color: C.haleem, from: 2.8, to: 6 }, stir: { from: 7, to: 9.6 }, bubbles: true })),
    step("Serve topped with the fried onions, mint and lemon", serve({ seconds: 5, gravy: C.haleem, items: ["onionGold", "mint", "onionGold", "mint", "onionGold"], side: "lemon" })),
  ],

  "chole-bhature": [
    step("Mix the bhatura dough, knead until soft, cover and rest for an hour", board({ action: "knead", color: C.dough, seconds: 5 }), board({ action: "rest", color: C.dough, seconds: 5, timer: true })),
    step("Steep the tea bag in hot water, then remove it", bowl({ seconds: 7, contents: C.water, drops: add("teaLeaves", 0.3, 1, { slot: 1, size: 1.6 }), turns: { color: C.tea, from: 1.5, to: 5 }, timer: true })),
    step("Brown the onions, then add ginger-garlic, tomatoes and chana masala and cook until the oil separates", onions({ to: C.onionBrown, seconds: 7 }), masala({ base: C.onionBrown, powders: ["#7a3a1a"], result: "#9a3a1a" })),
    step("Add the chickpeas and tea, simmer until thick, mashing a few, then add amchur", pan({ seconds: 10, contents: "#9a3a1a", drops: add("chickpea", 0.3, 10, { gap: 0.1 }), pours: [{ color: C.tea, at: 2.2 }], turns: { color: C.chole, from: 3, to: 5.5 }, mash: { from: 5, to: 6.6 }, powders: [{ color: C.amchur, at: 7.4 }], bubbles: true })),
    step(
      "Roll the dough into ovals and fry them one at a time, pressing so they puff",
      board({ action: "roll", color: C.dough, seconds: 4 }),
      pan({ seconds: 6, contents: C.oil, drops: add("bhatura", 0.3, 1, { slot: 1, size: 2.4 }), browns: { from: 1.6, to: 3.6 }, sizzle: true }),
      serve({ dish: "plate", seconds: 4, items: ["bhaturaPuffed", "onionPetal", "lemon"], dips: [C.chole] }),
    ),
  ],

  "vegetable-biryani": [
    step(
      "Rinse and soak the rice; stir the saffron into the warm milk",
      bowl({ seconds: 5, contents: C.water, drops: add("rice", 0.3, 10, { gap: 0.1 }), timer: true }),
      bowl({ seconds: 4, contents: C.milk, powders: [{ color: C.saffron, at: 0.3, stay: true }], turns: { color: "#f6c46a", from: 1.2, to: 3.4 } }),
    ),
    step("Fry the onions in ghee until deep golden; set half aside", onions({ fat: C.ghee, to: C.onionBrown, count: 6, seconds: 8 })),
    step("Add ginger-garlic, vegetables, biryani masala and yogurt, then cook covered", pan({ seconds: 11, contents: C.onionBrown, drops: [...add("paste", 0.3, 2, { then: "sink" }), ...add("vegetables", 1, 4, { slot: 2 }), ...add("pea", 1.8, 4, { slot: 6 })], powders: [{ color: "#8a3a1a", at: 3 }], pours: [{ color: C.yogurt, at: 4, swirl: true }], turns: { color: C.masala, from: 5.6, to: 7.4 }, stir: { from: 5.8, to: 7.8 }, lid: { at: 8.4 } })),
    step("Boil the rice in plenty of salted water until 70% cooked, then drain", pot({ seconds: 7, contents: C.water, bubbles: true, drops: add("rice", 0.3, 12, { gap: 0.1 }), powders: [{ color: C.salt, at: 3 }] })),
    step("Layer the vegetables and rice, then add the onions, herbs and saffron milk", pot({ seconds: 9, contents: C.masala, drops: [...add("rice", 0.3, 10, { gap: 0.12 }), ...add("onionGold", 2.4, 4, { slot: 2 }), ...add("mint", 3.3, 3, { slot: 6 }), ...add("coriander", 3.9, 3, { slot: 9 })], turns: { color: C.rice, from: 0.8, to: 2.2 }, pours: [{ color: "#f6c46a", at: 5, swirl: true }] })),
    step(
      "Cover tightly and cook on the lowest heat; rest, then fluff gently",
      pot({ seconds: 7, contents: "#f3d9a0", drops: inPan("mint", 3, 6), lid: { at: 0.4, off: 5 }, timer: true }),
      serve({ dish: "plate", seconds: 4, mound: "#f3d9a0", items: ["vegetables", "pea", "mint"] }),
    ),
  ],
};

