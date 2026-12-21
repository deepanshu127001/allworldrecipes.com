import type { StepVisual } from "../../utils/stepScenes";
import { legacyVisuals } from "./legacy";
import { mains } from "./mains";
import { sides } from "./sides";
import { snacks } from "./snacks";

/** One entry per step, in the same order as the recipe's `steps`. Recipes not listed show text only. */
export const stepVisuals: Record<string, StepVisual[]> = { ...legacyVisuals, ...mains, ...snacks, ...sides };
