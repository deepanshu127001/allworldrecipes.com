/**
 * Building blocks for writing step animations. Each recipe step is one `step(caption, ...scenes)`;
 * the helpers here cover the moves Indian recipes repeat most (tempering, browning onions,
 * cooking a masala down, pouring a tadka) so recipe files stay short and readable.
 */
import type {
  BlenderScene, BoardScene, ChillScene, CookerScene, Drop, GrillScene, Item, PanScene,
  Scene, ServeScene, SteamerScene, StepVisual, TawaScene,
} from "../../utils/stepScenes";

/** Colours of things in the pan, shared so the same ingredient always looks the same */
export const C = {
  // fats and liquids
  oil: "#d9a43a", ghee: "#f2c94c", mustardOil: "#e0b020", water: "#a9d8e8", milk: "#fbf3e2", cream: "#fff6e4", yogurt: "#f7f2e6",
  coconutMilk: "#f6f0e2", stock: "#d9b878",
  // bases and gravies
  onionGold: "#c98a3c", onionBrown: "#9a5a26", gingerGarlic: "#e2b65a", tomatoPuree: "#e0442a", tomato: "#d2481f",
  masala: "#b8501f", curry: "#c2541f", darkCurry: "#8a3a1a", red: "#a8231b", makhani: "#e2682f", korma: "#e9c48a",
  dal: "#e8b93a", blackDal: "#5a2a1e", creamyDal: "#7a3a24", rajma: "#7a2a1e", chole: "#6b3a1e", spinach: "#3f7a2c",
  palak: "#4f8a32", coconutCurry: "#e8a04a", fishCurry: "#e0702a", jhol: "#d9822a", sambar: "#c8762a", rasam: "#c8461f",
  kadhi: "#e9c45a", keema: "#7a3f24", bharta: "#8a6a3a", haleem: "#9a6a3a", misal: "#b83a1a", vindaloo: "#9a2a14",
  // batters and doughs
  dough: "#efdcae", wheat: "#e3c38a", besanDough: "#e9c46a", batter: "#f0e6cc", besanBatter: "#f2d27a", semolina: "#f3e2b0",
  // sweet and drinks
  syrup: "#e8a93a", tea: "#8a4a2a", chai: "#c89a6a", lassi: "#f6b04a", kheer: "#f6ecd2", halwa: "#e8742a", jaggery: "#9a5c1c",
  // sides
  chutney: "#4f9a3a", tamarind: "#6b2e14", coconut: "#f3ead2", rice: "#fbf8ee", poha: "#f2d24a", lemonRice: "#f2cf4a",
  upma: "#f3e2b0", raita: "#eef3e2", potatoMash: "#f3dc8c", bhaji: "#c2541f",
  // powders
  turmeric: "#e8b10f", chilli: "#c22414", kashmiri: "#d43a1a", corianderPowder: "#9a7a4a", cuminPowder: "#7a5a3a",
  garam: "#6f4320", chaat: "#8a5a3a", amchur: "#c9a46a", pepper: "#2a2a2a", salt: "#ffffff", sugar: "#fffdf6",
  flour: "#fbf6ea", besan: "#f2d27a", kasuri: "#5c7a2c", cardamom: "#b9c48a", saffron: "#e8641a", fennel: "#9aa56a",
  // whole seeds
  cumin: "#6b4a2a", mustard: "#2a1a14", nigella: "#111111", sesame: "#f3ead2", ajwain: "#a8915a", corianderSeed: "#b9965a",
  peppercorn: "#2a2a2a", uradDal: "#f3ead2", chanaDal: "#e8c35a",
  // garnish
  herb: "#4f7a2a", mintLeaf: "#3f9a3a",
} as const;

/** Spots on the pan surface, used in order so items do not overlap */
const SLOTS: [number, number][] = [
  [118, 106], [160, 100], [200, 107], [138, 118], [182, 118], [100, 112], [220, 113], [160, 122], [140, 98], [180, 97], [124, 124], [198, 124],
];

