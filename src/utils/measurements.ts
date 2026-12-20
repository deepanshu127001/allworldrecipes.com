/** Helpers that show US measurements beside the metric ones. */

const fractions: [number, string][] = [[0, ""], [1 / 4, "¼"], [1 / 3, "⅓"], [1 / 2, "½"], [2 / 3, "⅔"], [3 / 4, "¾"], [1, ""]];

function cups(ml: number) {
  const total = ml / 240;
  const part = total % 1;
  const [value, symbol] = fractions.reduce((best, f) => (Math.abs(f[0] - part) < Math.abs(best[0] - part) ? f : best));
  const whole = Math.floor(total) + (value === 1 ? 1 : 0);
  return `${whole || ""}${symbol} cup${total > 1.1 ? "s" : ""}`;
}

/** US equivalent of a metric amount, or "" when the unit is already understood in the US. */
export function toUS(quantity: number, unit: string): string {
  if (unit === "g") {
    if (quantity >= 454) return `${Number((quantity / 453.6).toFixed(1))} lb`;
    const oz = quantity / 28.35;
    return `${Number(oz.toFixed(oz < 10 ? 1 : 0))} oz`;
  }
  if (unit === "ml") return quantity < 60 ? `${Math.max(1, Math.round(quantity / 15))} tbsp` : cups(quantity);
  return "";
}

/** Oven and oil temperatures are rounded the way US recipes write them; food-safety ones stay exact. */
function toFahrenheit(celsius: number) {
  const f = (celsius * 9) / 5 + 32;
  if (celsius < 100) return Math.round(f);
  return { 175: 350, 180: 350, 200: 400, 220: 425, 230: 450 }[celsius] ?? Math.round(f / 5) * 5;
}

/** "160°C" → "160°C/320°F", "500 ml" → "500 ml (2 cups)", "40 g" → "40 g (1.4 oz)". */
export function addUSMeasures(text: string): string {
  return text
    .replace(/(\d+)°C(?!\/)/g, (_, c) => `${c}°C/${toFahrenheit(Number(c))}°F`)
    .replace(/\b(\d+) litres?\b/g, (_, l) => `${l} litre (${cups(Number(l) * 1000)})`)
    .replace(/\b(\d+)\s?(ml|g)\b(?! \()/g, (_, n, unit) => `${n} ${unit} (${toUS(Number(n), unit)})`);
}

/** Names that differ between Indian/British and American English. */
const usNames: [RegExp, string][] = [
  [/^Fresh coriander$/, "cilantro"],
  [/^Green chilli$/, "serrano or Thai chile"],
  [/^Cornflour$/, "cornstarch"],
  [/^Cream$/, "heavy cream"],
  [/^Coriander powder$/, "ground coriander"],
  [/^Cumin powder$/, "ground cumin"],
  [/^Yogurt$/, "plain, whole milk"],
];

export const usName = (name: string) => usNames.find(([pattern]) => pattern.test(name))?.[1];
