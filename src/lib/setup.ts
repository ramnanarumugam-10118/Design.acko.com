/* What the set-up steps on "Build a screen with AI" open and download.
   Both come from ACKO's design-to-code SOP. */
import skillFile from "./acko-skill-file.md?url";

/** Where a request for Claude Code on ACKO's enterprise plan is raised. */
export const IT_PORTAL = "https://directory.zoho.in/directory/ackotechnology/home#/myapps";

/** The ACKO skill file: one Markdown file to download and paste into the Claude Code chat.
    It asks Claude to save the ACKO rule in the global instructions file and to download and install ACKO's
    design skill files, and it carries the rule itself. Giving it to Claude again updates both. */
export const ACKO_SKILL_FILE: string = skillFile;

/** The name the file is saved under. */
export const ACKO_SKILL_FILE_NAME = "acko-skill-file.md";
