/**
 * Turns a short description of a cooking step into a looping SVG.
 * Scenes are generic (pan, tawa, board, grill, blender, serve…) so any recipe can reuse them;
 * which scenes a recipe uses lives in src/data/stepVisuals/.
 *
 * Motion is SMIL rather than CSS so each SVG has its own clock, which can be
 * paused, restarted and cloned into cook mode.
 */

/* ───────────────────────── Ingredients ───────────────────────── */

const cube = (top: string, left: string, right: string) =>
  `<path d="M-12-4L0-10 12-4 0 2Z" fill="${top}"/><path d="M-12-4L0 2V12L-12 6Z" fill="${left}"/><path d="M12-4L0 2V12L12 6Z" fill="${right}"/>`;
const ball = (fill: string, light: string, r = 10, extra = "") =>
  `<circle r="${r}" fill="${fill}"/><ellipse cx="${-r * 0.35}" cy="${-r * 0.4}" rx="${r * 0.35}" ry="${r * 0.22}" fill="${light}"/>${extra}`;
const CHUNK = "M-13-6C-8-12 8-11 13-4 15 3 9 9 0 9-9 9-15 2-13-6Z";
const chunk = (fill: string, streak: string, char = "") =>
  `<path d="${CHUNK}" fill="${fill}"/><path d="M-6-3Q0-6 6-2" stroke="${streak}" stroke-width="2" fill="none" stroke-linecap="round"/>${char && `<path d="M-8-4L-3 4M1-6L6 3" stroke="${char}" stroke-width="2" stroke-linecap="round"/>`}`;
const leaf = (fill: string, vein: string, w = 11, h = 6) =>
  `<path d="M${-w} 0C${-w / 2}${-h} ${w / 2}${-h} ${w} 0 ${w / 2} ${h} ${-w / 2} ${h} ${-w} 0Z" fill="${fill}"/><path d="M${-w} 0H${w}" stroke="${vein}" stroke-width="1"/>`;
const disc = (top: string, side: string, rx = 13, ry = 6) =>
  `<path d="M${-rx} 0v4a${rx} ${ry} 0 0 0 ${rx * 2} 0V0Z" fill="${side}"/><ellipse rx="${rx}" ry="${ry}" fill="${top}"/>`;
const pod = (fill: string, rx: number, ry: number, light: string) =>
  `<ellipse rx="${rx}" ry="${ry}" fill="${fill}"/><ellipse cx="${-rx * 0.3}" cy="${-ry * 0.35}" rx="${rx * 0.4}" ry="${ry * 0.3}" fill="${light}"/>`;
const SAMOSA = "M0-14L14 10H-14Z";
const PAKORA = "M-12 2C-14-6-6-12 0-8 6-13 14-6 12 1 14 8 4 11-2 8-8 11-14 8-12 2Z";
const RING = "M-13 0a13 9 0 1 0 26 0a13 9 0 1 0-26 0ZM-4 0a4 3 0 1 0 8 0a4 3 0 1 0-8 0Z";
const FISH = "M-17 0C-10-9 10-9 17-2 14 7-10 8-17 0Z";
const KEBAB = `<path d="M-30 0H30" stroke="#9aa5ad" stroke-width="2"/>`;

