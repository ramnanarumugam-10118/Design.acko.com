/* What the set-up steps on "Build a screen with AI" open, download and copy.
   All three come from ACKO's design-to-code SOP. */

/** Where a request for Claude Code on ACKO's enterprise plan is raised. */
export const IT_PORTAL = "https://directory.zoho.in/directory/ackotechnology/home#/myapps";

/** ACKO's design skill files, as one zip. */
export const SKILLS_ZIP = "https://github.com/ramnan10118/Designskillfiles_Acko/archive/refs/heads/main.zip";

/** What "Copy the ACKO rule" copies: the request to Claude Code, then the rule itself, ready to paste and send. */
export const ACKO_RULE = `Save the ACKO rule below as a global rule in my ~/.claude/CLAUDE.md, so it applies in every project. If an ACKO section is already there, replace it with this one.

# ACKO Design System Auto-Setup

## When to Trigger

Activate this rule whenever the user:
- Mentions "ACKO components", "ACKO design system", or "@acko"
- Asks to build a UI or page (in the context of an Acko/insurance project)
- Mentions specific component names: Button, Card, Badge, Typography, etc.
- Says "set up ACKO", "install ACKO", "update ACKO"

---

## Step 1 — Detect Existing Setup

Before doing anything, check if the project already has ACKO set up:

1. Look for \`package.json\` in the project root
2. Check if it contains any \`@acko/*\` dependencies
3. Check if \`.npmrc\` exists with the Acko registry line

**If both exist → skip to Step 3 (use existing setup)**
**If missing → proceed to Step 2 (fresh setup)**

---

## Step 2 — Fresh Setup (Files Not Present)

Run the following steps automatically without asking the user:

\`\`\`bash
# 1. Clone the boilerplate (only the files, not as a nested git repo)
git clone --depth=1 https://github.com/ramnan10118/ACKO-component-source.git .acko-tmp

# 2. Copy required files into the current project
cp .acko-tmp/package.json ./package.json
cp .acko-tmp/.npmrc ./.npmrc
cp .acko-tmp/vite.config.ts ./vite.config.ts
cp .acko-tmp/tsconfig.json ./tsconfig.json
cp .acko-tmp/tsconfig.app.json ./tsconfig.app.json
cp .acko-tmp/tsconfig.node.json ./tsconfig.node.json
cp .acko-tmp/index.html ./index.html
cp -r .acko-tmp/src ./src
cp -r .acko-tmp/public ./public

# 3. Clean up temp folder
rm -rf .acko-tmp

# 4. Install packages from Nexus registry
npm install
\`\`\`

After install, inform the user:
> "ACKO design system is set up and ready. All ACKO components are available."

---

## Step 3 — Use Existing Setup

If setup already exists, proceed directly with the user's request using the available ACKO components. Do not re-clone or re-install unless the user asks.

---

## Step 3a — Read All Skill Files Before Starting Work

**Before writing any UI code**, read \`~/.claude/skills/acko-design-system/SKILL.md\` and every file it links to (primitives, semantics, components, scales, radii, shadows, typography, iconography, layout, responsiveness, cards, forms, accessibility, performance, polish). For any animation or transition work, also read \`~/.claude/skills/acko-design-system/acko-motion-system/SKILL.md\` and its references.

Do not skip files. \`SKILL.md\` is the orchestrator and lists the layer model (\`primitives\` → \`semantics\` → \`components\`, plus scales / radii / shadows / typography) — reading only \`SKILL.md\` is not enough.
All rules in those files (tokens, colour roles, motion, forms, cards, layout, accessibility, performance, polish) apply to every UI task.

---

## Step 4 — Handling Version Updates

### Check for updates
When user says "check for ACKO updates" or "are there new ACKO versions":

\`\`\`bash
# Fetch latest package.json from GitHub without cloning
curl -s https://raw.githubusercontent.com/ramnan10118/ACKO-component-source/main/package.json -o .acko-latest.json
\`\`\`

Compare versions of all \`@acko/*\` packages between the local \`package.json\` and \`.acko-latest.json\`.
Report any differences to the user. Then delete \`.acko-latest.json\`.

### Update to latest
When user says "update ACKO packages" or "upgrade ACKO to latest":

1. Pull the latest \`package.json\` from GitHub:
\`\`\`bash
curl -s https://raw.githubusercontent.com/ramnan10118/ACKO-component-source/main/package.json -o package.json
\`\`\`
2. Run \`npm install\` to fetch new package versions from Nexus registry
3. Confirm to user which packages were updated

### Update to a specific version
When user says "update ACKO to version X.X.X":

1. Update all \`@acko/*\` entries in \`package.json\` to the specified version
2. Run \`npm install\`
3. Confirm success

### Reinstall packages
When user says "reinstall ACKO" or "npm install":

\`\`\`bash
npm install
\`\`\`
This fetches the versions declared in \`package.json\` from the Nexus registry.

---

## Registry Configuration

The \`.npmrc\` file must always contain:
\`\`\`
@acko:registry=http://nexus-dev.acko.in:8080/repository/quark-skill/
\`\`\`

Without this, \`npm install\` will fail to find \`@acko/*\` packages.
If \`.npmrc\` is missing or incorrect, restore it before running \`npm install\`.

---

## Available ACKO Components

The project's \`package.json\` (copied from the boilerplate) is the source of truth. Only import \`@acko/*\` packages listed there — if a package isn't in \`package.json\`, it isn't available, so don't import it or invent a replacement package.

| Package | Exports |
|---|---|
| \`@acko/accordion\` | Accordion |
| \`@acko/alert\` | Alert |
| \`@acko/avatar\` | Avatar |
| \`@acko/badge\` | Badge, CounterBadge |
| \`@acko/breadcrumb\` | Breadcrumb |
| \`@acko/button\` | Button |
| \`@acko/calendar\` | Calendar |
| \`@acko/card\` | Card, CardMedia, CardBody, CardIllustration, CardBadge, CardTitle, CardNote, CardAction |
| \`@acko/checkbox\` | Checkbox |
| \`@acko/chip\` | Chip |
| \`@acko/css\` | Component CSS |
| \`@acko/dialog\` | Dialog |
| \`@acko/drawer\` | Drawer |
| \`@acko/dropdown\` | Dropdown |
| \`@acko/form\` | Form, FormItem, FormLabel, FormMessage, useFormContext |
| \`@acko/icons\` | Named icon components — the only icon source |
| \`@acko/input-group\` | InputGroup |
| \`@acko/label\` | Label |
| \`@acko/otp-input\` | OtpInput |
| \`@acko/progress\` | Progress |
| \`@acko/radio\` | RadioGroup |
| \`@acko/scroll-area\` | ScrollArea |
| \`@acko/separator\` | Separator |
| \`@acko/skeleton\` | Skeleton |
| \`@acko/slider\` | Slider |
| \`@acko/surface\` | Surface |
| \`@acko/switch\` | Switch |
| \`@acko/text-input\` | TextInput |
| \`@acko/textarea\` | Textarea |
| \`@acko/toggle\` | Toggle |
| \`@acko/tokens\` | Design tokens |
| \`@acko/typography\` | Typography (takes \`textStyle\`, e.g. \`textStyle="body-md-regular"\`) |

---

## Import Convention

Always import from the specific package:

\`\`\`tsx
import { Button } from "@acko/button";
import { Typography } from "@acko/typography";
import { Card, CardBody, CardTitle, CardAction } from "@acko/card";
import { Surface } from "@acko/surface";
import { TextInput } from "@acko/text-input";
import { ArrowRight } from "@acko/icons";
\`\`\`

- \`Card\` parts are \`CardMedia\`, \`CardBody\`, \`CardTitle\`, \`CardAction\` and friends. There is no \`CardHeader\` / \`CardContent\` / \`CardFooter\` (see \`cards.md\`).
- \`Typography\` takes \`textStyle\` (weight is part of the name, e.g. \`body-md-semibold\`). It has no \`variant\` or \`weight\` prop.
- Icons come only from \`@acko/icons\` — no other icon library, no inline \`<svg>\`.
- Never use a barrel import like \`import { Button } from "@acko/ui"\` — that package does not exist.
- If the skill files and the scaffold \`src/\` disagree, follow the skill files.
`;