/** Drop `count` of an item into the pan, one after another */
export function add(item: Item, at: number, count = 5, o: { gap?: number; then?: Drop["then"]; slot?: number; size?: number } = {}): Drop[] {
  return Array.from({ length: count }, (_, i) => {
    const [x, y] = SLOTS[((o.slot ?? 0) + i) % SLOTS.length];
    return { item, at: at + i * (o.gap ?? 0.22), x, y, then: o.then ?? "float", ...(o.size && { size: o.size }) };
  });
}

/** Items already in the pan when the scene opens (they landed before it started) */
export const inPan = (item: Item, count = 5, slot = 0, size?: number): Drop[] => add(item, -3, count, { slot, size });

/** One step: the caption, then the scenes in order. The poster frame is taken near the end. */
export function step(caption: string, ...scenes: Scene[]): StepVisual {
  const total = scenes.reduce((sum, s) => sum + s.seconds, 0);
  const last = scenes[scenes.length - 1];
  return { caption, poster: Math.round((total - last.seconds * 0.15) * 10) / 10, scenes };
}

type Without<T> = Omit<T, "scene">;
export const pan = (s: Without<PanScene>): PanScene => ({ scene: "pan", ...s });
export const pot = (s: Without<PanScene>): PanScene => ({ scene: "pan", vessel: "pot", ...s });
export const bowl = (s: Without<PanScene>): PanScene => ({ scene: "pan", vessel: "bowl", ...s });
export const smallPan = (s: Without<PanScene>): PanScene => ({ scene: "pan", vessel: "small", ...s });
export const blender = (s: Without<BlenderScene>): BlenderScene => ({ scene: "blender", ...s });
export const cooker = (s: Without<CookerScene>): CookerScene => ({ scene: "cooker", ...s });
export const steamer = (s: Without<SteamerScene>): SteamerScene => ({ scene: "steamer", ...s });
export const tawa = (s: Without<TawaScene>): TawaScene => ({ scene: "tawa", ...s });
export const board = (s: Without<BoardScene>): BoardScene => ({ scene: "board", ...s });
export const grill = (s: Without<GrillScene>): GrillScene => ({ scene: "grill", ...s });
export const chill = (s: Without<ChillScene>): ChillScene => ({ scene: "chill", ...s });
export const serve = (s: Without<ServeScene>): ServeScene => ({ scene: "serve", ...s });

/* ── Common moves ── */

type Vessel = PanScene["vessel"];

/** Heat the fat, sizzle whole seeds, then fry onions until golden */
export function onions(o: { fat?: string; seeds?: string[]; whole?: Item[]; count?: number; vessel?: Vessel; to?: string; seconds?: number } = {}): PanScene {
  const seeds = o.seeds ?? [];
  const whole = o.whole ?? [];
  const start = 0.3 + (seeds.length ? 1 : 0) + (whole.length ? 1 : 0);
  const seconds = o.seconds ?? start + 7;
  return pan({
    vessel: o.vessel,
    seconds,
    contents: o.fat ?? C.oil,
    seeds: seeds.map((color, i) => ({ color, at: 0.3 + i * 0.4, pop: color === C.mustard })),
    drops: [...add("onion", start, o.count ?? 5), ...whole.flatMap((item, i) => add(item, 1.2 + i * 0.3, 1, { slot: 7 + i, size: 0.8 }))],
    browns: { from: start + 2, to: start + 4.5 },
    turns: { color: o.to ?? C.onionGold, from: start + 2.4, to: start + 5 },
    stir: { from: start + 2.2, to: seconds - 0.3 },
  });
}

/** Ginger-garlic paste (and green chilli) stirred into the base until fragrant */
export function gingerGarlic(base: string, o: { chilli?: boolean; vessel?: Vessel; extra?: Item[] } = {}): PanScene {
  return pan({
    vessel: o.vessel,
    seconds: 6,
    contents: base,
    drops: [
      ...add("paste", 0.3, 2, { then: "sink", gap: 0.3 }),
      ...(o.chilli ? add("greenChilli", 1, 2, { slot: 3 }) : []),
      ...(o.extra ?? []).flatMap((item, i) => add(item, 1 + i * 0.3, 2, { slot: 5 + i * 2 })),
    ],
    stir: { from: 2.2, to: 5.7 },
  });
}

