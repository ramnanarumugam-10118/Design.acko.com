import type { ComponentDoc } from "../../types";
import { ClaimForm, FormPlay, FormPreview, NomineeForm, OwnerQuestion } from "./demos/form";

const IMPORT = `import { Form, FormItem, FormLabel, FormMessage } from "@acko/form";`;

export const form: ComponentDoc = {
  slug: "form",
  name: "Form",
  tag: "Form",
  pkg: "@acko/form",
  category: "forms",
  summary: "Groups fields that are sent together, and sends them when someone presses the button or Enter.",
  keywords: "fields submit send save details nominee claim login sign up validation error formitem formlabel formmessage",
  fit: "tall",
  preview: () => <FormPreview />,

  playground: {
    fill: true,
    controls: [
      { kind: "bool", id: "noValidate", label: "Turn off the browser's own error pop-ups", initial: true },
      { kind: "bool", id: "required", label: "Field is required", initial: true },
      { kind: "text", id: "help", label: "Help text", initial: "We'll send your policy here." },
      { kind: "text", id: "button", label: "Button label", initial: "Get my quote" },
    ],
    render: (v) => <FormPlay noValidate={v.noValidate === true} required={v.required === true} help={String(v.help)} button={String(v.button) || "Get my quote"} />,
    code: (v) => {
      const field = `<TextInput label="Email" inputType="email"${v.required === true ? " required" : ""}${v.help ? ` helperText="${String(v.help)}"` : ""} />`;
      return (
        `import { Button } from "@acko/button";\nimport { Form } from "@acko/form";\nimport { TextInput } from "@acko/text-input";\n\n` +
        `<Form${v.noValidate === true ? "" : " noValidate={false}"} onSubmit={(event) => event.preventDefault()}>\n` +
        `  ${field}\n` +
        `  <Button type="submit">${String(v.button) || "Get my quote"}</Button>\n` +
        `</Form>`
      );
    },
  },

  examples: [
    {
      id: "short-form",
      title: "A short form",
      note: "Fields keep their own label and show their own error. Press the button with the fields empty to see the errors.",
      fill: true,
      code: `const [name, setName] = useState("");
const [mobile, setMobile] = useState("");
const [tried, setTried] = useState(false);
const [saved, setSaved] = useState(false);
const nameError = tried && name.trim() === "" ? "Enter the nominee's full name." : undefined;
const mobileError = tried && mobile.length !== 10 ? "Enter a 10-digit mobile number." : undefined;

<Form
  onSubmit={(event) => {
    event.preventDefault();
    setTried(true);
    setSaved(name.trim() !== "" && mobile.length === 10);
  }}
>
  <TextInput
    label="Nominee's full name"
    inputType="name"
    required
    onChange={(event) => setName(event.target.value)}
    errorText={nameError}
  />
  <TextInput
    label="Nominee's mobile number"
    inputType="phone"
    maxLength={10}
    required
    onChange={(event) => setMobile(event.target.value)}
    errorText={mobileError}
  />
  <Button type="submit">Save nominee</Button>
  {saved && (
    <Typography textStyle="body-md-regular" color="success" role="status">
      Nominee saved.
    </Typography>
  )}
</Form>`,
      render: () => <NomineeForm />,
    },
    {
      id: "sending",
      title: "While it sends",
      note: "Put the button in loading so it can't be pressed twice. The loader hides the button label, so say what is happening in a line nearby.",
      fill: true,
      code: `const [sending, setSending] = useState(false);
const [sent, setSent] = useState(false);

<Form
  onSubmit={async (event) => {
    event.preventDefault();
    setSending(true);
    await new Promise((done) => setTimeout(done, 1500));
    setSending(false);
    setSent(true);
  }}
>
  <Textarea
    label="What happened?"
    placeholder="For example: a bike scraped the rear bumper while the car was parked."
  />
  <Button type="submit" loading={sending}>
    Send claim details
  </Button>
  {(sending || sent) && (
    <Typography textStyle="body-md-regular" color={sending ? "secondary" : "success"} role="status">
      {sending ? "Sending your claim details..." : "Sent. We'll message you with the next step."}
    </Typography>
  )}
</Form>`,
      render: () => <ClaimForm />,
    },
    {
      id: "parts",
      title: "A question built from parts",
      note: "For a control with no label of its own, wrap it in FormItem with a FormLabel above and a FormMessage below.",
      fill: true,
      code: `const [owner, setOwner] = useState("");

<Form onSubmit={(event) => event.preventDefault()}>
  <FormItem name="owner">
    <FormLabel required>Is the car registered in your name?</FormLabel>
    <ToggleGroup
      type="single"
      variant="outline"
      stretch
      aria-label="Is the car registered in your name?"
      value={owner}
      onValueChange={(next) => setOwner(next as string)}
    >
      <ToggleGroupItem value="yes">Yes</ToggleGroupItem>
      <ToggleGroupItem value="no">No</ToggleGroupItem>
    </ToggleGroup>
    <FormMessage>If not, we'll ask for the owner's details next.</FormMessage>
  </FormItem>
  <Button type="submit">Continue</Button>
</Form>`,
      render: () => <OwnerQuestion />,
    },
  ],

  when: [
    "Any set of fields that are sent together: nominee details, a claim, a login.",
    "When pressing Enter in a field should send the answers.",
    "When the answers take a moment to send and a second press must be stopped.",
  ],
  notFor: [
    "A single control that acts straight away, like a switch or a filter: use it on its own.",
    "Grouping content that isn't fields: use a card or a surface.",
  ],
  choose: [
    "Fields with their own label, like Text input, Textarea and Dropdown, go straight inside Form.",
    "Controls without a label, like a toggle group or a slider, go inside FormItem, with a FormLabel above and a FormMessage below.",
  ],
  pairs: [
    ["Use one column, with one question per row.", "Put fields side by side on a phone."],
    ["End with one primary button that says what happens: “Save nominee”.", "End with “Submit”, or with two primary buttons."],
    ["Check a field when someone leaves it, and check them all when the button is pressed.", "Show an error on the first letter someone types."],
    ["Ask only for what you need at this step.", "Add “nice to have” questions that slow people down."],
  ],
  a11y: [
    "It is a real form, so pressing Enter in a field presses the button that has type=\"submit\".",
    "While onSubmit is still working, the form is marked as busy for screen readers.",
    "The star that FormLabel shows for required is hidden from screen readers. Mark the control itself as required too.",
    "FormLabel only names a control when htmlFor matches the control's id. For a group of buttons, give the group an aria-label as well.",
  ],

  importLine: IMPORT,
  props: [
    {
      prop: "onSubmit",
      choices: ["a function that receives the submit event"],
      fallback: "–",
      note: "Call event.preventDefault() first, or the page reloads. If it returns a promise, the form stays busy until it finishes.",
    },
    { prop: "noValidate", choices: ["true", "false"], fallback: "true", note: "true turns off the browser's own error pop-ups, so you can show your own messages." },
    { prop: "FormItem: name", choices: ["text"], fallback: "–", note: "Required. The name you pass to setError to show an error under this item." },
    { prop: "FormLabel: htmlFor", choices: ["the id of the control"], fallback: "–" },
    { prop: "FormLabel: required", choices: ["true", "false"], fallback: "false", note: "Adds a star after the label." },
    { prop: "FormMessage: children", choices: ["text"], fallback: "–", note: "Help text under the control. It hides while the item shows an error." },
  ],
  propsNote: "The required mark, the help text and the button label in the playground belong to the Text input and the Button inside the form. They are options of those components, not of Form.",
  compose: [
    "Put the form inside a Card. Fields should not sit straight on the page background or on a Surface.",
    "Start onSubmit with event.preventDefault(), because the form does not do it for you. Give the main button type=\"submit\", and loading while the answers are being sent.",
    "The form stacks its children with 16 between them. FormItem stacks its label, control and message with 8 between them. Add no margins of your own.",
    "FormItem and useFormContext() only work inside a Form. Fields with errorText should use it; for anything else, useFormContext().setError(name, { message }) shows a message under the FormItem with that name.",
  ],
};
