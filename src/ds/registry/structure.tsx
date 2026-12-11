import type { ComponentDoc } from "../types";
import { accordion } from "./structure/accordion";
import { breadcrumb } from "./structure/breadcrumb";
import { dialog } from "./structure/dialog";
import { drawer } from "./structure/drawer";
import { scrollArea } from "./structure/scroll-area";
import { separator } from "./structure/separator";
import { steps } from "./structure/steps";
import { surface } from "./structure/surface";
import { tabs } from "./structure/tabs";

/**
 * Overlays + Navigation + Layout.
 * Each page lives in ./structure/{slug}.tsx. Pieces with their own state are in ./structure/demos.tsx.
 */
export const structure: ComponentDoc[] = [dialog, drawer, breadcrumb, tabs, steps, accordion, scrollArea, separator, surface];
