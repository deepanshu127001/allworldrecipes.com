import type { CourseType, DietTag, Recipe } from "../recipes";

/** Storage advice shared by dishes that keep in the same way. */
export type KeepFamily = "curry" | "meat" | "rice" | "fried" | "bread" | "chutney" | "breakfast" | "dessert" | "drink";

export type CatalogueFaq = {
  keeps: KeepFamily;
  alsoNeed?: string;
  timeNote?: string;
  yieldNote?: string;
  substitute: string;
  advance: string;
  healthier: string;
  /** Leave out for recipes tagged vegan. */
  vegetarianVegan?: string;
  doneness: string;
  serveWith: string;
  /** Leave out for dishes with no chilli heat. */
  spiceAdjust?: string;
  lessSpicy?: string;
  mistakes: string;
  beginner: string;
  store?: string;
  fridge?: string;
  freeze?: string;
  reheat?: string;
  scaling?: string;
};

/**
 * Compact authoring format. `ingredients` is "quantity unit name (note)" separated by
 * semicolons or new lines; use "x" as the unit for whole items. Steps may carry a timer in minutes.
 */
export type CatalogueEntry = Pick<
  Recipe,
  "slug" | "title" | "hindiName" | "description" | "region" | "regionSlug" | "spiceLevel" |
  "prepMinutes" | "cookMinutes" | "difficulty" | "servings" | "festivals" | "tips"
> & {
  course: CourseType;
  diet: DietTag[];
  equipment: string[];
  ingredients: string;
  steps: (string | [string, number])[];
  faq: CatalogueFaq;
};
