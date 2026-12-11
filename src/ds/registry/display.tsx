import type { ComponentDoc } from "../types";
import { alert } from "./display/alert";
import { avatar } from "./display/avatar";
import { badge } from "./display/badge";
import { card } from "./display/card";
import { icon } from "./display/icon";
import { progress } from "./display/progress";
import { skeleton } from "./display/skeleton";
import { table } from "./display/table";
import { toast } from "./display/toast";
import { typography } from "./display/typography";

/**
 * Data display + Messages and feedback.
 * Each page lives in ./display/{slug}.tsx. Pieces with their own state are in ./display/demos.tsx.
 */
export const display: ComponentDoc[] = [avatar, badge, card, table, typography, icon, alert, progress, skeleton, toast];
