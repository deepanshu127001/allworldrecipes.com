import type { Recipe } from "../recipes";
import { breadsSnacksSides } from "./breads-snacks-sides";
import { curries } from "./curries";
import { sweetsDrinks } from "./sweets-drinks";
import type { CatalogueEntry, CatalogueFaq } from "./types";

const entries: CatalogueEntry[] = [...curries, ...breadsSnacksSides, ...sweetsDrinks];

const units = new Set(["x", "g", "ml", "tsp", "tbsp", "handful", "pinch", "leaves"]);

function parseIngredients(slug: string, source: string): Recipe["ingredients"] {
  return source.split(/[;\n]/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const match = line.match(/^([\d.]+)\s+(\S+)\s+(.+?)(?:\s+\((.+)\))?$/);
    if (!match || !units.has(match[2])) throw new Error(`${slug}: cannot read ingredient "${line}"`);
    const [, quantity, unit, name, note] = match;
    return { name, quantity: Number(quantity), unit: unit === "x" ? "whole" : unit, ...(note && { note }) };
  });
}

export const catalogueRecipes: Recipe[] = entries.map(({ faq: _faq, ingredients, steps, ...entry }) => ({
  ...entry,
  image: "",
  ingredients: parseIngredients(entry.slug, ingredients),
  steps: steps.map((step) =>
    typeof step === "string" ? { instruction: step } : { instruction: step[0], timerMinutes: step[1] },
  ),
}));

export const catalogueFaqs: Record<string, CatalogueFaq> = Object.fromEntries(entries.map((e) => [e.slug, e.faq]));