const items = {
  onion: `<path d="M-13 4C-13-8 13-8 13 4Z" fill="#f6dfe8" stroke="#b45c86" stroke-width="2"/><path d="M-7 3C-7-3 7-3 7 3M-2.500 3C-2 0 2 0 2.500 3" fill="none" stroke="#cf8bab" stroke-width="1.500"/>`,
  onionGold: `<path d="M-13 4C-13-8 13-8 13 4Z" fill="#d9954a" stroke="#9a5a22" stroke-width="2"/><path d="M-7 3C-7-3 7-3 7 3" fill="none" stroke="#b9732f" stroke-width="1.500"/>`,
  onionPetal: `<path d="M-12 3C-8-7 8-7 12 3 6-1-6-1-12 3Z" fill="#f3d7e4" stroke="#b45c86" stroke-width="1.500"/>`,
  tomato: `<circle r="11" fill="#dc3b26"/><path d="M-6-5Q-3-8 0-8" stroke="#f58b75" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M0-9l-5-2 3 4-1 3 3-2 3 2-1-3 3-4z" fill="#3f8f3a"/>`,
  cashew: `<path d="M-7-2C-6 7 6 7 7-2" fill="none" stroke="#d9b378" stroke-width="8" stroke-linecap="round"/><path d="M-7-2C-6 7 6 7 7-2" fill="none" stroke="#f3dcae" stroke-width="5" stroke-linecap="round"/>`,
  butter: `<path d="M-16-4L-4-11 17-6 5 2Z" fill="#fff0a8"/><path d="M-16-4L5 2V12L-16 6Z" fill="#fbd64e"/><path d="M5 2L17-6V4L5 12Z" fill="#e9b92f"/>`,
  paste: `<path d="M-13 2C-14-6-5-9 0-6 7-10 15-4 12 2 10 8-11 8-13 2Z" fill="#e6cf95"/><path d="M-6-1Q0-5 6-1" stroke="#f7e9c0" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
  paneer: cube("#fffdf6", "#f1e6cd", "#e2d3b3"),
  paneerCoated: cube("#f3a04e", "#e0843a", "#cc6f2c"),
  paneerGrilled: `${cube("#e98b3c", "#d0702a", "#b85d20")}<path d="M-7-6L3 0M-2-8L8-2" stroke="#5a2a12" stroke-width="1.800" stroke-linecap="round"/>`,
  potato: cube("#f6e3a0", "#e9cd76", "#d9b85a"),
  potatoGold: cube("#efb44a", "#d9952c", "#c27f1f"),
  chicken: chunk("#f2a7a0", "#f9cfc9"),
  chickenCoated: chunk("#e8743f", "#f3a070"),
  chickenPale: chunk("#f1dcb8", "#fbeedb"),
  chickenCooked: chunk("#b9572a", "#d98a52", "#6b2a10"),
  lamb: chunk("#b8333a", "#f1c9c2"),
  lambCooked: chunk("#7a3a22", "#a8603c", "#4a1e10"),
  mince: `<path d="M-14 3C-14-5-6-9 0-6 6-10 15-5 13 3 10 9-11 9-14 3Z" fill="#c4545a"/><g fill="#e8a2a2"><circle cx="-6" cy="-1" r="1.600"/><circle cx="2" cy="2" r="1.600"/><circle cx="7" cy="-3" r="1.400"/><circle cx="-1" cy="-4" r="1.200"/></g>`,
  minceCooked: `<path d="M-14 3C-14-5-6-9 0-6 6-10 15-5 13 3 10 9-11 9-14 3Z" fill="#7a3f24"/><g fill="#a8653e"><circle cx="-6" cy="-1" r="1.600"/><circle cx="2" cy="2" r="1.600"/><circle cx="7" cy="-3" r="1.400"/></g>`,
  drumstick: `<path d="M-20 0C-20-12-2-14 6-6L18-2 20-6 24-3 22 1 24 5 19 5 17 1 6 4C-2 12-20 12-20 0Z" fill="#f2a7a0"/><path d="M-12-4Q-6-7 0-4" stroke="#f9cfc9" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  drumstickCoated: `<path d="M-20 0C-20-12-2-14 6-6L18-2 20-6 24-3 22 1 24 5 19 5 17 1 6 4C-2 12-20 12-20 0Z" fill="#e0582e"/><path d="M-12-4Q-6-7 0-4" stroke="#f08a5c" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  drumstickCooked: `<path d="M-20 0C-20-12-2-14 6-6L18-2 20-6 24-3 22 1 24 5 19 5 17 1 6 4C-2 12-20 12-20 0Z" fill="#b8401c"/><path d="M-14-6L-9 4M-6-8L-1 5M2-6L4 2" stroke="#4a160a" stroke-width="2" stroke-linecap="round"/>`,
  fish: `<path d="${FISH}" fill="#f4efe6"/><path d="M-17 0C-10-9 10-9 17-2" stroke="#9aa5ad" stroke-width="2" fill="none"/>`,
  fishCoated: `<path d="${FISH}" fill="#f2cf4a"/><path d="M-17 0C-10-9 10-9 17-2" stroke="#a8963a" stroke-width="2" fill="none"/>`,
  fishCooked: `<path d="${FISH}" fill="#e0a83e"/><path d="M-17 0C-10-9 10-9 17-2" stroke="#9a6a22" stroke-width="2" fill="none"/>`,
  egg: `<ellipse rx="10" ry="12" fill="#fbf7ee"/><path d="M-4-9Q1-11 5-6" stroke="#fff" stroke-width="2" fill="none"/><path d="M-3-2V5M3-3V4" stroke="#d9cdb0" stroke-width="1.200"/>`,
  eggFried: `<ellipse rx="10" ry="12" fill="#e7a83e"/><path d="M-4-9Q1-11 5-6" stroke="#f3c770" stroke-width="2" fill="none"/><path d="M-3-2V5M3-3V4" stroke="#a8641c" stroke-width="1.200"/>`,
  cauli: `<circle cx="-6" cy="-3" r="7" fill="#f6f1e2"/><circle cx="6" cy="-3" r="7" fill="#f6f1e2"/><circle cy="-8" r="6.500" fill="#fdfaf0"/><path d="M-3 2H3L2 9H-2Z" fill="#b9c98a"/>`,
  cauliGold: `<circle cx="-6" cy="-3" r="7" fill="#efc24e"/><circle cx="6" cy="-3" r="7" fill="#e9b53e"/><circle cy="-8" r="6.500" fill="#f5cf62"/><path d="M-3 2H3L2 9H-2Z" fill="#b99a4a"/>`,
  okra: `<circle r="8" fill="#5f9a3a"/><circle r="5" fill="#d3e7ac"/><g fill="#f6f1e2"><circle cy="-2.600" r="1.100"/><circle cx="2.400" cy=".800" r="1.100"/><circle cx="-2.400" cy=".800" r="1.100"/></g>`,
  okraCooked: `<circle r="8" fill="#4d7a2a"/><circle r="5" fill="#a8b860"/><g fill="#6b4a1e"><circle cy="-2.600" r="1.100"/><circle cx="2.400" cy=".800" r="1.100"/><circle cx="-2.400" cy=".800" r="1.100"/></g>`,
  pea: pod("#6fb33f", 5, 5, "#a8dc7a"),
  chickpea: `<circle r="6" fill="#e2bf7c"/><path d="M-2-5Q2 0-1 5" stroke="#c49a55" fill="none" stroke-width="1.200"/>`,
  bean: pod("#8e2a22", 8, 5, "#b8574c"),
  sprout: `${pod("#7fae46", 5, 3.5, "#a8cf72")}<path d="M4 0q6 2 8 7" stroke="#f2ecd0" stroke-width="1.500" fill="none"/>`,
  spinach: `<path d="M-14 4C-10-10 10-12 14-2 6 8-6 10-14 4Z" fill="#3f8a32"/><path d="M-12 3Q0-2 12-2" stroke="#7cc15e" stroke-width="1.500" fill="none"/>`,
  pepper: `<rect x="-9" y="-9" width="18" height="18" rx="4" fill="#4f9a34"/><path d="M-5-5h6" stroke="#8fd16a" stroke-width="2" stroke-linecap="round"/>`,
  pepperRed: `<rect x="-9" y="-9" width="18" height="18" rx="4" fill="#d8402a"/><path d="M-5-5h6" stroke="#f08a6a" stroke-width="2" stroke-linecap="round"/>`,
  eggplant: `<path d="M-16 4C-16-8 4-12 14-4 20 2 12 10 0 9-10 9-16 8-16 4Z" fill="#5b2a6e"/><path d="M-8-3Q0-7 8-4" stroke="#8a5a9e" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M12-5l7-5 2 5-5 4Z" fill="#4f8a32"/>`,
  eggplantCharred: `<path d="M-16 4C-16-8 4-12 14-4 20 2 12 10 0 9-10 9-16 8-16 4Z" fill="#2a1d22"/><g fill="#8a8580"><circle cx="-8" cy="-2" r="1.500"/><circle cx="2" cy="3" r="1.200"/><circle cx="6" cy="-4" r="1"/></g><path d="M12-5l7-5 2 5-5 4Z" fill="#3a4a22"/>`,
  mashedEggplant: `<path d="M-15 4C-16-5-6-9 0-6 7-10 16-4 13 4 10 9-12 9-15 4Z" fill="#9a7a4a"/><path d="M-8 0Q0-4 8 0" stroke="#6b4a2a" stroke-width="2" fill="none"/>`,
  garlic: `<path d="M0-9C6-6 7 4 0 8-7 4-6-6 0-9Z" fill="#f6f0e0" stroke="#d9cdb0" stroke-width="1.500"/>`,
  ginger: `<path d="M-12 2C-12-4-6-6-3-3-2-9 4-9 5-4 10-6 14-1 11 3 8 7-9 8-12 2Z" fill="#d9b178"/>`,
  greenChilli: `<path d="M-14 2C-6 6 8 4 14-4" stroke="#3f9a2f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14-4l4-4" stroke="#6b8a2a" stroke-width="2" stroke-linecap="round"/>`,
  redChilli: `<path d="M-14 2C-6 6 8 4 14-4" stroke="#a8231b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-6 3l2-3M2 3l2-3" stroke="#6e130d" stroke-width="1.200"/><path d="M14-4l4-4" stroke="#6b5a2a" stroke-width="2" stroke-linecap="round"/>`,
  curryLeaf: leaf("#2f6b26", "#6ea84f"),
  mint: `<path d="M-9 0C-9-8 9-8 9 0 9 7-9 7-9 0Z" fill="#4fa84a"/><path d="M-9 0H9M-3 0l-3-4M3 0l3-4M-3 0l-3 4M3 0l3 4" stroke="#8fd16a" stroke-width="1"/>`,
  coriander: `<path d="M0 0C-8-2-8-9-2-9 0-12 6-11 5-6 9-6 9 0 0 0Z" fill="#4f9a3a"/><path d="M0 0V6" stroke="#4f8a32" stroke-width="1.500"/>`,
  bayLeaf: leaf("#8a8a3a", "#b5b56a", 14, 5),
  cardamom: pod("#9bb86a", 6, 3.500, "#c3d99a"),
  clove: `<path d="M0-5V6" stroke="#5a3420" stroke-width="2.500" stroke-linecap="round"/><circle cy="-6" r="2.800" fill="#6e4028"/>`,
  cinnamon: `<rect x="-13" y="-3.500" width="26" height="7" rx="3.500" fill="#a0592b"/><path d="M-11 0H11" stroke="#7a3f1c" stroke-width="1.200"/>`,
  peanut: pod("#d9a46a", 5.500, 4, "#efc993"),
  peanutGold: pod("#a8652e", 5.500, 4, "#c98a4e"),
  almond: pod("#c98d55", 7, 4, "#e3b47e"),
  pistachio: pod("#8fb84e", 5, 3, "#c3df8a"),
  raisin: pod("#5a2d3c", 4, 3, "#7e4a5a"),
  carrot: `<path d="M-12-3L10 2M-10 3L12-2M-6-6L8 6M-12 6L4-6" stroke="#f08a24" stroke-width="3" stroke-linecap="round"/>`,
  cucumber: `<circle r="9" fill="#3f8a32"/><circle r="7.500" fill="#d9efb8"/><g fill="#f6f1d8"><circle cx="-2" cy="-1" r="1"/><circle cx="2" cy="1" r="1"/><circle cx="0" cy="-3" r="1"/></g>`,
  coconut: `<path d="M-12 4C-10-6 10-8 12 2Z" fill="#fffdf6" stroke="#6b4a2f" stroke-width="2.500"/>`,
  lemon: `<path d="M-11 4A12 12 0 0 1 11 4Z" fill="#f6dd4c"/><path d="M-7 3L0-5L7 3M0-5V3" stroke="#fff7c2" stroke-width="1.200" fill="none"/>`,
  mango: `<path d="M-11-6L9-8 12 6-9 8Z" fill="#f6a623"/><path d="M-6-3L6-4" stroke="#ffd27a" stroke-width="2" stroke-linecap="round"/>`,
  doughBall: ball("#efdcae", "#fbf1d8"),
  kofta: ball("#efe3c6", "#fbf5e6"),
  koftaFried: ball("#b9772f", "#d99a52"),
  bonda: ball("#f2dc96", "#fbedc0"),
  bondaFried: ball("#d6952f", "#efb85a"),
  jamun: ball("#f0dcb8", "#fbefd8", 9),
  rasgulla: ball("#fbf8ee", "#ffffff", 8),
  rasgullaPuffed: ball("#f6eedb", "#ffffff", 13, `<ellipse cy="9" rx="9" ry="2.500" fill="#e8d9b8" opacity=".6"/>`),
  chhena: `<g fill="#fbf8ee"><circle cx="-6" cy="0" r="5"/><circle cx="2" cy="-3" r="5.500"/><circle cx="6" cy="3" r="4"/><circle cx="-1" cy="4" r="3.500"/></g>`,
  jamunFried: ball("#5a2414", "#8a4a2e", 9),
  baati: ball("#ead1a0", "#f6e6c4", 11),
  baatiBaked: ball("#c98a3c", "#e3ad62", 11, `<path d="M-5-4L0 1 4-5M-2 4L3 1" stroke="#7a4a1c" stroke-width="1.500" fill="none"/>`),
  samosa: `<path d="${SAMOSA}" fill="#f3e2b8" stroke="#e3cd96" stroke-width="2" stroke-linejoin="round"/>`,
  samosaFried: `<path d="${SAMOSA}" fill="#d99a3a" stroke="#c07f25" stroke-width="2" stroke-linejoin="round"/><g fill="#efc070"><circle cx="-4" cy="4" r="1.200"/><circle cx="3" cy="0" r="1.200"/><circle cx="5" cy="6" r="1"/></g>`,
  pakora: `<path d="${PAKORA}" fill="#f0d28a"/>`,
  pakoraFried: `<path d="${PAKORA}" fill="#c8741f"/><path d="M-7-2Q0-6 7 0M-5 4Q2 1 8 5" stroke="#e9a54a" stroke-width="1.600" fill="none"/>`,
  vada: `<path d="${RING}" fill="#f0dcae" fill-rule="evenodd"/>`,
  vadaFried: `<path d="${RING}" fill="#c98431" fill-rule="evenodd"/><path d="M-9-4Q-4-8 2-8" stroke="#e8ad5a" stroke-width="1.600" fill="none"/>`,
  gatte: `<rect x="-11" y="-6" width="22" height="12" rx="5" fill="#e8c35a"/><g fill="#c99a2e"><circle cx="-4" cy="-1" r="1.100"/><circle cx="3" cy="2" r="1.100"/><circle cx="6" cy="-2" r="1"/></g>`,
  tikki: disc("#f3dc8c", "#e2c46c"),
  tikkiFried: disc("#d38d2e", "#b9731f"),
  idli: `<ellipse cy="2" rx="15" ry="6" fill="#ece6d6"/><ellipse rx="14" ry="7" fill="#fbf8f0"/><ellipse cy="-2" rx="8" ry="2.500" fill="#fff"/>`,
  dhokla: `<rect x="-11" y="-9" width="22" height="18" rx="2" fill="#f2cf4a"/><g fill="#d9a92a"><circle cx="-4" cy="-3" r="1.200"/><circle cx="4" cy="2" r="1.200"/><circle cx="-2" cy="5" r="1"/></g><g fill="#2a2a2a"><circle cx="5" cy="-5" r=".900"/><circle cx="-6" cy="3" r=".900"/></g><path d="M-3-7l3 2" stroke="#3f8a32" stroke-width="1.500"/>`,
  khandvi: `<circle r="9" fill="#f2cf4a"/><path d="M0 0a3 3 0 1 1 3 3 6 6 0 1 1-6-6" stroke="#d9a92a" stroke-width="1.500" fill="none"/><circle cx="4" cy="-5" r=".900" fill="#2a2a2a"/>`,
  bhatura: `<ellipse rx="17" ry="6" fill="#f3e6c4"/>`,
  bhaturaPuffed: `<path d="M-19 4C-17-15 17-15 19 4Z" fill="#e6b45a"/><ellipse cy="4" rx="19" ry="4" fill="#d69b3c"/><path d="M-9-6Q0-10 9-6" stroke="#f3d08a" stroke-width="2" fill="none"/>`,
  pav: `<path d="M-16 6V-2C-16-10 0-10 0-4 0-10 16-10 16-2V6Z" fill="#e7a95a"/><path d="M-16 2H16V8H-16Z" fill="#f6e3bf"/>`,
  kebab: `${KEBAB}<rect x="-22" y="-6" width="44" height="12" rx="6" fill="#d98b84"/>`,
  kebabCooked: `${KEBAB}<rect x="-22" y="-6" width="44" height="12" rx="6" fill="#8a4a24"/><path d="M-14-6V6M-4-6V6M6-6V6M16-6V6" stroke="#4a220e" stroke-width="2"/>`,
  rice: `<g fill="#fffdf6" stroke="#e8e0cc" stroke-width=".800"><ellipse cx="-6" cy="-2" rx="4.500" ry="1.800" transform="rotate(-20 -6 -2)"/><ellipse cx="4" cy="-3" rx="4.500" ry="1.800" transform="rotate(25 4 -3)"/><ellipse cx="-1" cy="3" rx="4.500" ry="1.800" transform="rotate(5 -1 3)"/><ellipse cx="8" cy="3" rx="4.500" ry="1.800" transform="rotate(-35 8 3)"/></g>`,
  teaLeaves: `<g fill="#3a2414"><ellipse cx="-4" cy="-1" rx="3" ry="1.500"/><ellipse cx="3" cy="-2" rx="3" ry="1.500" transform="rotate(30 3 -2)"/><ellipse cx="0" cy="3" rx="3" ry="1.500" transform="rotate(-20 0 3)"/><ellipse cx="6" cy="3" rx="2.500" ry="1.200"/></g>`,
  jaggery: cube("#b8742a", "#9a5c1c", "#844c14"),
  tamarind: `<path d="M-13 2C-14-6-5-9 0-6 7-10 15-4 12 2 10 8-11 8-13 2Z" fill="#6b3418"/><path d="M-6-1Q0-5 6-1" stroke="#8a4a26" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
  farsan: `<g stroke="#e8b04a" stroke-width="2.500" stroke-linecap="round"><path d="M-12-2L-2 2M-6 4L6 0M2-4L12-1M-10 5L-4 6M4 5L12 6"/></g><g fill="#a8652e"><circle cx="-2" cy="-4" r="2"/><circle cx="7" cy="3" r="2"/></g>`,
  vegetables: `<rect x="-12" y="-4" width="9" height="9" rx="2" fill="#f08a24"/><circle cx="5" cy="-2" r="4.500" fill="#6fb33f"/><rect x="0" y="2" width="9" height="7" rx="2" fill="#f3e2b8"/><circle cx="-6" cy="6" r="3.500" fill="#6fb33f"/>`,
  drumstickVeg: `<rect x="-16" y="-3" width="32" height="6" rx="3" fill="#6b8a2a"/><path d="M-10-3V3M-2-3V3M6-3V3" stroke="#4f6a1c" stroke-width="1.200"/>`,
} satisfies Record<string, string>;

export type Item = keyof typeof items;
/** @deprecated use Item */
export type DropItem = Item;

/** What each item looks like once browned, fried or grilled */
const cookedOf: Partial<Record<Item, Item>> = {
  onion: "onionGold", potato: "potatoGold", chicken: "chickenCooked", chickenCoated: "chickenCooked", lamb: "lambCooked",
  mince: "minceCooked", drumstick: "drumstickCooked", drumstickCoated: "drumstickCooked", fish: "fishCooked", fishCoated: "fishCooked",
  egg: "eggFried", cauli: "cauliGold", okra: "okraCooked", eggplant: "eggplantCharred", peanut: "peanutGold", kofta: "koftaFried",
  bonda: "bondaFried", jamun: "jamunFried", baati: "baatiBaked", samosa: "samosaFried", pakora: "pakoraFried", vada: "vadaFried",
  tikki: "tikkiFried", bhatura: "bhaturaPuffed", kebab: "kebabCooked", paneer: "paneerGrilled", paneerCoated: "paneerGrilled",
};
/** What each item looks like once coated in a marinade or spice */
const coatedOf: Partial<Record<Item, Item>> = {
  chicken: "chickenCoated", paneer: "paneerCoated", fish: "fishCoated", drumstick: "drumstickCoated", cauli: "cauliGold",
};

/* ───────────────────────── Scene types ───────────────────────── */

type Span = { from: number; to: number };
type Base = {
  seconds: number;
  /** A small timer in the corner that sweeps once over the scene: for soaking, resting, marinating */
  timer?: boolean;
};

export type Drop = { item: Item; at: number; x: number; y?: number; then: "float" | "melt" | "sink"; size?: number };

/** Times are seconds from the start of the scene. */
export type PanScene = Base & {
  scene: "pan";
  /** kadai (default), pot, bowl (no heat), small (tadka pan) */
  vessel?: "kadai" | "pot" | "bowl" | "small";
  /** Liquid already in the pan when the scene opens */
  contents?: string;
  /** Contents change to this colour */
  turns?: { color: string; from: number; to: number };
  /** Solid items dropped in. "float" stays on the surface, "melt" leaves a pool, "sink" disappears. */
  drops?: Drop[];
  /** Floating items turn golden (fried, browned, seared) */
  browns?: Span;
  /** Floating items take on a marinade colour */
  coats?: Span;
  powders?: { color: string; at: number; x?: number; stay?: boolean }[];
  /** Whole seeds that land in hot fat and sizzle; pop makes them jump */
  seeds?: { color: string; at: number; pop?: boolean; size?: number }[];
  pours?: { color: string; at: number; fills?: boolean; swirl?: boolean; from?: "jug" | "tadka"; seeds?: string }[];
  /** Palms rubbing dried herbs over the pan */
  crush?: { color: string; from: number; to: number };
  stir?: Span & { tool?: "spoon" | "whisk" | "fork" };
  mash?: Span;
  lid?: { at: number; off?: number };
  bubbles?: boolean;
  /** Fat bubbling around fried items */
  sizzle?: boolean;
  /** Droplets of fat appearing at the edge */
  oilFrom?: number;
};
export type BlenderScene = Base & {
  scene: "blender";
  chunks: string[];
  color: string;
  /** When the motor starts. Later than the scene's length means the jar is only being filled. */
  at?: number;
  /** Chunks drop in one at a time */
  loads?: boolean;
};
export type CookerScene = Base & { scene: "cooker"; whistles: number[] };
export type SteamerScene = Base & { scene: "steamer"; holds: "idli" | "dhokla"; batter: string; fill?: number; close: number; open?: number };
export type TawaScene = Base & {
  scene: "tawa";
  bread: "roti" | "paratha" | "thepla" | "dosa" | "naan" | "pav" | "tikki";
  /** Ladle spreads the batter in a spiral (dosa) */
  pour?: number;
  oil?: number;
  /** Bread turns from raw to cooked, with brown spots */
  spots?: number;
  flip?: number;
  puff?: number;
  brush?: { at: number; color: string };
  fill?: { at: number; color: string };
  /** Rolled up (dosa) */
  fold?: number;
};
export type BoardScene = Base & {
  scene: "board";
  action: "knead" | "roll" | "shape" | "chop" | "skewer" | "score" | "grate" | "cut" | "fill" | "rest" | "pound" | "spread";
  /** Dough, batter or filling colour */
  color?: string;
  item?: Item;
  items?: Item[];
  count?: number;
  /** What a filled dough turns into */
  becomes?: Item;
  pattern?: "squares" | "strips" | "rolls" | "slices";
};
export type GrillScene = Base & { scene: "grill"; mode: "grill" | "oven" | "flame"; items: Item[]; browns?: Span; flip?: number };
export type ChillScene = Base & { scene: "chill"; color: string; items?: Item[] };
export type ServeScene = Base & {
  scene: "serve";
  dish?: "bowl" | "plate" | "glass" | "cup" | "stack";
  gravy?: string;
  /** @deprecated use items */
  paneer?: boolean;
  items?: Item[];
  garnish?: string;
  side?: "naan" | "rice" | "pav" | "lemon" | "chutney";
  /** Rice or poha piled on a plate */
  mound?: string;
  dips?: string[];
  ice?: boolean;
};
export type Scene = PanScene | BlenderScene | CookerScene | SteamerScene | TawaScene | BoardScene | GrillScene | ChillScene | ServeScene;

export type StepVisual = {
  /** Shown under the animation, and used as its text alternative */
  caption: string;
  /** Second to freeze on for people who prefer reduced motion */
  poster: number;
  scenes: Scene[];
};

/* ───────────────────────── Timing ───────────────────────── */

type Point = [time: number, value: string | number];

const n = (v: number) => String(Math.round(v * 1000) / 1000);

/** Animation helpers for one scene, placed at `start` in a loop of `total` seconds. */
function clock(start: number, total: number) {
  const timing = (points: Point[]) => {
    let prev = 0;
    const pts = points.map(([t, v]): Point => {
      prev = Math.max(prev, Math.min(1, Math.max(0, (start + t) / total)));
      return [prev, v];
    });
    if (pts[0][0] > 0) pts.unshift([0, pts[0][1]]);
    if (pts[pts.length - 1][0] < 1) pts.push([1, pts[pts.length - 1][1]]);
    return `dur="${n(total)}s" repeatCount="indefinite" keyTimes="${pts.map((p) => n(p[0])).join(";")}" values="${pts.map((p) => p[1]).join(";")}"`;
  };
  return {
    attr: (name: string, points: Point[]) => `<animate attributeName="${name}" ${timing(points)}/>`,
    transform: (type: "translate" | "scale" | "rotate", points: Point[]) =>
      `<animateTransform attributeName="transform" type="${type}" ${timing(points)}/>`,
    /** Visible only between two times */
    show: (from: number, to: number, fade = 0.25) => {
      const f = Math.max(0, Math.min(fade, (to - from) / 2));
      return `<animate attributeName="opacity" ${timing([[from, 0], [from + f, 1], [to - f, 1], [to, 0]])}/>`;
    },
    /** Fades in at a time and stays */
    appear: (at: number, fade = 0.3) => `<animate attributeName="opacity" ${timing([[at, 0], [at + fade, 1]])}/>`,
  };
}
type Clock = ReturnType<typeof clock>;

/** Small endless motion, independent of the scene timeline */
const idle = (type: "translate" | "rotate" | "scale", values: string, dur: number, begin = 0) =>
  `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}s" begin="${n(begin)}s" repeatCount="indefinite"/>`;

