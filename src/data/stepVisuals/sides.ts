import type { StepVisual } from "../../utils/stepScenes";
import { C, add, blender, board, bowl, chill, inPan, pan, pot, pourTadka, serve, smallPan, step, temper } from "./kit";

export const sides: Record<string, StepVisual[]> = {
  "cucumber-raita": [
    step("Grate the cucumber, sprinkle with salt and squeeze out the water", board({ action: "grate", item: "cucumber", color: "#cfe6a8", seconds: 7 })),
    step("Whisk the yogurt with sugar, pepper and salt until smooth", bowl({ seconds: 7, contents: C.yogurt, powders: [{ color: C.sugar, at: 0.3 }, { color: C.pepper, at: 1.1 }, { color: C.salt, at: 1.8 }], stir: { from: 2.8, to: 6.6, tool: "whisk" } })),
    step("Fold in the cucumber, mint and most of the cumin", bowl({ seconds: 8, contents: C.yogurt, powders: [{ color: "#a8d080", at: 0.3, stay: true }, { color: C.cuminPowder, at: 2.6, stay: true }], drops: add("mint", 1.4, 4, { slot: 3 }), turns: { color: C.raita, from: 3.6, to: 5.6 }, stir: { from: 4, to: 7.6 } })),
    step("Chill until needed, then sprinkle with the remaining cumin", chill({ seconds: 5, color: C.raita, timer: true }), serve({ seconds: 4, gravy: C.raita, items: ["mint", "cucumber", "mint"], garnish: C.cuminPowder })),
  ],

  "mint-chutney": [
    step("Wash the herbs, keeping tender coriander stems but only the mint leaves", bowl({ seconds: 7, contents: C.water, drops: [...add("coriander", 0.3, 5, { gap: 0.15 }), ...add("mint", 1.4, 5, { gap: 0.15, slot: 5 })] })),
    step("Put everything in a blender with salt and ice-cold water", blender({ seconds: 6, loads: true, at: 99, chunks: ["#4f9a3a", "#4fa84a", "#3f9a2f", "#d9b178", "#f6dd4c", "#d9a46a", "#e9f4f8"], color: C.chutney })),
    step("Blend in short bursts until smooth, scraping down the sides", blender({ seconds: 7, chunks: ["#4f9a3a", "#4fa84a", "#3f9a2f", "#d9b178", "#f6dd4c", "#d9a46a"], color: C.chutney })),
    step("Taste and adjust the lemon, salt and sugar", bowl({ seconds: 7, contents: C.chutney, drops: add("lemon", 0.3, 1, { then: "sink" }), powders: [{ color: C.salt, at: 1.4 }, { color: C.sugar, at: 2.2 }], stir: { from: 3.4, to: 6.6 } })),
  ],

  "tamarind-chutney": [
    step("Whisk the tamarind paste with the water in a saucepan", pot({ seconds: 7, contents: C.water, drops: add("tamarind", 0.3, 2, { then: "sink" }), turns: { color: "#8a4a2a", from: 1.5, to: 4 }, stir: { from: 2, to: 6.6, tool: "whisk" } })),
    step("Add the jaggery and stir over medium heat until it dissolves", pot({ seconds: 7, contents: "#8a4a2a", drops: add("jaggery", 0.3, 3, { then: "sink", gap: 0.4 }), turns: { color: C.tamarind, from: 2.6, to: 5 }, stir: { from: 2.4, to: 6.6 } })),
    step("Add the spices and simmer until it lightly coats a spoon", pot({ seconds: 8, contents: C.tamarind, powders: [{ color: C.cuminPowder, at: 0.3 }, { color: "#d9b178", at: 1.1 }, { color: C.chilli, at: 1.9 }, { color: "#c9a0a0", at: 2.6 }], bubbles: true, stir: { from: 4, to: 7.6 } })),
    step("Cool completely; it thickens as it cools", chill({ seconds: 6, color: C.tamarind, timer: true })),
  ],

  "coconut-chutney": [
    step("Blend the coconut, roasted chana dal, chillies, ginger and salt with water until smooth", blender({ seconds: 7, chunks: ["#fffdf6", "#e8c35a", "#3f9a2f", "#d9b178", "#fffdf6", "#fffdf6"], color: C.coconut })),
    step("Heat the oil, pop the mustard seeds, then fry the urad dal until golden", temper({ seeds: [C.mustard, C.uradDal] })),
    step("Add the curry leaves and dried chillies for a few seconds", smallPan({ seconds: 6, contents: C.oil, seeds: [{ color: C.mustard, at: -3 }, { color: C.uradDal, at: -3, size: 2.4 }], drops: [...add("curryLeaf", 0.3, 3, { slot: 1 }), ...add("redChilli", 1.2, 2, { slot: 5 })], sizzle: true })),
    step("Pour the tempering over the chutney and stir", pourTadka(C.coconut, { vessel: "bowl", fat: C.oil })),
  ],

  "mango-lassi": [
    step("Put the mango, yogurt, milk, sugar and cardamom in a blender", blender({ seconds: 6, loads: true, at: 99, chunks: ["#f6a623", "#f6a623", "#f7f2e6", "#fbf3e2", "#f6a623", "#fffdf6", "#b9c48a"], color: C.lassi })),
    step("Blend until smooth", blender({ seconds: 6, chunks: ["#f6a623", "#f6a623", "#f7f2e6", "#fbf3e2", "#f6a623"], color: C.lassi })),
    step("Add the ice and blend briefly", blender({ seconds: 6, chunks: ["#e9f4f8", "#ffffff", "#e9f4f8", "#ffffff"], color: "#f8c06a" })),
    step("Taste, adjust the sugar and serve at once", serve({ dish: "glass", seconds: 6, gravy: "#f8c06a", ice: true, garnish: C.saffron })),
  ],

  "masala-chai": [
    step("Bring the water, ginger and whole spices to a boil and simmer", pot({ seconds: 8, contents: C.water, drops: [...add("ginger", 0.3, 1), ...add("cardamom", 0.8, 2, { slot: 1 }), ...add("clove", 1.2, 2, { slot: 3 }), ...add("cinnamon", 1.6, 1, { slot: 5 })], bubbles: true, turns: { color: "#d9c8a0", from: 3, to: 6 } })),
    step("Add the tea leaves and boil", pot({ seconds: 7, contents: "#d9c8a0", drops: add("teaLeaves", 0.3, 4, { gap: 0.2 }), turns: { color: C.tea, from: 1.6, to: 4.6 }, bubbles: true })),
    step("Add the milk and sugar, bring to a rising boil, then simmer until deep tan", pot({ seconds: 9, contents: C.tea, pours: [{ color: C.milk, at: 0.3, swirl: true }], powders: [{ color: C.sugar, at: 2.4 }], turns: { color: C.chai, from: 2, to: 5 }, bubbles: true })),
    step("Strain into cups and serve hot", serve({ dish: "cup", seconds: 6, gravy: C.chai })),
  ],

  "kheer": [
    step("Rinse the rice and soak it for 15 minutes", bowl({ seconds: 7, contents: C.water, drops: add("rice", 0.3, 10, { gap: 0.1 }), timer: true })),
    step("Bring the milk to a gentle boil, stirring so it does not catch", pot({ seconds: 8, pours: [{ color: C.milk, at: 0.3, fills: true }], bubbles: true, stir: { from: 3, to: 7.6 } })),
    step("Add the rice and simmer on low, stirring often, until soft and creamy", pot({ seconds: 9, contents: C.milk, drops: add("rice", 0.3, 10, { gap: 0.1 }), turns: { color: C.kheer, from: 3, to: 7 }, stir: { from: 3, to: 8.6 }, bubbles: true, timer: true })),
    step("Add the sugar, cardamom and saffron and simmer", pot({ seconds: 8, contents: C.kheer, drops: inPan("rice", 10), powders: [{ color: C.sugar, at: 0.3 }, { color: C.cardamom, at: 1.1 }, { color: C.saffron, at: 1.9, stay: true }], turns: { color: "#f6e2b8", from: 3, to: 5.6 }, bubbles: true })),
    step(
      "Fry the nuts and raisins in ghee for a minute, stir them in and serve",
      smallPan({ seconds: 6, contents: C.ghee, drops: [...add("almond", 0.3, 2), ...add("pistachio", 0.6, 2, { slot: 2 }), ...add("raisin", 0.9, 3, { slot: 4 }), ...add("cashew", 1.2, 2, { slot: 7 })], sizzle: true }),
      serve({ seconds: 4, gravy: "#f6e2b8", items: ["almond", "raisin", "pistachio", "cashew", "raisin"] }),
    ),
  ],

  "gajar-ka-halwa": [
    step("Simmer the carrots and milk, stirring often, until the milk is absorbed", pan({ seconds: 10, contents: C.milk, drops: add("carrot", 0.3, 8, { gap: 0.12 }), turns: { color: "#f0a060", from: 3, to: 8 }, bubbles: true, stir: { from: 3, to: 9.6 }, timer: true })),
    step("Add the ghee and cook until the carrots turn glossy", pan({ seconds: 8, contents: "#f0a060", drops: inPan("carrot", 8), pours: [{ color: C.ghee, at: 0.3 }], turns: { color: C.halwa, from: 2, to: 5 }, stir: { from: 2.4, to: 7.6 } })),
    step("Add the sugar and cook until the liquid it releases dries up", pan({ seconds: 8, contents: C.halwa, drops: inPan("carrot", 8), powders: [{ color: C.sugar, at: 0.3 }], bubbles: true, turns: { color: "#d9602a", from: 2.4, to: 6 }, stir: { from: 2, to: 7.6 } })),
    step(
      "Stir in the cardamom, nuts and raisins and serve warm",
      pan({ seconds: 7, contents: "#d9602a", drops: [...inPan("carrot", 6), ...add("cashew", 1.2, 2, { slot: 6 }), ...add("almond", 1.6, 2, { slot: 8 }), ...add("raisin", 2, 2, { slot: 10 })], powders: [{ color: C.cardamom, at: 0.3 }], stir: { from: 3.6, to: 6.6 } }),
      serve({ seconds: 4, gravy: "#d9602a", items: ["cashew", "almond", "raisin", "almond", "raisin"] }),
    ),
  ],

  "rasgulla": [
    step("Boil the milk, turn off the heat and add lemon juice slowly until it curdles", pot({ seconds: 9, pours: [{ color: C.milk, at: 0.3, fills: true }], bubbles: true, drops: [...add("lemon", 3, 1, { then: "sink", slot: 9 }), ...add("chhena", 4.2, 8, { gap: 0.2 })], turns: { color: "#dfe8c8", from: 4.4, to: 7 } })),
    step("Strain through cheesecloth, rinse, squeeze and hang until just moist", board({ action: "rest", color: "#fbf8ee", seconds: 7, timer: true })),
    step("Knead the cheese with cornflour until smooth, then roll crack-free balls", board({ action: "knead", color: "#fbf8ee", seconds: 5 }), board({ action: "shape", item: "rasgulla", count: 6, seconds: 6 })),
    step("Boil the sugar, water and cardamom in a wide pot", pot({ seconds: 7, contents: C.water, powders: [{ color: C.sugar, at: 0.3 }], drops: add("cardamom", 1.4, 3, { slot: 5 }), turns: { color: "#f3e6c0", from: 2.4, to: 5 }, bubbles: true })),
    step("Add the balls, cover and boil steadily until they double in size", pot({ seconds: 10, contents: "#f3e6c0", drops: add("rasgulla", 0.3, 6, { gap: 0.25 }), lid: { at: 2.6, off: 7.4 }, bubbles: true, timer: true }), pot({ seconds: 4, contents: "#f3e6c0", drops: inPan("rasgullaPuffed", 5), bubbles: true })),
    step("Cool them in the syrup, add the rose water and chill", chill({ seconds: 6, color: "#f3e6c0", items: ["rasgullaPuffed", "rasgullaPuffed", "rasgullaPuffed"], timer: true })),
  ],
};
