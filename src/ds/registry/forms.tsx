import type { ComponentDoc } from "../types";
import { calendar } from "./forms/calendar";
import { checkbox } from "./forms/checkbox";
import { chip } from "./forms/chip";
import { dropdown } from "./forms/dropdown";
import { form } from "./forms/form";
import { inputGroup } from "./forms/input-group";
import { label } from "./forms/label";
import { otpInput } from "./forms/otp-input";
import { radioGroup } from "./forms/radio-group";
import { slider } from "./forms/slider";
import { switchDoc } from "./forms/switch";
import { textInput } from "./forms/text-input";
import { textarea } from "./forms/textarea";
import { toggle } from "./forms/toggle";

/**
 * Forms and input, apart from Button.
 * Each page lives in ./forms/{slug}.tsx; its live previews and examples are in ./forms/demos/{slug}.tsx.
 */
export const forms: ComponentDoc[] = [calendar, checkbox, chip, dropdown, form, inputGroup, label, otpInput, radioGroup, slider, switchDoc, textInput, textarea, toggle];