const at = (x: number, y: number, inner: string) => `<g transform="translate(${n(x)} ${n(y)})">${inner}</g>`;
const scaled = (s: number, inner: string) => `<g transform="scale(${s})">${inner}</g>`;

/** An item that can turn into its browned or coated look between two times */
function ingredient(item: Item, c: Clock, browns?: Span, coats?: Span): string {
  let svg = items[item];
  const coated = coats && coatedOf[item];
  if (coated) svg = `<g>${c.attr("opacity", [[coats.from, 1], [coats.to, 0]])}${svg}</g><g opacity="0">${c.attr("opacity", [[coats.from, 0], [coats.to, 1]])}${items[coated]}</g>`;
  const cooked = browns && (cookedOf[item] ?? (coated ? cookedOf[coated] : undefined));
  if (cooked) svg = `<g>${c.attr("opacity", [[browns.from, 1], [browns.to, 0]])}${svg}</g><g opacity="0">${c.attr("opacity", [[browns.from, 0], [browns.to, 1]])}${items[cooked]}</g>`;
  return svg;
}

/* ───────────────────────── Shared pieces ───────────────────────── */

const jug = (color: string) =>
  `<path d="M-30-14H4L10-18 6-10 2 22H-26Z" fill="#fff" stroke="#9aa5ad" stroke-width="2" stroke-linejoin="round"/><path d="M-27 2H4L2 20H-25Z" fill="${color}"/><path d="M-29-8C-46-8-44 16-27 14" fill="none" stroke="#9aa5ad" stroke-width="4"/>`;
const tadkaPan = (color: string, seeds: string) =>
  `<path d="M-30-6H-80" stroke="#6a6a70" stroke-width="6" stroke-linecap="round"/><path d="M-30-8C-28 10 28 10 30-8Z" fill="#3a3a3e"/><ellipse cy="-8" rx="30" ry="7" fill="#55555b"/><ellipse cy="-7" rx="26" ry="5" fill="${color}"/><g fill="${seeds}"><circle cx="-10" cy="-8" r="1.600"/><circle cx="-2" cy="-6" r="1.600"/><circle cx="8" cy="-8" r="1.600"/><circle cx="14" cy="-6" r="1.600"/></g><path d="M-14-9l6-3M4-6l7 2" stroke="#a8231b" stroke-width="3" stroke-linecap="round"/><path d="M-6-4l4-3" stroke="#2f6b26" stroke-width="3" stroke-linecap="round"/>`;

const steam = [132, 162, 192]
  .map((x, i) => `<path d="M${x} 82q-7-9 0-18t0-18" fill="none" stroke="#c9b8a3" stroke-width="3" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.6;0" dur="2.500s" begin="${-i * 0.8}s" repeatCount="indefinite"/>${idle("translate", "0 8;0 -12", 2.5, -i * 0.8)}</path>`)
  .join("");

const flamesAt = (y: number, spread = 1) =>
  [-34, -17, 0, 17, 34]
    .map((x, i) => at(160 + x * spread, y, `<g>${idle("scale", "1 1;1 1.25;.95 .85;1 1", 0.7, -i * 0.17)}<path d="M0-18C8-9 7 0 0 0S-8-9 0-18Z" fill="#f08a24"/><path d="M0-10C4-5 4 0 0 0S-4-5 0-10Z" fill="#ffd45e"/></g>`))
    .join("");
const flames = flamesAt(196);

const hand = `<path d="M-120-11H-34V11H-120Z" fill="#b9794f"/><path d="M-120-14H-62V14H-120Z" fill="#E8841A"/><path d="M-40-11C-24-15 18-13 30-7 37-3 37 4 30 6 14 11-24 13-40 11Z" fill="#c98a5e"/><path d="M4-2H28M2 3H27" stroke="#a5683f" stroke-width="1.500" stroke-linecap="round"/>`;
/** A pair of palms rubbing together around a point */
const palms = (x: number, y: number, extra = "") => {
  const rub = (flip: number) => idle("translate", `${-9 * flip} 0;${9 * flip} 0;${-9 * flip} 0`, 0.7);
  return `<g>${rub(-1)}${at(x - 4, y + 10, `<g transform="scale(-1 1) rotate(-9)">${hand}</g>`)}</g>${extra}<g>${rub(1)}${at(x + 4, y - 10, `<g transform="rotate(9)">${hand}</g>`)}</g>`;
};

