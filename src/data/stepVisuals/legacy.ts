import type { StepVisual } from "../../utils/stepScenes";

/** One entry per step, in the same order as the recipe's `steps`. Recipes not listed show text only. */
export const legacyVisuals: Record<string, StepVisual[]> = {
  "paneer-butter-masala": [
    {
      caption: "Boil onions, tomatoes and cashews, then blend until smooth",
      poster: 3.5,
      scenes: [
        {
          scene: "pan", seconds: 5, contents: "#bfe0ea", bubbles: true,
          drops: [
            { item: "onion", at: 0.3, x: 112, y: 106, then: "float" },
            { item: "tomato", at: 0.7, x: 148, y: 103, then: "float" },
            { item: "onion", at: 1.1, x: 184, y: 103, then: "float" },
            { item: "tomato", at: 1.5, x: 208, y: 112, then: "float" },
            { item: "cashew", at: 1.9, x: 134, y: 119, then: "float" },
            { item: "cashew", at: 2.1, x: 162, y: 117, then: "float" },
            { item: "cashew", at: 2.3, x: 184, y: 121, then: "float" },
          ],
        },
        { scene: "blender", seconds: 4, color: "#ef8a4e", chunks: ["#dc3b26", "#f3dcae", "#e7b5cb", "#dc3b26", "#f6dfe8", "#f3dcae", "#dc3b26", "#e7b5cb"] },
      ],
    },
    {
      caption: "Melt the butter, add ginger-garlic paste and stir",
      poster: 2.9,
      scenes: [
        {
          scene: "pan", seconds: 7.5,
          drops: [
            { item: "butter", at: 0.3, x: 160, then: "melt" },
            { item: "paste", at: 2.6, x: 150, then: "sink" },
            { item: "paste", at: 2.9, x: 176, then: "sink" },
          ],
          turns: { color: "#e2b65a", from: 3.6, to: 5.5 },
          stir: { from: 3.8, to: 7.2 },
        },
      ],
    },
    {
      caption: "Add the paste and chilli powder, then stir until oil shows at the edges",
      poster: 8.8,
      scenes: [
        {
          scene: "pan", seconds: 10, contents: "#e2b65a", bubbles: true,
          pours: [{ color: "#ef8a4e", at: 0.3, fills: true }],
          powders: [{ color: "#c22414", at: 2.4 }],
          turns: { color: "#d2481f", from: 4.2, to: 6.5 },
          stir: { from: 4, to: 7.8 },
          oilFrom: 7,
        },
      ],
    },
    {
      caption: "Stir in garam masala, then pour in the cream and water",
      poster: 8.8,
      scenes: [
        {
          scene: "pan", seconds: 9.5, contents: "#d2481f", bubbles: true,
          powders: [{ color: "#6f4320", at: 0.3 }],
          stir: { from: 1.9, to: 4 },
          pours: [{ color: "#fff6e4", at: 4.2, swirl: true }, { color: "#a9d8e8", at: 6.3 }],
          turns: { color: "#e2682f", from: 4.8, to: 7.5 },
        },
      ],
    },
    {
      caption: "Drop in the paneer and simmer gently for 5 minutes",
      poster: 5,
      scenes: [
        {
          scene: "pan", seconds: 7, contents: "#e2682f", bubbles: true,
          drops: [
            { item: "paneer", at: 0.3, x: 124, y: 102, then: "float" },
            { item: "paneer", at: 0.6, x: 160, y: 99, then: "float" },
            { item: "paneer", at: 0.9, x: 196, y: 102, then: "float" },
            { item: "paneer", at: 1.2, x: 108, y: 112, then: "float" },
            { item: "paneer", at: 1.5, x: 143, y: 115, then: "float" },
            { item: "paneer", at: 1.8, x: 178, y: 115, then: "float" },
            { item: "paneer", at: 2.1, x: 212, y: 111, then: "float" },
          ],
        },
      ],
    },
    {
      caption: "Crush kasuri methi into the pan, stir, then serve with naan",
      poster: 9,
      scenes: [
        { scene: "pan", seconds: 6, contents: "#e2682f", bubbles: true, crush: { color: "#5c7a2c", from: 0.2, to: 3.6 }, stir: { from: 3.6, to: 5.8 } },
        { scene: "serve", seconds: 4.5, gravy: "#e2682f", paneer: true, garnish: "#4f7a2a", side: "naan" },
      ],
    },
  ],
};
