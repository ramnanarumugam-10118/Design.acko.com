import { Avatar } from "@acko/avatar";
import type { AvatarLayout, AvatarSize } from "@acko/avatar";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { CardBody } from "../../../ui/basics";
import { jsx } from "../../code";
import type { ComponentDoc } from "../../types";

const IMPORT = `import { Avatar } from "@acko/avatar";`;

export const avatar: ComponentDoc = {
  slug: "avatar",
  name: "Avatar",
  tag: "Avatar",
  pkg: "@acko/avatar",
  category: "display",
  summary: "Shows who someone is with their photo or initials, so people recognise them at a glance.",
  keywords: "profile picture photo initials person user face member account agent doctor online status",
  preview: () => <Avatar initials="PS" size={48} name="Priya Sharma" subtext="Policy holder" layout="horizontal" />,

  playground: {
    controls: [
      { kind: "choice", id: "size", label: "Size", options: ["24", "32", "40", "48", "64"], initial: "40" },
      { kind: "choice", id: "layout", label: "Name position", options: ["stacked", "horizontal"], initial: "stacked" },
      { kind: "text", id: "initials", label: "Initials", initial: "PS" },
      { kind: "text", id: "name", label: "Name", initial: "Priya Sharma" },
      { kind: "bool", id: "online", label: "Online dot", initial: false },
      { kind: "bool", id: "story", label: "Story ring", initial: false },
    ],
    render: (v) => {
      const name = String(v.name);
      const shared = {
        initials: String(v.initials) || "PS",
        alt: name ? undefined : "Priya Sharma",
        size: Number(v.size) as AvatarSize,
        layout: v.layout as AvatarLayout,
        name: name || undefined,
        online: v.online === true,
      };
      return v.story === true ? <Avatar {...shared} story /> : <Avatar {...shared} />;
    },
    code: (v) =>
      `${IMPORT}\n\n` +
      jsx(
        "Avatar",
        {
          initials: String(v.initials) || "PS",
          alt: String(v.name) ? undefined : "Priya Sharma",
          size: `{${String(v.size)}}`,
          name: v.name,
          layout: v.layout,
          online: v.online,
          story: v.story,
        },
        undefined,
        { size: "{40}", layout: "stacked", online: false, story: false },
      ),
  },

  examples: [
    {
      id: "sizes",
      title: "Sizes",
      note: "24, 32, 40, 48 and 64 wide. 40 is the default.",
      code: `<Avatar initials="PS" alt="Priya Sharma" size={24} />
<Avatar initials="PS" alt="Priya Sharma" size={32} />
<Avatar initials="PS" alt="Priya Sharma" />
<Avatar initials="PS" alt="Priya Sharma" size={48} />
<Avatar initials="PS" alt="Priya Sharma" size={64} />`,
      render: () => (
        <>
          <Avatar initials="PS" alt="Priya Sharma" size={24} />
          <Avatar initials="PS" alt="Priya Sharma" size={32} />
          <Avatar initials="PS" alt="Priya Sharma" />
          <Avatar initials="PS" alt="Priya Sharma" size={48} />
          <Avatar initials="PS" alt="Priya Sharma" size={64} />
        </>
      ),
    },
    {
      id: "with-name",
      title: "With a name",
      note: "The name sits beside the avatar (horizontal) or under it (stacked).",
      code: `<Avatar initials="PS" name="Priya Sharma" subtext="Policy holder" layout="horizontal" />
<Avatar initials="RK" size={48} name="Dr. Rohan Kapoor" subtext="Your doctor" />`,
      render: () => (
        <>
          <Avatar initials="PS" name="Priya Sharma" subtext="Policy holder" layout="horizontal" />
          <Avatar initials="RK" size={48} name="Dr. Rohan Kapoor" subtext="Your doctor" />
        </>
      ),
    },
    {
      id: "status",
      title: "Online dot, story ring and progress ring",
      note: "The progress ring shows only at sizes 40, 48 and 64. An avatar takes a story ring or a progress ring, not both.",
      code: `<Avatar initials="AM" alt="Anita Menon" size={48} online />
<Avatar initials="VN" alt="Vikram Nair" size={48} story />
<Avatar initials="SK" alt="Sana Khan, profile 60% complete" size={64} progress={60} />`,
      render: () => (
        <>
          <Avatar initials="AM" alt="Anita Menon" size={48} online />
          <Avatar initials="VN" alt="Vikram Nair" size={48} story />
          <Avatar initials="SK" alt="Sana Khan, profile 60% complete" size={64} progress={60} />
        </>
      ),
    },
    {
      id: "in-a-card",
      title: "In a card, with an action",
      note: "The avatar comes first, then the name, then the button.",
      code: `<div className="w-360 max-w-full">
  <Card>
    <div className="acko-card__body">
      <div className="flex w-full flex-wrap items-center justify-between gap-12">
        <Avatar initials="RK" size={48} name="Rohan Kapoor" subtext="Your claim manager" layout="horizontal" online />
        <Button variant="secondary" size="sm">Call Rohan</Button>
      </div>
    </div>
  </Card>
</div>`,
      render: () => (
        <div className="w-360 max-w-full">
          <Card>
            <CardBody>
              <div className="flex w-full flex-wrap items-center justify-between gap-12">
                <Avatar initials="RK" size={48} name="Rohan Kapoor" subtext="Your claim manager" layout="horizontal" online />
                <Button variant="secondary" size="sm">
                  Call Rohan
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      ),
    },
  ],

  when: [
    "A person in a list or a card: a policy holder, a family member, a claim manager, a doctor.",
    "The signed-in person, in the header or on the account page.",
    "Showing that someone can be reached right now, with the online dot.",
  ],
  notFor: ["A logo or a product picture: use an image.", "A thing, like a car or a hospital: use an icon.", "A count of people or items: use a counter badge."],
  choose: [
    "Use a photo when you have one. Initials are the fallback, and they also show if the photo can't load.",
    "40 is the default. Use 24 or 32 in dense rows, 48 or 64 on profile screens.",
    "Put the name beside the avatar (horizontal) in lists, and under it (stacked) in a grid of people.",
  ],
  pairs: [
    ["Use one or two initials: “PS” for Priya Sharma.", "Squeeze in three letters or a whole first name."],
    ["Pass name and subtext to the avatar, so the text sizes and lines up with it.", "Lay out your own text next to a bare avatar."],
    ["Show the online dot only when the person can really be reached now.", "Use the dot as decoration, or for something else like “verified”."],
    ["Pick the story ring or the progress ring.", "Try to show both. The avatar takes only one."],
  ],
  a11y: [
    "When no name is shown, set alt to the person's name. It becomes the spoken name of the photo or the initials.",
    "When the name is shown next to the avatar, leave alt out, or the name is read twice. The initials are still read out before the name.",
    "The online dot is read out as “Online”.",
    "The progress ring reports its value from 0 to 100, but it has no name of its own. Say what it measures in alt or in the text nearby.",
  ],

  importLine: IMPORT,
  props: [
    { prop: "initials", choices: ["text, one or two letters"], fallback: "–" },
    { prop: "src", choices: ["the address of a photo"], fallback: "–", note: "Falls back to the initials if the photo can't load." },
    { prop: "alt", choices: ["text"], fallback: "–", note: "The spoken name." },
    { prop: "size", choices: ["24", "32", "40", "48", "64"], fallback: "40" },
    { prop: "name", choices: ["text"], fallback: "–", note: "First line of text." },
    { prop: "subtext", choices: ["text"], fallback: "–", note: "Second line of text." },
    { prop: "layout", choices: ["stacked", "horizontal"], fallback: "stacked", note: "Where name and subtext sit." },
    { prop: "online", choices: ["true", "false"], fallback: "false", note: "A green dot at the bottom right." },
    { prop: "story", choices: ["true", "false"], fallback: "false", note: "A ring around the avatar. Can't be combined with progress." },
    { prop: "progress", choices: ["a number from 0 to 100"], fallback: "–", note: "A ring that fills up. Sizes 40, 48 and 64 only." },
  ],
  compose: [
    "Give it initials, src or both. With both, the photo shows and the initials are the fallback.",
    "Pass name and subtext instead of placing your own text beside it.",
    "In a row with an action, the order is avatar, text, then button.",
    "story and progress can't be used together.",
  ],
};
