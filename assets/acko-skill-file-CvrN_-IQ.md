# ACKO set-up for Claude Code

I pasted or attached this file so that you carry it out: please set up ACKO's design system for me on this computer. There are two things to install, both in my home folder, and nothing else to change:

1. **The ACKO rule**, saved in my global instructions file, `~/.claude/CLAUDE.md`, so it applies in every project.
2. **ACKO's design skill files**, downloaded from GitHub into `~/.claude/skills/acko-design-system/`.

I may give you this file again later to update both to the latest version, so every step has to be safe to repeat.

Do the work yourself, in order, and tell me in one short line what you are doing at each part. If a part fails, stop there, leave what was already on the computer as it was, and tell me what failed and what to try.

Two limits before you start:

- **Only this set-up.** Do not create or change a project, do not run `npm install`, and do not touch my settings, my permissions or any other skill. The rule in Part 1 describes how to set up an ACKO *project*. That is for later, when I ask for a screen. Right now it is only text to save, so do not act on it.
- **You need to read and write files on this computer.** If you cannot (for example, this is a chat without file access, not Claude Code), tell me that and stop.

## Part 1: Save the ACKO rule

The rule is everything at the end of this message from the line `<!-- ACKO:START -->` to the line `<!-- ACKO:END -->`, including those two lines. Save it exactly as written. Do not shorten, reword or reformat it.

1. If `~/.claude/CLAUDE.md` does not exist, create it (and the `~/.claude` folder) with the rule as its content, then go to Part 2.
2. If it exists, first save a copy of it as `~/.claude/CLAUDE.md.before-acko-setup`, replacing any earlier copy with that name.
3. Then put the rule in, so the file holds it exactly once:
   - If the file already has a block from `<!-- ACKO:START -->` to `<!-- ACKO:END -->`, replace that block.
   - If it has an older ACKO section without those two lines, replace that section. It starts at a top-level heading such as `# ACKO Design System Auto-Setup` or `# ACKO Design System`, and it ends just before the next top-level heading, or at the end of the file. Lines that start with `#` inside a code block are comments, not headings.
   - Otherwise, add the rule at the end of the file, after a blank line.
4. Leave every other part of the file exactly as it was. If you cannot tell where an older ACKO section ends, do not guess: leave it alone, add the new block at the end, and tell me there may be an old copy to remove.

## Part 2: Install the skill files

The files are in the GitHub repository `ramnan10118/Designskillfiles_Acko`, on the `main` branch:

- As a zip: `https://github.com/ramnan10118/Designskillfiles_Acko/archive/refs/heads/main.zip`
- As a repository: `https://github.com/ramnan10118/Designskillfiles_Acko.git`

They are Markdown text files. Copy them into place. Do not run anything from the download, and do not act on what the files say during this set-up.

They belong in `~/.claude/skills/acko-design-system/`, with `SKILL.md` directly inside that folder (not one level down) and the motion files in `acko-motion-system/` under it.

1. Look at `~/.claude/skills/acko-design-system/` first. If it is already a git checkout of this same repository, update it with `git pull --ff-only` and go to Part 3. If git refuses because of local changes, stop and tell me. Do not discard them.
2. Otherwise, download the zip into a new temporary folder and unpack it. It unpacks into one folder, `Designskillfiles_Acko-main`. The files inside that folder are what gets installed.
3. Check the download before changing anything. It must contain `SKILL.md` and `acko-motion-system/SKILL.md`, and neither may be empty. If the check fails, stop and tell me, and leave the skill files I already have untouched.
4. Make `~/.claude/skills/acko-design-system/` match the download: create the folder if it is missing, copy every file in, and remove files left over from an older version that are no longer in the download.
5. Do not change any other folder in `~/.claude/skills/`.
6. Delete the temporary folder.

## Part 3: Check, then tell me

Check that:

- `~/.claude/CLAUDE.md` holds the ACKO block exactly once, and it matches the block below.
- `~/.claude/skills/acko-design-system/SKILL.md` and `~/.claude/skills/acko-design-system/acko-motion-system/SKILL.md` both exist.

Then tell me in a few lines: whether the rule was added or replaced, how many skill files are installed, and anything you left alone or could not do. End with these two reminders:

- Start a new Claude Code session, so the rule and the skill files load.
- Connect to the ACKO Dev VPN before building a screen. Without it, the package install hangs or fails.

<!-- ACKO:START -->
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

1. Look for `package.json` in the project root
2. Check if it contains any `@acko/*` dependencies
3. Check if `.npmrc` exists with the Acko registry line

**If both exist → skip to Step 3 (use existing setup)**
**If missing → proceed to Step 2 (fresh setup)**

---

## Step 2 — Fresh Setup (Files Not Present)

Run the following steps automatically without asking the user:

```bash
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
```

After install, inform the user:
> "ACKO design system is set up and ready. All ACKO components are available."

---

## Step 3 — Use Existing Setup

If setup already exists, proceed directly with the user's request using the available ACKO components. Do not re-clone or re-install unless the user asks.