/** A timer dial whose hand sweeps once over the scene */
const timerBadge = (c: Clock, seconds: number) =>
  at(286, 34, `<circle r="20" fill="#fff" stroke="#E8841A" stroke-width="3"/><path d="M0-20V-15M20 0H15M0 20V15M-20 0H-15" stroke="#c9b8a3" stroke-width="2"/><rect x="-4" y="-27" width="8" height="5" rx="2" fill="#E8841A"/><g><path d="M0 0V-14" stroke="#171717" stroke-width="2.500" stroke-linecap="round"/>${c.transform("rotate", [[0.2, 0], [seconds - 0.3, 360]])}</g><circle r="2.500" fill="#171717"/>`);

/** Positions on the pan surface, filled in order */
export const SURFACE_Y = 108;

/* ───────────────────────── Pan, pot and bowl ───────────────────────── */

function vesselBody(kind: PanScene["vessel"]): { back: string; heat: boolean } {
  if (kind === "pot") {
    return {
      heat: true,
      back: `<path d="M50 120H64M256 120H270" stroke="#6a6a70" stroke-width="9" stroke-linecap="round"/>
        <path d="M62 104L68 176Q160 190 252 176L258 104Z" fill="#3a3a3e"/><path d="M76 118L80 168" stroke="#6a6a70" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="160" cy="104" rx="98" ry="27" fill="#55555b"/><ellipse cx="160" cy="106" rx="91" ry="23" fill="#242427"/>`,
    };
  }
  if (kind === "bowl") {
    return {
      heat: false,
      back: `<ellipse cx="160" cy="182" rx="70" ry="7" fill="#000" opacity=".12"/>
        <path d="M62 104C64 154 108 180 160 180S256 154 258 104Z" fill="#c3c9cf"/><path d="M78 122C86 150 106 163 126 168" fill="none" stroke="#e6eaee" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="160" cy="104" rx="98" ry="27" fill="#e3e6e9"/><ellipse cx="160" cy="106" rx="91" ry="23" fill="#8d949b"/>`,
    };
  }
  return {
    heat: true,
    back: `<path d="M62 104H42M258 104H278" stroke="#6a6a70" stroke-width="9" stroke-linecap="round"/>
      <path d="M62 104C64 154 108 178 160 178S256 154 258 104Z" fill="#3a3a3e"/>
      <path d="M76 122C84 150 106 163 126 168" fill="none" stroke="#6a6a70" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="160" cy="104" rx="98" ry="27" fill="#55555b"/><ellipse cx="160" cy="106" rx="91" ry="23" fill="#242427"/>`,
  };
}

