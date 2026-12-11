import type { CalendarVariant, CalendarView } from "@acko/calendar";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";
import { BirthDate, CalendarPlay, CalendarPreview, DateField, DateInputPreview, StartDate, TripDates } from "./demos/calendar";

const IMPORT = `import { Calendar } from "@acko/calendar";`;

/** The state line and names that go with each variant in the playground code. */
const STATE: Record<string, { line: string; value: string; setter: string }> = {
  single: { line: `const [date, setDate] = useState<Date | null>(null);`, value: "date", setter: "setDate" },
  range: { line: `const [range, setRange] = useState<DateRange | null>(null);`, value: "range", setter: "setRange" },
  multi: { line: `const [dates, setDates] = useState<Date[]>([]);`, value: "dates", setter: "setDates" },
};

export const calendar: ComponentDoc = {
  slug: "calendar",
  name: "Calendar",
  tag: "Calendar",
  pkg: "@acko/calendar",
  category: "forms",
  summary: "Lets someone pick a date, a range of dates or several dates from a month view.",
  keywords: "date picker day month year range trip travel policy start date of birth dob birthday schedule dateinput",
  fit: "tall",
  preview: () => <CalendarPreview />,
  parts: [
    {
      name: "Date input",
      tag: "DateInput",
      summary: "A field where someone types a date, or picks it from a calendar that opens from the field.",
      keywords: "date field picker form type day month year birthday date of birth dob policy start dateinput",
      preview: () => <DateInputPreview />,
    },
  ],

  playground: {
    controls: [
      { kind: "choice", id: "variant", label: "Variant", options: ["single", "range", "multi"], initial: "single" },
      { kind: "choice", id: "view", label: "Opens on", options: ["day", "month", "year"], initial: "day" },
      { kind: "bool", id: "showToday", label: "“Today” button", initial: true },
      { kind: "bool", id: "futureOnly", label: "Block past dates", initial: false },
    ],
    render: (v) => (
      <CalendarPlay
        key={`${v.variant}-${v.view}`}
        variant={v.variant as CalendarVariant}
        view={v.view as CalendarView}
        showToday={v.showToday === true}
        futureOnly={v.futureOnly === true}
      />
    ),
    code: (v) => {
      const state = STATE[String(v.variant)] ?? STATE.single;
      return (
        `import { useState } from "react";\n${IMPORT}${v.variant === "range" ? `\nimport type { DateRange } from "@acko/calendar";` : ""}\n\n${state.line}\n\n` +
        jsx(
          "Calendar",
          {
            variant: v.variant,
            value: `{${state.value}}`,
            onChange: `{${state.setter}}`,
            defaultView: v.view,
            showToday: v.showToday,
            minDate: v.futureOnly === true ? "{new Date()}" : undefined,
          },
          undefined,
          { variant: "single", defaultView: "day", showToday: true },
        )
      );
    },
  },

  examples: [
    {
      id: "single",
      title: "One date",
      note: "minDate greys out the days that can't be picked. Here, anything before today.",
      code: `const [start, setStart] = useState<Date | null>(null);

<Calendar value={start} onChange={setStart} minDate={new Date()} />`,
      render: () => <StartDate />,
    },
    {
      id: "range",
      title: "A start and an end",
      note: "The first tap sets the start and the second sets the end. Good for the dates of a trip.",
      code: `const [trip, setTrip] = useState<DateRange | null>(null);

<Calendar variant="range" value={trip} onChange={setTrip} minDate={new Date()} />`,
      render: () => <TripDates />,
    },
    {
      id: "date-input",
      title: "As a field in a form",
      note: "DateInput comes in the same package. People can type the date or open the calendar from the button.",
      code: `const [start, setStart] = useState<Date | null>(null);

<DateInput label="Policy start date" value={start} onChange={setStart} minDate={new Date()} />`,
      render: () => <DateField />,
    },
    {
      id: "date-of-birth",
      title: "Date of birth",
      note: "mode=\"dob\" opens on the list of years, stops at today, and checks the person is 18 or older.",
      code: `const [dob, setDob] = useState<Date | null>(null);

<DateInput mode="dob" label="Date of birth" value={dob} onChange={setDob} />`,
      render: () => <BirthDate />,
    },
  ],

  when: [
    "Picking a date where the day of the week or the days around it matter: a policy start date, a garage visit.",
    "Picking a start and an end together, like the dates of a trip.",
    "Picking several separate days, with the multi variant.",
  ],
  notFor: [
    "A date in a form: use DateInput from the same package, so people can type it too.",
    "A few fixed periods, like 1, 2 or 3 years: use chips or a radio group.",
  ],
  choose: [
    "single picks one date, range picks a start and an end, multi picks separate days.",
    "Use Calendar on its own only when it stays open on the page. In a form, DateInput shows a field and opens the calendar from it.",
    "For a date of birth use DateInput with mode=\"dob\". It opens on the list of years, so nobody taps back through hundreds of months.",
  ],
  pairs: [
    ["Set minDate and maxDate so days that can't be chosen are greyed out.", "Let someone pick a day and then tell them it isn't allowed."],
    ["Ask the question above the calendar: “When should your policy start?”", "Show a calendar with nothing to say what the date is for."],
    ["In range, wait for the end date before moving on.", "Move to the next step after the first tap, when only the start is set."],
    ["Use DateInput in forms, so a date people know by heart can be typed.", "Make people tap through months to reach a date they could type in a second."],
  ],
  a11y: [
    "Arrow keys move between days. Page Up and Page Down change the month. Home and End jump to the ends of the week.",
    "Each day is read out as a full date, and screen readers are told which day is today and which is picked.",
    "The arrows at the top are named “Previous month” and “Next month”.",
    "In DateInput the calendar button is named “Open calendar”. Change the name with openPickerLabel.",
  ],

  importLine: `import { Calendar, DateInput } from "@acko/calendar";`,
  props: [
    { prop: "variant", choices: ["single", "range", "multi"], fallback: "single" },
    { prop: "value", choices: ["a Date (single)", "{ start, end } (range)", "a list of Dates (multi)"], fallback: "–" },
    { prop: "onChange", choices: ["a function that receives the new value"], fallback: "–", note: "In range it is called twice: with the start, then with the start and end." },
    { prop: "minDate", choices: ["a Date"], fallback: "–", note: "The earliest day that can be picked. Set it to today to block past dates." },
    { prop: "maxDate", choices: ["a Date"], fallback: "–", note: "The latest day that can be picked." },
    { prop: "disabledDates", choices: ["a list of Dates"], fallback: "–", note: "Single days that can't be picked." },
    { prop: "defaultView", choices: ["day", "month", "year"], fallback: "day", note: "What the calendar shows first." },
    { prop: "defaultMonth", choices: ["a Date"], fallback: "–", note: "The month shown first when nothing is picked. Otherwise it opens on the picked date, or today." },
    { prop: "showToday", choices: ["true", "false"], fallback: "true", note: "The “Today” button in the top row." },
    { prop: "locale", choices: ["a language code"], fallback: "en-IN", note: "Sets the month and weekday names." },
    { prop: "DateInput: mode", choices: ["date", "dob"], fallback: "date", note: "dob is for a date of birth." },
    { prop: "DateInput: minAge", choices: ["a number of years"], fallback: "18", note: "Only with mode=\"dob\". Younger dates show an error." },
  ],
  compose: [
    "Keep the picked date in state and pass it back as value, so the rest of the screen can use it.",
    "The value is a Date, not text. DateInput also gives you a Date, or null while the field is empty or wrong.",
    "DateInput takes the same label, helperText and errorText as Text input, plus mode, minDate, maxDate and minAge.",
    "On a phone, DateInput opens the calendar in a sheet from the bottom with Apply and Cancel buttons.",
  ],
};