/** Tomatoes and ground spices cooked down until the oil separates */
export function masala(o: {
  base: string; result: string; powders?: string[]; tomato?: "fresh" | "puree" | "none"; extra?: Drop[]; oil?: boolean; vessel?: Vessel; seconds?: number;
}): PanScene {
  const powders = o.powders ?? [];
  const tomato = o.tomato ?? "fresh";
  const powderAt = tomato === "none" ? 0.3 : 2;
  const cookFrom = powderAt + powders.length * 0.9 + 0.3;
  const seconds = o.seconds ?? cookFrom + 5.5;
  return pan({
    vessel: o.vessel,
    seconds,
    contents: o.base,
    ...(tomato === "fresh" && { drops: [...add("tomato", 0.3, 4, { then: "sink" }), ...(o.extra ?? [])] }),
    ...(tomato === "puree" && { pours: [{ color: C.tomatoPuree, at: 0.3, fills: true }], drops: o.extra }),
    ...(tomato === "none" && { drops: o.extra }),
    powders: powders.map((color, i) => ({ color, at: powderAt + i * 0.9 })),
    turns: { color: o.result, from: cookFrom, to: cookFrom + 2.5 },
    stir: { from: cookFrom, to: seconds - (o.oil === false ? 0.3 : 1.6) },
    bubbles: true,
    ...(o.oil !== false && { oilFrom: seconds - 2 }),
  });
}

/** Whole seeds (and a few aromatics) sizzling in a little fat */
export function temper(o: { fat?: string; seeds: string[]; then?: Item[]; vessel?: Vessel; seconds?: number }): PanScene {
  const seconds = o.seconds ?? 5 + (o.then?.length ?? 0) * 0.6;
  return pan({
    vessel: o.vessel ?? "small",
    seconds,
    contents: o.fat ?? C.oil,
    seeds: o.seeds.map((color, i) => ({ color, at: 0.3 + i * 0.5, pop: color === C.mustard })),
    drops: (o.then ?? []).flatMap((item, i) => add(item, 1.6 + i * 0.6, 2, { slot: i * 2 + 1 })),
    sizzle: true,
  });
}

/** A sizzling tempering poured over a finished dish */
export function pourTadka(base: string, o: { fat?: string; seeds?: string; vessel?: Vessel; drops?: Drop[] } = {}): PanScene {
  return pan({
    vessel: o.vessel,
    seconds: 5,
    contents: base,
    pours: [{ color: o.fat ?? C.ghee, at: 0.4, from: "tadka", seeds: o.seeds ?? C.mustard }],
    drops: o.drops,
    bubbles: true,
  });
}

/** Fresh herbs scattered over the pan to finish */
export function garnish(base: string, o: { herb?: Item; powders?: string[]; vessel?: Vessel; extra?: Drop[] } = {}): PanScene {
  return pan({
    vessel: o.vessel,
    seconds: 5,
    contents: base,
    powders: (o.powders ?? []).map((color, i) => ({ color, at: 0.3 + i * 0.9 })),
    drops: [...(o.extra ?? []), ...add(o.herb ?? "coriander", 0.4 + (o.powders?.length ?? 0) * 0.9, 6, { gap: 0.15, slot: 2 })],
    bubbles: true,
  });
}

/** Deep-frying in a kadai of oil: raw items go in and turn golden */
export function deepFry(item: Item, o: { count?: number; seconds?: number } = {}): PanScene {
  const seconds = o.seconds ?? 8;
  return pan({
    seconds,
    contents: C.oil,
    drops: add(item, 0.3, o.count ?? 5, { gap: 0.3 }),
    browns: { from: 2.6, to: seconds - 1.6 },
    sizzle: true,
  });
}