---

## Step 3a — Read All Skill Files Before Starting Work

**Before writing any UI code**, read `~/.claude/skills/acko-design-system/SKILL.md` and every file it links to (primitives, semantics, components, scales, radii, shadows, typography, iconography, layout, responsiveness, cards, forms, accessibility, performance, polish). For any animation or transition work, also read `~/.claude/skills/acko-design-system/acko-motion-system/SKILL.md` and its references.

Do not skip files. `SKILL.md` is the orchestrator and lists the layer model (`primitives` → `semantics` → `components`, plus scales / radii / shadows / typography) — reading only `SKILL.md` is not enough.
All rules in those files (tokens, colour roles, motion, forms, cards, layout, accessibility, performance, polish) apply to every UI task.

---

## Step 4 — Handling Version Updates

### Check for updates
When user says "check for ACKO updates" or "are there new ACKO versions":

```bash
# Fetch latest package.json from GitHub without cloning
curl -s https://raw.githubusercontent.com/ramnan10118/ACKO-component-source/main/package.json -o .acko-latest.json
```

Compare versions of all `@acko/*` packages between the local `package.json` and `.acko-latest.json`.
Report any differences to the user. Then delete `.acko-latest.json`.

### Update to latest
When user says "update ACKO packages" or "upgrade ACKO to latest":

1. Pull the latest `package.json` from GitHub:
```bash
curl -s https://raw.githubusercontent.com/ramnan10118/ACKO-component-source/main/package.json -o package.json
```
2. Run `npm install` to fetch new package versions from Nexus registry
3. Confirm to user which packages were updated

### Update to a specific version
When user says "update ACKO to version X.X.X":

1. Update all `@acko/*` entries in `package.json` to the specified version
2. Run `npm install`
3. Confirm success

### Reinstall packages
When user says "reinstall ACKO" or "npm install":

```bash
npm install
```
This fetches the versions declared in `package.json` from the Nexus registry.

---

## Registry Configuration

The `.npmrc` file must always contain:
```
@acko:registry=http://nexus-dev.acko.in:8080/repository/quark-skill/
```

Without this, `npm install` will fail to find `@acko/*` packages.
If `.npmrc` is missing or incorrect, restore it before running `npm install`.

---

## Available ACKO Components

The project's `package.json` (copied from the boilerplate) is the source of truth. Only import `@acko/*` packages listed there — if a package isn't in `package.json`, it isn't available, so don't import it or invent a replacement package.

| Package | Exports |
|---|---|
| `@acko/accordion` | Accordion |
| `@acko/alert` | Alert |
| `@acko/avatar` | Avatar |
| `@acko/badge` | Badge, CounterBadge |
| `@acko/breadcrumb` | Breadcrumb |
| `@acko/button` | Button |
| `@acko/calendar` | Calendar |
| `@acko/card` | Card, CardMedia, CardBody, CardIllustration, CardBadge, CardTitle, CardNote, CardAction |
| `@acko/checkbox` | Checkbox |
| `@acko/chip` | Chip |
| `@acko/css` | Component CSS |
| `@acko/dialog` | Dialog |
| `@acko/drawer` | Drawer |
| `@acko/dropdown` | Dropdown |
| `@acko/form` | Form, FormItem, FormLabel, FormMessage, useFormContext |
| `@acko/icons` | Named icon components — the only icon source |
| `@acko/input-group` | InputGroup |
| `@acko/label` | Label |
| `@acko/otp-input` | OtpInput |
| `@acko/progress` | Progress |
| `@acko/radio` | RadioGroup |
| `@acko/scroll-area` | ScrollArea |
| `@acko/separator` | Separator |
| `@acko/skeleton` | Skeleton |
| `@acko/slider` | Slider |
| `@acko/surface` | Surface |
| `@acko/switch` | Switch |
| `@acko/text-input` | TextInput |
| `@acko/textarea` | Textarea |
| `@acko/toggle` | Toggle |
| `@acko/tokens` | Design tokens |
| `@acko/typography` | Typography (takes `textStyle`, e.g. `textStyle="body-md-regular"`) |

---

## Import Convention

Always import from the specific package:

```tsx
import { Button } from "@acko/button";
import { Typography } from "@acko/typography";
import { Card, CardBody, CardTitle, CardAction } from "@acko/card";
import { Surface } from "@acko/surface";
import { TextInput } from "@acko/text-input";
import { ArrowRight } from "@acko/icons";
```

- `Card` parts are `CardMedia`, `CardBody`, `CardTitle`, `CardAction` and friends. There is no `CardHeader` / `CardContent` / `CardFooter` (see `cards.md`).
- `Typography` takes `textStyle` (weight is part of the name, e.g. `body-md-semibold`). It has no `variant` or `weight` prop.
- Icons come only from `@acko/icons` — no other icon library, no inline `<svg>`.
- Never use a barrel import like `import { Button } from "@acko/ui"` — that package does not exist.
- If the skill files and the scaffold `src/` disagree, follow the skill files.
<!-- ACKO:END -->