function pan(s: PanScene, c: Clock): string {
  const end = s.seconds;
  let contents = "";
  let floating = "";
  let above = "";

  const surface = (color: string, anim = "", rx = 86, ry = 20) =>
    `<ellipse cx="160" cy="${SURFACE_Y}" rx="${rx}" ry="${ry}" fill="${color}">${anim}</ellipse>`;

  if (s.contents) contents += surface(s.contents);

  for (const d of s.drops ?? []) {
    const y = d.y ?? SURFACE_Y;
    const land = d.at + 0.55;
    const gone = d.then === "float" ? end + 1 : d.then === "melt" ? land + 1.5 : land + 0.9;
    const bob = d.then === "float" ? idle("translate", "0 0;0 -2.500;0 0", 1.6, -d.x / 40) : "";
    if (d.then === "melt") {
      contents += `<g>${c.attr("opacity", [[land, 0], [land + 0.15, 1]])}${surface(
        "#f7cf52",
        c.attr("rx", [[land, 8], [land + 1.5, 72]]) + c.attr("ry", [[land, 3], [land + 1.5, 15]]),
        72, 15,
      )}<path d="M112 106q16-8 34-9" fill="none" stroke="#fdeaa0" stroke-width="3" stroke-linecap="round">${c.attr("opacity", [[land + 1, 0], [land + 1.5, 1]])}</path></g>`;
    }
    const scale = d.then === "float" ? "" : c.transform("scale", [[land, "1"], [gone, d.then === "melt" ? "0.15" : "1.5 .5"]]);
    const body = d.size ? scaled(d.size, ingredient(d.item, c, s.browns, s.coats)) : ingredient(d.item, c, s.browns, s.coats);
    const sizzle = s.sizzle && d.then === "float"
      ? [[-12, -2], [12, 0], [0, 8]].map(([dx, dy], i) => `<circle cx="${dx}" cy="${dy}" r="2" fill="#fff" fill-opacity=".5"><animate attributeName="r" values="1;3.500;1" dur=".6s" begin="${n(-(d.x + i * 17) / 90)}s" repeatCount="indefinite"/></circle>`).join("")
      : "";
    floating += at(d.x, y - 4, `<g opacity="0">${c.attr("opacity", [[d.at, 0], [d.at + 0.12, 1], [Math.max(land, gone - 0.3), 1], [gone, 0]])}<g>${c.transform("translate", [[d.at, "0 -110"], [land, "0 0"], [land + 0.12, "0 -5"], [land + 0.25, "0 0"]])}<g>${bob}<g>${scale}${sizzle}${body}</g></g></g></g>`);
  }

  for (const p of s.pours ?? []) {
    const stop = p.at + 1.6;
    if (p.fills) {
      contents += `<g>${c.attr("opacity", [[p.at + 0.45, 0], [p.at + 0.55, 1]])}${surface(p.color, c.attr("rx", [[p.at + 0.5, 10], [stop, 86]]) + c.attr("ry", [[p.at + 0.5, 3], [stop, 20]]))}</g>`;
    }
    const vessel = p.from === "tadka"
      ? at(190, 40, `<g>${c.transform("rotate", [[p.at, 0], [p.at + 0.35, -32], [stop - 0.1, -32], [stop + 0.3, 0]])}${tadkaPan(p.color, p.seeds ?? "#3a2414")}</g>`)
      : at(128, 36, `<g>${c.transform("rotate", [[p.at, 0], [p.at + 0.35, 38], [stop - 0.1, 38], [stop + 0.3, 0]])}${jug(p.color)}</g>`);
    above += `<g opacity="0">${c.show(p.at, stop + 0.3)}
      <rect x="${p.from === "tadka" ? 160 : 146}" y="32" width="8" height="76" rx="4" fill="${p.color}">${c.attr("height", [[p.at + 0.3, 0], [p.at + 0.5, 76], [stop - 0.1, 76]])}${c.attr("opacity", [[stop - 0.1, 1], [stop, 0]])}</rect>
      ${vessel}</g>`;
    if (p.from === "tadka") {
      // The tempering lands on top: a sheen of fat, spices and a burst of sizzle
      contents += `<g opacity="0">${c.appear(p.at + 0.6)}<ellipse cx="160" cy="${SURFACE_Y}" rx="40" ry="9" fill="${p.color}" opacity=".7">${c.attr("rx", [[p.at + 0.6, 6], [stop, 52]])}</ellipse>
        <g fill="${p.seeds ?? "#3a2414"}"><circle cx="146" cy="106" r="1.800"/><circle cx="158" cy="110" r="1.800"/><circle cx="170" cy="104" r="1.800"/><circle cx="182" cy="109" r="1.800"/><circle cx="136" cy="110" r="1.800"/></g>
        <path d="M150 104l8-3M172 110l9 2" stroke="#a8231b" stroke-width="3.500" stroke-linecap="round"/><path d="M162 112l6-4M140 104l5 4" stroke="#2f6b26" stroke-width="3.500" stroke-linecap="round"/></g>`;
      above += [[140, 100], [164, 96], [186, 102], [152, 112], [176, 114]]
        .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" fill-opacity=".6" opacity="0">${c.show(p.at + 0.6, stop + 1.4, 0.1)}<animate attributeName="r" values="1;5;1" dur=".4s" begin="${n(-i * 0.09)}s" repeatCount="indefinite"/></circle>`)
        .join("");
    }
  }

  if (s.turns) contents += surface(s.turns.color, c.attr("opacity", [[s.turns.from, 0], [s.turns.to, 1]]));

  for (const p of s.pours ?? []) {
    if (!p.swirl) continue;
    const from = p.at + 0.5;
    contents += `<path d="M160 108c10-5 20 1 12 6-12 8-40 4-38-6 3-13 52-15 66-3 12 12-20 20-46 18" fill="none" stroke="${p.color}" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100">${c.attr("stroke-dashoffset", [[from, 100], [from + 1.5, 0]])}${c.attr("opacity", [[from, 0], [from + 0.1, 1]])}</path>`;
  }

  if (s.oilFrom !== undefined) {
    const from = s.oilFrom;
    contents += [[88, 104, 8], [99, 118, 6], [124, 123, 9], [205, 121, 8], [226, 113, 7], [233, 103, 5], [196, 94, 6], [112, 95, 6], [160, 125, 5]]
      .map(([x, y, r], i) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${n(r * 0.42)}" fill="#ffab2e" stroke="#ffd98a" stroke-width="1">${c.attr("opacity", [[from + i * 0.12, 0], [from + i * 0.12 + 0.5, 1]])}</ellipse>`)
      .join("");
  }

  for (const sd of s.seeds ?? []) {
    const r = sd.size ?? 2;
    contents += Array.from({ length: 16 }, (_, i) => {
      const x = 104 + ((i * 41) % 112);
      const y = SURFACE_Y - 12 + ((i * 23) % 26);
      const t = sd.at + i * 0.03;
      const jump = sd.pop && i % 3 === 0 ? idle("translate", "0 0;0 -16;0 0;0 0", 0.9, -i * 0.21) : idle("translate", "0 0;0 -1.500;0 0", 0.3, -i * 0.07);
      return `<g opacity="0">${c.attr("opacity", [[t + 0.3, 0], [t + 0.35, 1]])}<g>${c.transform("translate", [[t, `0 -70`], [t + 0.35, "0 0"]])}<g>${jump}<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${n(r * 0.8)}" fill="${sd.color}"/></g></g></g>`;
    }).join("");
    contents += [[118, 102], [150, 114], [186, 100], [206, 114]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff" fill-opacity=".55" opacity="0">${c.show(sd.at + 0.4, Math.min(end, sd.at + 3.5), 0.1)}<animate attributeName="r" values="1;4;1" dur=".5s" begin="${n(-i * 0.13)}s" repeatCount="indefinite"/></circle>`)
      .join("");
  }

  if (s.bubbles) {
    contents += [[112, 106], [140, 117], [176, 102], [204, 112], [152, 98], [188, 119]]
      .map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-opacity=".7" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.100s" begin="${n(-i * 0.37)}s" repeatCount="indefinite"/><animate attributeName="rx" values="1;7" dur="1.100s" begin="${n(-i * 0.37)}s" repeatCount="indefinite"/><animate attributeName="ry" values="1;4" dur="1.100s" begin="${n(-i * 0.37)}s" repeatCount="indefinite"/></ellipse>`)
      .join("");
  }

  const sprinkle = (color: string, from: number, count: number, gap: number, x: number, top: number, stay = false) =>
    Array.from({ length: count }, (_, i) => {
      const t = from + i * gap;
      const dx = ((i * 37) % 44) - 22;
      const life: Point[] = stay ? [[t, 0], [t + 0.05, 1]] : [[t, 0], [t + 0.05, 1], [t + 1.2, 1], [t + 1.6, 0]];
      return at(x + dx, SURFACE_Y - 4 + ((i * 13) % 14) - 4, `<ellipse rx="2.600" ry="1.700" fill="${color}" opacity="0">${c.attr("opacity", life)}${c.transform("translate", [[t, `${n(-dx * 0.6)} ${top - SURFACE_Y}`], [t + 0.5, "0 0"]])}</ellipse>`);
    }).join("");

  for (const p of s.powders ?? []) {
    const x = p.x ?? 160;
    above += sprinkle(p.color, p.at + 0.35, 22, 0.04, x, 48, p.stay);
    above += `<g opacity="0">${c.show(p.at, p.at + 1.6)}${at(x, 40, `<g>${c.transform("rotate", [[p.at + 0.2, 0], [p.at + 0.45, -28], [p.at + 1.4, -28]])}<path d="M10 0L74-20" stroke="#8b949b" stroke-width="5" stroke-linecap="round"/><ellipse rx="17" ry="8" fill="#b6bec4"/><ellipse cy="-2" rx="13" ry="5" fill="${p.color}">${c.attr("opacity", [[p.at + 0.4, 1], [p.at + 1.3, 0]])}</ellipse></g>`)}</g>`;
  }

  if (s.crush) {
    const { from, to, color } = s.crush;
    above += sprinkle(color, from + 0.4, 26, (to - from - 1) / 26, 160, 62);
    above += `<g opacity="0">${c.show(from, to)}${palms(160, 44)}</g>`;
  }

  if (s.mash) {
    const { from, to } = s.mash;
    const pts: Point[] = [[from, "0 -60"]];
    for (let t = from + 0.3, down = true; t < to - 0.3; t += 0.35, down = !down) pts.push([t, down ? "0 0" : "0 -26"]);
    pts.push([to, "0 -60"]);
    above += `<g opacity="0">${c.show(from, to, 0.2)}<g>${c.transform("translate", pts)}<path d="M160 104V20" stroke="#a8743c" stroke-width="7" stroke-linecap="round"/><rect x="134" y="100" width="52" height="9" rx="3" fill="#9aa5ad"/><path d="M142 101v7M152 101v7M162 101v7M172 101v7" stroke="#6b757c" stroke-width="2"/></g></g>`;
  }

  if (s.stir) {
    const { from, to } = s.stir;
    const tool = s.stir.tool ?? "spoon";
    const turns = Math.max(1, Math.round((to - from) / (tool === "whisk" ? 0.7 : 1.3)));
    const path: Point[] = [[from, "0 -70"]];
    for (let i = 0; i <= turns * 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      path.push([from + 0.3 + (i / (turns * 12)) * (to - from - 0.6), `${n(Math.cos(a) * (tool === "whisk" ? 30 : 46))} ${n(Math.sin(a) * 9)}`]);
    }
    path.push([to, "0 -70"]);
    const look = tool === "whisk"
      ? `<path d="M160 112C146 96 150 80 162 76M160 112C174 96 170 80 158 76M160 112C152 92 156 80 160 76M160 112C168 92 164 80 160 76" fill="none" stroke="#b6bec4" stroke-width="2.500"/><path d="M160 78L182 4" stroke="#6b757c" stroke-width="7" stroke-linecap="round"/>`
      : tool === "fork"
        ? `<path d="M152 110V92M158 110V92M164 110V92M170 110V92" stroke="#b6bec4" stroke-width="3" stroke-linecap="round"/><path d="M150 92H172L161 80Z" fill="#b6bec4"/><path d="M161 82L190 6" stroke="#b6bec4" stroke-width="6" stroke-linecap="round"/>`
        : `<ellipse cx="160" cy="110" rx="17" ry="4.500" fill="#fff" opacity=".28"/><path d="M152 110L157 78H171L170 110Z" fill="#c08a4e"/><path d="M164 80L196 2" stroke="#a8743c" stroke-width="7" stroke-linecap="round"/>`;
    above += `<g opacity="0">${c.show(from, to, 0.2)}<g>${c.transform("translate", path)}${look}</g></g>`;
  }

  if (s.lid) {
    const { at: on, off } = s.lid;
    const moves: Point[] = [[on, "0 -90"], [on + 0.5, "0 0"]];
    if (off !== undefined) moves.push([off, "0 0"], [off + 0.5, "0 -90"]);
    above += `<g opacity="0">${off !== undefined ? c.show(on, off + 0.5, 0.15) : c.appear(on, 0.15)}<g>${c.transform("translate", moves)}<path d="M60 106C64 60 256 60 260 106Z" fill="#6a6a70"/><path d="M84 92C104 76 130 70 150 69" fill="none" stroke="#8a8a90" stroke-width="5" stroke-linecap="round"/><rect x="146" y="54" width="28" height="12" rx="6" fill="#2e2e32"/></g></g>`;
  }

  const body = vesselBody(s.vessel);
  const scene = `${body.heat ? flames : ""}${body.back}${contents}${floating}${s.bubbles ? steam : ""}${above}`;
  return s.vessel === "small" ? `<g transform="translate(160 160) scale(.72) translate(-160 -150)">${scene}</g>` : scene;
}

/* ───────────────────────── Other scenes ───────────────────────── */

function blender(s: BlenderScene, c: Clock): string {
  const start = s.at ?? 0.9;
  const running = start < s.seconds;
  const chunks = s.chunks
    .map((color, i) => {
      const dot = `<circle cx="${130 + ((i * 23) % 62)}" cy="${112 + ((i * 17) % 26)}" r="9" fill="${color}"/>`;
      if (!s.loads) return dot;
      const t = 0.2 + i * 0.35;
      return `<g opacity="0">${c.appear(t, 0.1)}<g>${c.transform("translate", [[t, "0 -90"], [t + 0.4, "0 0"]])}${dot}</g></g>`;
    })
    .join("");
  const blades = `<path d="M-20-5L0 0 20-5M-15 4L0 0 15 4" stroke="#6b757c" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  const shake = running && !s.loads ? `<animateTransform attributeName="transform" type="translate" values="0 0;1.200 0;-1.200 0;0 0" dur=".14s" repeatCount="indefinite"/>` : "";
  return `<g>${shake}
    <path d="M114 36H206L196 146H124Z" fill="#fff" fill-opacity=".75" stroke="#9aa5ad" stroke-width="3" stroke-linejoin="round"/>
    <path d="M206 52C238 52 234 112 200 110" fill="none" stroke="#9aa5ad" stroke-width="7"/>
    <g>${running ? c.attr("opacity", [[start, 1], [start + 1.2, 0]]) : ""}${chunks}</g>
    ${running ? `<path d="M119 88Q160 88 201 88L196 144H124Z" fill="${s.color}" opacity="0">${c.attr("opacity", [[start, 0], [start + 1.2, 1]])}<animate attributeName="d" values="M119 84Q160 104 201 84L196 144H124Z;M119 90Q160 112 201 90L196 144H124Z;M119 84Q160 104 201 84L196 144H124Z" dur=".500s" repeatCount="indefinite"/></path>` : ""}
    <g transform="translate(160 138)">${running ? `<g>${c.attr("opacity", [[start, 1], [start + 0.05, 0]])}${blades}</g><g opacity="0">${c.appear(start, 0.05)}<animateTransform attributeName="transform" type="scale" values="1 1;-1 1;1 1" dur=".200s" repeatCount="indefinite"/>${blades}</g>` : blades}</g>
    <rect x="108" y="24" width="104" height="14" rx="5" fill="#3a3a3e"/></g>
    <path d="M122 148H198L210 190H110Z" fill="#3a3a3e"/><circle cx="160" cy="170" r="9" fill="#E8841A"/><path d="M160 170V163" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>
    ${running ? `<g opacity="0">${c.appear(start, 0.1)}<path d="M98 58l-12-5M96 78H82M222 58l12-5M224 78h14" stroke="#c9b8a3" stroke-width="3" stroke-linecap="round"><animate attributeName="opacity" values="1;.2;1" dur=".3s" repeatCount="indefinite"/></path></g>` : ""}`;
}

function cooker(s: CookerScene, c: Clock): string {
  const jets = s.whistles
    .map((t) => `<g opacity="0">${c.show(t, t + 1.1, 0.1)}<path d="M160 44q-10-14 0-26t0-26M150 44q-18-10-16-30M170 44q18-10 16-30" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/></g>`)
    .join("");
  const lift: Point[] = [[0, "0 0"]];
  for (const t of s.whistles) lift.push([t, "0 0"], [t + 0.15, "0 -7"], [t + 0.9, "0 -7"], [t + 1.05, "0 0"]);
  return `${flames}
    <path d="M78 96L82 176Q160 190 238 176L242 96Z" fill="#b9bfc5"/><path d="M92 110L95 168" stroke="#e1e5e8" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 98Q160 66 250 98Z" fill="#d3d8dc"/><ellipse cx="160" cy="98" rx="90" ry="8" fill="#9aa1a8"/>
    <rect x="236" y="84" width="74" height="11" rx="5.500" fill="#2e2e32"/><rect x="10" y="90" width="64" height="10" rx="5" fill="#2e2e32"/>
    <rect x="152" y="62" width="16" height="12" rx="3" fill="#6b757c"/>
    <g>${c.transform("translate", lift)}<rect x="155" y="50" width="10" height="14" rx="2" fill="#3a3a3e"/><circle cx="160" cy="48" r="8" fill="#2e2e32"/></g>${jets}`;
}

function steamer(s: SteamerScene, c: Clock): string {
  const fill = s.fill ?? 0.4;
  const done = (s.open ?? s.seconds) + 0.2;
  const cups = s.holds === "idli"
    ? [124, 160, 196].map((x) => `<ellipse cx="${x}" cy="102" rx="17" ry="7" fill="#9aa1a8"/><ellipse cx="${x}" cy="102" rx="15" ry="6" fill="${s.batter}" opacity="0">${c.appear(fill + (x - 124) / 90, 0.3)}</ellipse><g opacity="0">${c.appear(done)}${at(x, 100, items.idli)}</g>`).join("")
    : `<rect x="104" y="92" width="112" height="20" rx="4" fill="#9aa1a8"/><rect x="108" y="94" width="104" height="15" rx="3" fill="${s.batter}" opacity="0">${c.appear(fill, 0.6)}</rect><g opacity="0">${c.appear(done)}<rect x="108" y="88" width="104" height="21" rx="3" fill="#f2cf4a"/><g fill="#d9a92a"><circle cx="124" cy="96" r="2"/><circle cx="150" cy="102" r="2"/><circle cx="176" cy="95" r="2"/><circle cx="198" cy="103" r="2"/></g></g>`;
  const pour = `<g opacity="0">${c.show(fill - 0.3, fill + 1.4)}<rect x="146" y="32" width="7" height="58" rx="3.500" fill="${s.batter}"/>${at(128, 36, `<g transform="rotate(38)">${jug(s.batter)}</g>`)}</g>`;
  const moves: Point[] = [[s.close, "0 -90"], [s.close + 0.5, "0 0"]];
  if (s.open !== undefined) moves.push([s.open, "0 0"], [s.open + 0.5, "0 -90"]);
  const lid = `<g opacity="0">${s.open !== undefined ? c.show(s.close, s.open + 0.5, 0.15) : c.appear(s.close, 0.15)}<g>${c.transform("translate", moves)}<path d="M60 106C64 60 256 60 260 106Z" fill="#c3c9cf"/><path d="M84 92C104 76 130 70 150 69" fill="none" stroke="#e6eaee" stroke-width="5" stroke-linecap="round"/><rect x="146" y="54" width="28" height="12" rx="6" fill="#2e2e32"/></g></g>`;
  const puffs = `<g opacity="0">${c.show(s.close + 0.6, s.open ?? s.seconds)}${[120, 200].map((x, i) => `<path d="M${x} 70q-7-9 0-18t0-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7">${idle("translate", "0 6;0 -10", 1.4, -i * 0.6)}</path>`).join("")}</g>`;
  return `${flames}<path d="M62 104L68 176Q160 190 252 176L258 104Z" fill="#c3c9cf"/><ellipse cx="160" cy="104" rx="98" ry="27" fill="#e3e6e9"/><ellipse cx="160" cy="106" rx="91" ry="23" fill="#6b737a"/>${cups}${pour}${lid}${puffs}`;
}

const breads: Record<TawaScene["bread"], { raw: string; cooked: string; spots: string; rx: number; ry: number }> = {
  roti: { raw: "#ecd9ad", cooked: "#e2bd7a", spots: "#8a5a2b", rx: 68, ry: 16 },
  paratha: { raw: "#ead3a0", cooked: "#d99a45", spots: "#8a4a1b", rx: 70, ry: 16 },
  thepla: { raw: "#d9cf8a", cooked: "#c8a95a", spots: "#7a5a2a", rx: 68, ry: 16 },
  dosa: { raw: "#f3ead2", cooked: "#d99a45", spots: "#b0702a", rx: 88, ry: 20 },
  naan: { raw: "#efe0bb", cooked: "#ecd2a0", spots: "#6b3a1a", rx: 78, ry: 16 },
  pav: { raw: "#f6e3bf", cooked: "#d99a45", spots: "#8a4a1b", rx: 0, ry: 0 },
  tikki: { raw: "#f3dc8c", cooked: "#d38d2e", spots: "#8a4a1b", rx: 0, ry: 0 },
};

function tawa(s: TawaScene, c: Clock): string {
  const b = breads[s.bread];
  const cx = 160;
  const cy = 128;
  const cookFrom = s.spots ?? s.seconds * 0.5;
  const cooked = (shape: (fill: string) => string) =>
    `<g>${c.attr("opacity", [[cookFrom, 1], [cookFrom + 1.6, 0]])}${shape(b.raw)}</g><g opacity="0">${c.attr("opacity", [[cookFrom, 0], [cookFrom + 1.6, 1]])}${shape(b.cooked)}</g>`;

  let bread: string;
  if (s.bread === "pav") {
    bread = [118, 202].map((x) => at(x, cy - 6, `<g transform="scale(2.200)">${cooked((fill) => `<path d="M-16 6V-2C-16-10 0-10 0-4 0-10 16-10 16-2V6Z" fill="#e7a95a"/><path d="M-16 2H16V8H-16Z" fill="${fill}"/>`)}</g>`)).join("");
  } else if (s.bread === "tikki") {
    bread = [112, 160, 208].map((x) => at(x, cy - 4, `<g transform="scale(1.600)">${cooked((fill) => disc(fill, fill === b.raw ? "#e2c46c" : "#b9731f"))}</g>`)).join("");
  } else {
    const flecks = s.bread === "thepla" ? `<g fill="#4f7a2a">${[[-30, -4], [-8, 6], [18, -6], [36, 4], [4, -2]].map(([x, y]) => `<circle cx="${cx + x}" cy="${cy + y}" r="2"/>`).join("")}</g>` : "";
    const shape = (fill: string) => `<ellipse cx="${cx}" cy="${cy}" rx="${b.rx}" ry="${b.ry}" fill="${fill}"/>`;
    const grow = s.pour !== undefined ? c.transform("scale", [[s.pour + 0.3, "0.1"], [s.pour + 2.2, "1"]]) : "";
    bread = `<g transform="translate(${cx} ${cy})"><g>${grow}<g transform="translate(${-cx} ${-cy})">${cooked(shape)}${flecks}</g></g></g>`;
  }

  let extra = "";
  if (s.pour !== undefined) {
    const p = s.pour;
    const spiral: Point[] = [[p + 0.3, "0 0"]];
    for (let i = 1; i <= 24; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = (i / 24) * 70;
      spiral.push([p + 0.3 + (i / 24) * 1.9, `${n(Math.cos(a) * r)} ${n(Math.sin(a) * r * 0.23)}`]);
    }
    extra += `<g opacity="0">${c.show(p, p + 2.6)}<g>${c.transform("translate", spiral)}<ellipse cx="${cx}" cy="${cy - 2}" rx="20" ry="6" fill="#b6bec4"/><ellipse cx="${cx}" cy="${cy - 3}" rx="15" ry="4" fill="${b.raw}"/><path d="M${cx + 14} ${cy - 4}L${cx + 40} ${cy - 90}" stroke="#8b949b" stroke-width="5" stroke-linecap="round"/></g></g>`;
  }
  if (s.oil !== undefined) {
    extra += [[-60, -4], [-40, 10], [0, 14], [40, 10], [60, -4], [30, -12], [-30, -12]]
      .map(([x, y], i) => `<ellipse cx="${cx + x}" cy="${cy + y}" rx="5" ry="2" fill="#ffd45e" opacity="0">${c.appear(s.oil! + i * 0.1, 0.2)}</ellipse>`)
      .join("");
  }
  if (s.spots !== undefined && b.rx) {
    extra += `<g fill="${b.spots}" opacity="0">${c.attr("opacity", [[s.spots + 0.6, 0], [s.spots + 1.8, 0.85]])}${[[-40, -4], [-20, 6], [6, -8], [24, 4], [44, -2], [-6, 9], [14, 11], [-30, 9]].map(([x, y], i) => `<ellipse cx="${cx + x}" cy="${cy + y}" rx="${3 + (i % 3)}" ry="${2 + (i % 2)}"/>`).join("")}</g>`;
  }
  if (s.fill) {
    extra += `<g opacity="0">${c.appear(s.fill.at)}<g>${c.transform("translate", [[s.fill.at, "0 -60"], [s.fill.at + 0.4, "0 0"]])}<path d="M126 126C128 110 192 110 194 126 180 134 140 134 126 126Z" fill="${s.fill.color}"/><g fill="#3a2414"><circle cx="146" cy="120" r="1.500"/><circle cx="172" cy="118" r="1.500"/></g><path d="M156 116l6 3" stroke="#2f6b26" stroke-width="2.500" stroke-linecap="round"/></g></g>`;
  }
  if (s.puff !== undefined) {
    extra += `<g opacity="0">${c.appear(s.puff, 0.2)}<g transform="translate(${cx} ${cy})"><g>${c.transform("scale", [[s.puff, "1 .1"], [s.puff + 0.8, "1 1"]])}<path d="M${-b.rx} 0C${-b.rx + 8}-44 ${b.rx - 8}-44 ${b.rx} 0Z" fill="${b.cooked}"/><g fill="${b.spots}" opacity=".8"><ellipse cx="-20" cy="-22" rx="5" ry="3"/><ellipse cx="14" cy="-28" rx="4" ry="2.500"/><ellipse cx="30" cy="-12" rx="5" ry="3"/></g></g></g></g>`;
  }
  if (s.brush) {
    const { at: t, color } = s.brush;
    extra += `<ellipse cx="${cx}" cy="${cy}" rx="${Math.max(b.rx, 90) - 6}" ry="${Math.max(b.ry, 18) - 3}" fill="${color}" opacity="0">${c.attr("opacity", [[t + 0.3, 0], [t + 1.8, 0.55]])}</ellipse>`;
    extra += `<g opacity="0">${c.show(t, t + 2.2)}<g>${c.transform("translate", [[t, "-50 0"], [t + 0.7, "40 4"], [t + 1.4, "-40 -2"], [t + 2.1, "30 0"]])}<rect x="146" y="${cy - 14}" width="28" height="12" rx="2" fill="${color}"/><path d="M160 ${cy - 14}L196 ${cy - 70}" stroke="#a8743c" stroke-width="6" stroke-linecap="round"/></g></g>`;
  }
  let wrapped = bread;
  if (s.flip !== undefined) {
    const f = s.flip;
    wrapped = `<g transform="translate(${cx} ${cy})"><g>${c.transform("scale", [[f, "1 1"], [f + 0.25, "1 .05"], [f + 0.5, "1 1"]])}<g transform="translate(${-cx} ${-cy})">${bread}</g></g></g>`;
    extra += `<g opacity="0">${c.show(f - 0.4, f + 0.9, 0.15)}<g>${c.transform("translate", [[f - 0.4, "60 0"], [f, "0 0"], [f + 0.25, "0 -18"], [f + 0.5, "0 0"]])}<rect x="150" y="${cy - 6}" width="44" height="6" rx="2" fill="#b6bec4"/><path d="M192 ${cy - 4}L262 ${cy - 40}" stroke="#2e2e32" stroke-width="6" stroke-linecap="round"/></g></g>`;
  }
  if (s.fold !== undefined) {
    const f = s.fold;
    wrapped = `<g>${c.attr("opacity", [[f, 1], [f + 0.6, 0]])}${wrapped}</g>`;
    extra += `<g opacity="0">${c.appear(f, 0.6)}<rect x="88" y="${cy - 16}" width="144" height="26" rx="13" fill="${b.cooked}"/><path d="M96 ${cy - 10}H224" stroke="#f0c070" stroke-width="3" stroke-linecap="round"/><ellipse cx="220" cy="${cy - 3}" rx="8" ry="12" fill="#b0702a"/><ellipse cx="220" cy="${cy - 3}" rx="4" ry="7" fill="${s.fill?.color ?? "#f2cf4a"}"/></g>`;
  }
  return `${flamesAt(196, 1.4)}<path d="M266 132H306" stroke="#6a6a70" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="160" cy="140" rx="112" ry="28" fill="#2b2b2e"/><ellipse cx="160" cy="134" rx="112" ry="28" fill="#3a3a3e"/><ellipse cx="160" cy="133" rx="104" ry="24" fill="#2e2e32"/>
    ${wrapped}${extra}${steam}`;
}

const boardBack = `<ellipse cx="160" cy="186" rx="130" ry="8" fill="#000" opacity=".1"/><rect x="34" y="128" width="252" height="54" rx="14" fill="#b97c43"/><rect x="34" y="120" width="252" height="54" rx="14" fill="#d9a066"/><path d="M60 138H130M180 152H262M80 160H150" stroke="#c98f55" stroke-width="2" stroke-linecap="round"/>`;
const knife = `<path d="M0 0L60 0 56 12Q20 18 0 12Z" fill="#dfe3e6" stroke="#9aa5ad" stroke-width="1.500"/><rect x="-34" y="1" width="36" height="10" rx="4" fill="#2e2e32"/>`;

function board(s: BoardScene, c: Clock): string {
  const end = s.seconds;
  const color = s.color ?? "#efdcae";
  const item = s.item ?? "doughBall";
  let out = boardBack;

  switch (s.action) {
    case "knead": {
      out += `<g transform="translate(160 150)"><g>${idle("scale", "1 1;1.12 .86;1 1", 0.9)}<path d="M-46 10C-50-30 50-30 46 10Z" fill="${color}"/><path d="M-26-10Q0-22 24-10" stroke="#fff" stroke-opacity=".45" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`;
      out += `<g fill="#fff" opacity=".7">${[[110, 140], [214, 146], [130, 166], [196, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g>`;
      out += `<g>${idle("translate", "0 0;0 12;0 0", 0.9)}${at(150, 112, `<g transform="rotate(70)">${hand}</g>`)}</g>`;
      out += `<g>${idle("translate", "0 12;0 0;0 12", 0.9)}${at(172, 112, `<g transform="scale(-1 1) rotate(70)">${hand}</g>`)}</g>`;
      break;
    }
    case "rest": {
      out += `<g transform="translate(160 150)"><g>${c.transform("scale", [[0.5, "1"], [end - 0.5, "1.25"]])}<path d="M-46 10C-50-30 50-30 46 10Z" fill="${color}"/></g></g>`;
      out += `<path d="M96 160C100 112 220 112 224 160Q220 172 160 172T96 160Z" fill="#fff" opacity=".9"/><path d="M104 140H216M100 152H220M128 118V170M160 112V172M192 118V170" stroke="#E8841A" stroke-width="3" opacity=".6"/>`;
      break;
    }
    case "roll": {
      out += `<ellipse cx="160" cy="150" rx="80" ry="20" fill="${color}">${c.attr("rx", [[0.4, 22], [end - 0.6, 84]])}${c.attr("ry", [[0.4, 9], [end - 0.6, 20]])}</ellipse>`;
      out += `<g fill="#fff" opacity=".6"><circle cx="100" cy="134" r="2"/><circle cx="226" cy="166" r="2"/><circle cx="214" cy="132" r="1.500"/></g>`;
      out += `<g>${idle("translate", "-46 0;46 0;-46 0", 1.4)}<rect x="104" y="122" width="112" height="20" rx="10" fill="#e3b47e"/><path d="M112 128H208" stroke="#f3d3a6" stroke-width="3" stroke-linecap="round"/><rect x="72" y="126" width="34" height="12" rx="6" fill="#a8743c"/><rect x="214" y="126" width="34" height="12" rx="6" fill="#a8743c"/></g>`;
      break;
    }
    case "shape": {
      const count = s.count ?? 5;
      const span = end - 1;
      out += Array.from({ length: count }, (_, i) => {
        const x = 160 + (i - (count - 1) / 2) * Math.min(42, 220 / count);
        return at(x, 152, `<g opacity="0">${c.appear(0.6 + (i + 1) * (span / (count + 1)))}<g transform="scale(1.300)">${items[item]}</g></g>`);
      }).join("");
      out += `<g>${palms(160, 70, at(160, 70, `<g transform="scale(1.200)">${items[item]}</g>`))}</g>`;
      break;
    }
    case "chop": {
      out += at(98, 146, `<g transform="scale(2)">${items[item]}</g>`);
      out += Array.from({ length: 6 }, (_, i) => at(176 + (i % 3) * 30, 150 + Math.floor(i / 3) * 14, `<g opacity="0">${c.appear(0.8 + i * ((end - 1.5) / 6))}${items[item]}</g>`)).join("");
      out += `<g>${idle("translate", "0 -24;0 0;0 -24", 0.45)}${at(150, 112, `<g transform="rotate(-8)">${knife}</g>`)}</g>`;
      break;
    }
    case "skewer": {
      const list = s.items ?? [item];
      const count = s.count ?? 5;
      out += `<path d="M48 146H272" stroke="#c9a46a" stroke-width="4" stroke-linecap="round"/><path d="M272 146l10-3v6Z" fill="#c9a46a"/>`;
      out += Array.from({ length: count }, (_, i) => {
        const x = 84 + i * (176 / Math.max(1, count - 1));
        return at(x, 144, `<g opacity="0">${c.appear(0.5 + i * ((end - 1.2) / count))}<g>${c.transform("translate", [[0.5 + i * ((end - 1.2) / count), "0 -40"], [0.8 + i * ((end - 1.2) / count), "0 0"]])}<g transform="scale(${list[i % list.length] === "kebab" ? 1.6 : 1.4})">${items[list[i % list.length]]}</g></g></g>`);
      }).join("");
      break;
    }
    case "score": {
      out += at(160, 146, `<g transform="scale(3)">${items[item]}</g>`);
      out += [[-30, 0], [-10, 0], [10, 0]].map(([x], i) => `<path d="M${130 + x + 30} 128l-8 30" stroke="#8a2a22" stroke-width="3" stroke-linecap="round" opacity="0">${c.appear(1 + i * 1.1, 0.15)}</path>`).join("");
      const cuts: Point[] = [[0.6, "0 -30"]];
      [1, 2.1, 3.2].forEach((t, i) => cuts.push([t - 0.3, `${i * 20} -24`], [t, `${i * 20} 0`], [t + 0.3, `${i * 20} -24`]));
      out += `<g>${c.transform("translate", cuts)}${at(130, 112, `<g transform="rotate(70)">${knife}</g>`)}</g>`;
      break;
    }
    case "grate": {
      out += `<path d="M214 50H262L270 160H206Z" fill="#c3c9cf" stroke="#9aa5ad" stroke-width="2"/><g fill="#6b757c">${Array.from({ length: 24 }, (_, i) => `<ellipse cx="${218 + (i % 4) * 12}" cy="${66 + Math.floor(i / 4) * 15}" rx="3" ry="1.500"/>`).join("")}</g><rect x="226" y="40" width="24" height="12" rx="4" fill="#2e2e32"/>`;
      out += `<g>${idle("translate", "0 -24;0 24;0 -24", 0.8)}${at(238, 104, `<g transform="scale(1.800)">${items[item]}</g>`)}</g>`;
      out += `<path d="M110 168C116 150 176 150 184 168Z" fill="${color}">${c.transform("scale", [[0.5, "1 .1"], [end - 0.5, "1 1"]])}</path>`;
      out += `<g stroke="${color}" stroke-width="2.500" stroke-linecap="round">${[[120, 160], [140, 154], [160, 158], [176, 162], [130, 166]].map(([x, y], i) => `<path d="M${x} ${y}l8-4" opacity="0">${c.appear(0.8 + i * 0.5)}</path>`).join("")}</g>`;
      break;
    }
    case "cut": {
      const pattern = s.pattern ?? "squares";
      if (pattern === "slices") {
        out += [[100, 138], [100, 158], [190, 138], [190, 158]].map(([x, y]) => `<rect x="${x - 40}" y="${y - 7}" width="96" height="14" rx="7" fill="${color}"/>`).join("");
        out += Array.from({ length: 8 }, (_, i) => `<path d="M${76 + i * 24} 128V168" stroke="#b97c43" stroke-width="2.500" opacity="0">${c.appear(0.8 + i * ((end - 1.6) / 8), 0.1)}</path>`).join("");
      } else {
        out += `<rect x="72" y="126" width="176" height="44" rx="6" fill="${color}"/>`;
        const cols = pattern === "strips" ? 6 : 5;
        out += Array.from({ length: cols }, (_, i) => `<path d="M${72 + (i + 1) * (176 / (cols + 1))} 126V170" stroke="#b97c43" stroke-width="2.500" opacity="0">${c.appear(0.6 + i * 0.35, 0.1)}</path>`).join("");
        if (pattern === "squares") out += `<path d="M72 148H248" stroke="#b97c43" stroke-width="2.500" opacity="0">${c.appear(0.6 + cols * 0.35, 0.1)}</path>`;
        if (pattern === "rolls") {
          out += `<g opacity="0">${c.appear(end - 2)}<rect x="66" y="120" width="188" height="56" rx="10" fill="#d9a066"/>${[96, 132, 168, 204, 232].map((x) => at(x, 146, `<g transform="scale(1.500)">${items.khandvi}</g>`)).join("")}</g>`;
        }
      }
      const sweep: Point[] = [[0.4, "-60 -20"], [end - 0.6, "120 -20"]];
      out += `<g opacity="0">${c.show(0.3, end - 0.4)}<g>${c.transform("translate", sweep)}${at(80, 112, `<g transform="rotate(75)">${knife}</g>`)}</g></g>`;
      break;
    }
    case "fill": {
      const turn = end * 0.6;
      out += `<g>${c.attr("opacity", [[turn, 1], [turn + 0.5, 0]])}<ellipse cx="160" cy="150" rx="62" ry="17" fill="#efdcae"/><g>${c.transform("translate", [[0.6, "0 -80"], [1.1, "0 0"]])}<path d="M134 148C136 134 184 134 186 148 172 154 148 154 134 148Z" fill="${color}"/><g fill="#6fb33f"><circle cx="152" cy="143" r="2.500"/><circle cx="168" cy="145" r="2.500"/></g></g></g>`;
      out += `<g opacity="0">${c.appear(turn, 0.5)}${at(160, 146, `<g transform="scale(2.600)">${items[s.becomes ?? "doughBall"]}</g>`)}</g>`;
      out += `<g opacity="0">${c.show(1.4, turn + 0.4)}${palms(160, 104)}</g>`;
      break;
    }
    case "spread": {
      out += `<rect x="64" y="122" width="192" height="50" rx="6" fill="#9aa5ad"/><rect x="68" y="126" width="184" height="42" rx="4" fill="#d9dde1"/>`;
      out += `<rect x="68" y="126" width="0" height="42" rx="4" fill="${color}">${c.attr("width", [[0.6, 0], [end - 0.8, 184]])}</rect>`;
      out += `<g>${c.transform("translate", [[0.6, "0 0"], [end - 0.8, "184 0"]])}<rect x="62" y="120" width="9" height="54" rx="3" fill="#b6bec4"/><path d="M66 122L44 40" stroke="#a8743c" stroke-width="7" stroke-linecap="round"/></g>`;
      break;
    }
    case "pound": {
      out += `<path d="M118 120C118 176 202 176 202 120Z" fill="#8a8580"/><ellipse cx="160" cy="120" rx="42" ry="10" fill="#6b6762"/><ellipse cx="160" cy="122" rx="34" ry="7" fill="${color}"/>`;
      out += `<g>${idle("translate", "0 -20;0 0;0 -20", 0.6)}<path d="M150 118L196 30" stroke="#6b6762" stroke-width="16" stroke-linecap="round"/></g>`;
      break;
    }
  }
  return out;
}

function grill(s: GrillScene, c: Clock): string {
  const count = s.items.length;
  /** Long things (kebab skewers) lie side by side instead of in a row */
  const stacked = s.items.every((it) => it.startsWith("kebab"));
  const place = (item: Item, i: number, scale: number, y: number, x0: number, span: number) => {
    if (stacked) return at(160, y - 8 - (count - 1) * 7 + i * 14, `<g transform="scale(${scale})">${ingredient(item, c, s.browns)}</g>`);
    const x = x0 + (count === 1 ? span / 2 : (i * span) / (count - 1));
    const hop = s.flip !== undefined ? c.transform("translate", [[s.flip, "0 0"], [s.flip + 0.2, "0 -14"], [s.flip + 0.4, "0 0"]]) : "";
    return at(x, y, `<g>${hop}<g transform="scale(${scale})">${ingredient(item, c, s.browns)}</g></g>`);
  };
  const smoke = !s.browns ? "" : [130, 190].map((x, i) => `<path d="M${x} 100q-8-10 0-20t0-20" fill="none" stroke="#9a9aa0" stroke-width="4" stroke-linecap="round" opacity="0">${c.show(s.browns.from, s.seconds)}${idle("translate", "0 6;0 -14", 1.8, -i * 0.7)}</path>`).join("");

  if (s.mode === "oven") {
    return `<rect x="64" y="34" width="192" height="150" rx="12" fill="#3a3a3e"/><rect x="64" y="34" width="192" height="22" rx="10" fill="#2e2e32"/>
      <g fill="#6a6a70"><circle cx="96" cy="45" r="5"/><circle cx="116" cy="45" r="5"/></g><rect x="200" y="41" width="40" height="8" rx="3" fill="#111"/><rect x="208" y="42" width="14" height="6" fill="#E8841A"/>
      <rect x="82" y="68" width="156" height="98" rx="8" fill="#241a12"/><rect x="82" y="68" width="156" height="98" rx="8" fill="#ff9a3c" opacity=".25"><animate attributeName="opacity" values=".18;.34;.18" dur="1.400s" repeatCount="indefinite"/></rect>
      <path d="M92 74H228" stroke="#ff6a1c" stroke-width="3" stroke-linecap="round"><animate attributeName="opacity" values=".5;1;.5" dur=".8s" repeatCount="indefinite"/></path>
      <path d="M86 136H234M86 142H234" stroke="#8a8a90" stroke-width="2"/>
      ${s.items.map((it, i) => place(it, i, 1.15, 126, 112, 96)).join("")}
      <rect x="96" y="172" width="128" height="7" rx="3.500" fill="#8a8a90"/>`;
  }
  if (s.mode === "flame") {
    const roll = idle("rotate", "-14;14;-14", 2.4);
    return `<ellipse cx="160" cy="180" rx="70" ry="12" fill="#2e2e32"/><ellipse cx="160" cy="174" rx="44" ry="8" fill="#55555b"/>
      ${[-30, -15, 0, 15, 30].map((x, i) => at(160 + x, 172, `<g>${idle("scale", "1 1;1 1.300;.9 .85;1 1", 0.6, -i * 0.13)}<path d="M0-26C10-12 9 0 0 0S-10-12 0-26Z" fill="#4a7fe0"/><path d="M0-14C5-7 5 0 0 0S-5-7 0-14Z" fill="#ffd45e"/></g>`)).join("")}
      ${at(160, 120, `<g>${roll}<g transform="scale(3.400)">${ingredient(s.items[0], c, s.browns)}</g></g>`)}${smoke}`;
  }
  return `${flamesAt(196, 1.6)}<path d="M54 140L72 176H248L266 140Z" fill="#2e2e32"/><path d="M54 140H266" stroke="#55555b" stroke-width="6" stroke-linecap="round"/>
    <path d="M86 146L96 170M112 146L118 170M138 146L141 170M164 146V170M190 146L187 170M216 146L210 170M242 146L234 170" stroke="#55555b" stroke-width="4"/>
    <path d="M266 142H306" stroke="#6a6a70" stroke-width="9" stroke-linecap="round"/>
    ${s.items.map((it, i) => place(it, i, 1.5, 136, 96, 128)).join("")}${smoke}`;
}

function chill(s: ChillScene, c: Clock): string {
  const contents = (s.items ?? []).map((it, i) => at(140 + i * 20, 116, ingredient(it, c))).join("");
  const sparkles = [[96, 60], [230, 74], [108, 150], [222, 140], [160, 54]]
    .map(([x, y], i) => `<path d="M${x - 6} ${y}H${x + 6}M${x} ${y - 6}V${y + 6}M${x - 4} ${y - 4}L${x + 4} ${y + 4}M${x + 4} ${y - 4}L${x - 4} ${y + 4}" stroke="#9fd3f0" stroke-width="2" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.600s" begin="${n(-i * 0.4)}s" repeatCount="indefinite"/></path>`)
    .join("");
  return `<rect x="70" y="24" width="180" height="164" rx="12" fill="#e9eef2"/><rect x="80" y="34" width="160" height="144" rx="6" fill="#cfdde6"/>
    <path d="M80 138H240M80 84H240" stroke="#fff" stroke-width="4"/>
    <path d="M114 128C116 112 204 112 206 128 200 136 120 136 114 128Z" fill="#fff"/><ellipse cx="160" cy="118" rx="44" ry="8" fill="${s.color}"/>${contents}
    <path d="M250 34L292 46V176L250 188Z" fill="#dfe6ea"/><rect x="276" y="90" width="6" height="40" rx="3" fill="#9aa5ad"/>${sparkles}`;
}

function serve(s: ServeScene, c: Clock): string {
  const dish = s.dish ?? "bowl";
  const list = s.items ?? (s.paneer ? (["paneer", "paneer", "paneer", "paneer", "paneer"] as Item[]) : []);
  const garnishAt = (spots: number[][]) =>
    s.garnish ? spots.map(([x, y], i) => `<path d="M${x} ${y}q5-6 10 0-5 5-10 0Z" fill="${s.garnish}">${c.attr("opacity", [[0.8 + i * 0.12, 0], [1 + i * 0.12, 1]])}</path>`).join("") : "";

  if (dish === "glass") {
    const fill = c.attr("y", [[0.3, 176], [s.seconds * 0.6, 70]]) + c.attr("height", [[0.3, 0], [s.seconds * 0.6, 106]]);
    const ice = s.ice ? [[140, 84], [172, 92], [154, 104]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="#fff" fill-opacity=".6" stroke="#fff" opacity="0">${c.appear(s.seconds * 0.6 + i * 0.2)}${idle("translate", "0 0;0 -2;0 0", 1.4, -i * 0.3)}</rect>`).join("") : "";
    return `<ellipse cx="160" cy="184" rx="60" ry="8" fill="#000" opacity=".1"/>
      <defs><clipPath id="glass-clip"><path d="M116 40H204L194 180H126Z"/></clipPath></defs>
      <g clip-path="url(#glass-clip)"><rect x="110" y="176" width="100" height="0" fill="${s.gravy ?? "#f6b04a"}">${fill}</rect></g>
      ${ice}<path d="M116 40H204L194 180H126Z" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linejoin="round"/>
      <path d="M128 56L136 166" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>
      ${garnishAt([[150, 66], [166, 70], [178, 64]])}`;
  }
  if (dish === "cup") {
    return `<ellipse cx="160" cy="174" rx="90" ry="14" fill="#f3ede2"/><ellipse cx="160" cy="171" rx="70" ry="9" fill="#e3d9c6"/>
      <path d="M110 108C112 160 136 170 160 170S208 160 210 108Z" fill="#fbf6ee"/><path d="M208 120C236 118 236 150 204 150" fill="none" stroke="#fbf6ee" stroke-width="8"/>
      <ellipse cx="160" cy="108" rx="50" ry="12" fill="#e9e0d0"/><ellipse cx="160" cy="110" rx="45" ry="9" fill="${s.gravy ?? "#c89a6a"}" opacity="0">${c.appear(1.2, 0.8)}</ellipse>
      <g opacity="0">${c.show(0.3, s.seconds * 0.6)}<rect x="156" y="40" width="8" height="70" rx="4" fill="${s.gravy ?? "#c89a6a"}"/><g transform="translate(176 36) rotate(-30)"><path d="M-34-6C-32 14 32 14 34-6Z" fill="#b6bec4"/><ellipse cy="-6" rx="34" ry="7" fill="#8b949b"/><path d="M34-6H76" stroke="#2e2e32" stroke-width="6" stroke-linecap="round"/></g><ellipse cx="160" cy="40" rx="20" ry="6" fill="none" stroke="#6b757c" stroke-width="3"/></g>
      ${steam}`;
  }
  if (dish === "stack") {
    const count = 6;
    return `<ellipse cx="160" cy="180" rx="110" ry="12" fill="#000" opacity=".08"/><path d="M50 150C60 186 260 186 270 150Z" fill="#c98f55"/><path d="M58 150C66 178 254 178 262 150" fill="none" stroke="#a8743c" stroke-width="3"/>
      <path d="M60 150C90 120 230 120 260 150 240 170 80 170 60 150Z" fill="#fff"/><path d="M68 150L252 150M90 136L230 164M90 164L230 136" stroke="#E8841A" stroke-width="2" opacity=".5"/>
      ${Array.from({ length: count }, (_, i) => `<g opacity="0">${c.appear(0.4 + i * ((s.seconds - 1.5) / count))}<ellipse cx="160" cy="${146 - i * 6}" rx="64" ry="14" fill="${i % 2 ? "#d9b26a" : "#e2bd7a"}"/><g fill="#8a5a2b" opacity=".7"><ellipse cx="${140 + (i * 13) % 30}" cy="${144 - i * 6}" rx="4" ry="2"/><ellipse cx="${178 - (i * 7) % 20}" cy="${148 - i * 6}" rx="3" ry="1.500"/></g></g>`).join("")}`;
  }
  if (dish === "plate") {
    const slots = [[124, 126], [164, 118], [200, 128], [144, 144], [184, 146], [110, 146], [218, 146]];
    const mound = s.mound ? `<path d="M96 140C100 96 220 96 224 140Z" fill="${s.mound}"/><g fill="#fff" opacity=".6">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${108 + ((i * 29) % 104)}" cy="${110 + ((i * 17) % 28)}" rx="3.500" ry="1.400" transform="rotate(${(i * 40) % 180} ${108 + ((i * 29) % 104)} ${110 + ((i * 17) % 28)})"/>`).join("")}</g>` : "";
    const dips = (s.dips ?? []).map((color, i) => at(70 + i * 180, 156, `<ellipse rx="26" ry="10" fill="#f6f1e6"/><ellipse cy="-1" rx="20" ry="7" fill="${color}"/>`)).join("");
    return `<ellipse cx="160" cy="176" rx="132" ry="16" fill="#000" opacity=".08"/><ellipse cx="160" cy="146" rx="130" ry="34" fill="#f6f1e6"/><ellipse cx="160" cy="144" rx="104" ry="25" fill="#fffdf8"/>
      ${mound}${list.map((it, i) => at(slots[i % slots.length][0], slots[i % slots.length][1] - (s.mound ? 18 : 0), `<g opacity="0">${c.appear(0.3 + i * 0.25)}<g transform="scale(1.500)">${items[it]}</g></g>`)).join("")}
      ${dips}${garnishAt([[132, 122], [176, 112], [198, 132], [150, 138]])}${s.mound ? steam : ""}`;
  }

  const side = s.side === "rice"
    ? `<g>${c.transform("translate", [[0.3, "60 0"], [0.9, "0 0"]])}<path d="M226 176C214 150 236 126 262 126S306 150 294 176Z" fill="#fbf8ee"/><g fill="#e8e0cc">${[[244, 146], [262, 138], [278, 152], [256, 162]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="1.500"/>`).join("")}</g></g>`
    : s.side === "pav"
      ? `<g>${c.transform("translate", [[0.3, "60 0"], [0.9, "0 0"]])}${at(262, 158, `<g transform="scale(1.800)">${items.pav}</g>`)}</g>`
      : s.side === "lemon"
        ? at(262, 166, `<g transform="scale(1.600)">${items.lemon}</g>`)
        : s.side === "chutney"
          ? at(264, 166, `<ellipse rx="30" ry="11" fill="#f6f1e6"/><ellipse cy="-1" rx="23" ry="7" fill="#4f9a3a"/>`)
          : s.side === "naan"
            ? `<g>${c.transform("translate", [[0.3, "60 0"], [0.9, "0 0"]])}<path d="M222 176C196 168 222 120 254 118 292 117 306 150 290 168 278 180 242 182 222 176Z" fill="#f0cf95" stroke="#d9a860" stroke-width="2"/><g fill="#b9763a" opacity=".75"><ellipse cx="250" cy="138" rx="8" ry="4"/><ellipse cx="274" cy="147" rx="6" ry="4"/><ellipse cx="256" cy="160" rx="9" ry="4"/><ellipse cx="280" cy="164" rx="4" ry="2.500"/></g></g>`
            : "";
  const slots = [[128, 98], [158, 92], [190, 99], [146, 110], [175, 112]];
  const pieces = list.map((it, i) => at(slots[i % slots.length][0], slots[i % slots.length][1], `<g transform="scale(.9)">${items[it]}</g>`)).join("");
  return `<ellipse cx="160" cy="176" rx="132" ry="16" fill="#000" opacity=".08"/>${side}
    <path d="M80 102C82 152 122 178 160 178S238 152 240 102Z" fill="#b8692f"/>
    <path d="M94 126C102 148 120 160 134 165" fill="none" stroke="#e2a066" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="160" cy="102" rx="80" ry="24" fill="#d98c4c"/><ellipse cx="160" cy="104" rx="72" ry="19" fill="${s.gravy ?? "#e2682f"}"/>
    <path d="M110 108c14 10 40 12 58 8s44-8 48-12" fill="none" stroke="#fff3df" stroke-width="3.500" stroke-linecap="round" opacity=".7"/>
    ${pieces}${garnishAt([[142, 96], [170, 101], [160, 117], [196, 111], [118, 106]])}${steam}`;
}

/* ───────────────────────── Assembly ───────────────────────── */

export function renderStepVisual(visual: StepVisual): string {
  const total = visual.scenes.reduce((sum, s) => sum + s.seconds, 0);
  let start = 0;
  return visual.scenes
    .map((s) => {
      const c = clock(start, total);
      const body =
        s.scene === "pan" ? pan(s, c)
        : s.scene === "blender" ? blender(s, c)
        : s.scene === "cooker" ? cooker(s, c)
        : s.scene === "steamer" ? steamer(s, c)
        : s.scene === "tawa" ? tawa(s, c)
        : s.scene === "board" ? board(s, c)
        : s.scene === "grill" ? grill(s, c)
        : s.scene === "chill" ? chill(s, c)
        : serve(s, c);
      start += s.seconds;
      return `<g>${c.show(0, s.seconds, 0.2)}${body}${s.timer ? timerBadge(c, s.seconds) : ""}</g>`;
    })
    .join("")
    .replace(/\s*\n\s*/g, "");
}
