import { useId, useState } from "react";
import { Button } from "@acko/button";
import { Dialog } from "@acko/dialog";
import type { DialogSize } from "@acko/dialog";
import { Drawer } from "@acko/drawer";
import type { DrawerSide, DrawerSize } from "@acko/drawer";
import { Download, Tick } from "@acko/icons";
import { Separator } from "@acko/separator";
import { Typography } from "@acko/typography";
import { DataTable } from "../../../ui/table";
import { Tabs, TabPanel } from "../../../ui/tabs";

/* Small pieces with their own state, used by the structure registry.
   They live here so the registry files export data only.
   The example code on each page is cut from this file as text (see demoCode in ../display/snippet.ts),
   so keep every example a plain "export function Name() { … }" that reads well on its own. */

/* ── Dialog ───────────────────────────────────────────────── */

/** The dialog in the playground. The footer is always there, so it can always be closed. */
export function DialogPlay({ size, title, description, dismissible }: { size: DialogSize; title: string; description: string; dismissible: boolean }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open the dialog</Button>
      <Dialog
        open={open}
        onClose={close}
        size={size}
        title={title || undefined}
        description={description || undefined}
        dismissible={dismissible}
        footer={
          <>
            <Button variant="ghost" onClick={close}>
              Keep add-on
            </Button>
            <Button variant="destructive-high" onClick={close}>
              Remove add-on
            </Button>
          </>
        }
      >
        <Typography textStyle="body-md-regular">Without this add-on, a claim pays for new parts only after taking off an amount for wear and tear.</Typography>
      </Dialog>
    </>
  );
}

export function CancelPolicy() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button variant="destructive-low" onClick={() => setOpen(true)}>Cancel policy</Button>
      <Dialog
        open={open}
        onClose={close}
        size="sm"
        title="Cancel your bike policy?"
        description="Your cover ends today. This can't be undone."
        footer={
          <>
            <Button variant="ghost" onClick={close}>Keep policy</Button>
            <Button variant="destructive-high" onClick={close}>Cancel policy</Button>
          </>
        }
      >
        <Typography textStyle="body-md-regular">We will refund ₹640 to your bank account in 5 to 7 working days.</Typography>
      </Dialog>
    </>
  );
}

export function DialogSizes() {
  const [size, setSize] = useState<DialogSize | null>(null);
  const close = () => setSize(null);

  return (
    <>
      <Button variant="secondary" onClick={() => setSize("sm")}>Open small</Button>
      <Button variant="secondary" onClick={() => setSize("md")}>Open medium</Button>
      <Button variant="secondary" onClick={() => setSize("lg")}>Open large</Button>
      <Button variant="secondary" onClick={() => setSize("xl")}>Open extra large</Button>
      <Dialog
        open={size !== null}
        onClose={close}
        size={size ?? "md"}
        title="What zero depreciation covers"
        footer={<Button onClick={close}>Back to add-ons</Button>}
      >
        <Typography textStyle="body-md-regular">
          In a claim, we pay the full cost of new parts. Without this add-on, we take off an amount for wear and tear, and you pay the difference.
        </Typography>
      </Dialog>
    </>
  );
}

export function ConfirmCar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Renew car policy</Button>
      <Dialog
        open={open}
        onClose={close}
        dismissible={false}
        title="Is this still your car?"
        description="Maruti Swift, KA 01 AB 1234"
        footer={
          <>
            <Button variant="secondary" onClick={close}>Change details</Button>
            <Button onClick={close}>Pay ₹8,499</Button>
          </>
        }
      >
        <Typography textStyle="body-md-regular">Your premium is based on these details. Check them before you pay.</Typography>
      </Dialog>
    </>
  );
}

/* ── Drawer ───────────────────────────────────────────────── */

/** The drawer in the playground. The footer is always there, so it can always be closed. */
export function DrawerPlay({ side, size, title, description, dismissible }: { side: DrawerSide; size: DrawerSize; title: string; description: string; dismissible: boolean }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open the drawer</Button>
      <Drawer
        open={open}
        onClose={close}
        side={side}
        size={size}
        title={title || undefined}
        description={description || undefined}
        dismissible={dismissible}
        footer={<Button onClick={close}>Close the drawer</Button>}
      >
        <Typography textStyle="body-md-regular">Your policy covers accidents, theft, fire and floods. It renews on 14 March 2027.</Typography>
      </Drawer>
    </>
  );
}

export function PolicyDetails() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>View policy details</Button>
      <Drawer
        open={open}
        onClose={close}
        title="Car insurance"
        description="Maruti Swift, KA 01 AB 1234"
        footer={<Button iconLeft={<Download />} onClick={close}>Download policy</Button>}
      >
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-2">
            <Typography textStyle="label-sm-regular" color="secondary">Policy number</Typography>
            <Typography textStyle="body-md-medium">DCAR00912345</Typography>
          </div>
          <div className="flex flex-col gap-2">
            <Typography textStyle="label-sm-regular" color="secondary">Plan</Typography>
            <Typography textStyle="body-md-medium">Comprehensive, with zero depreciation</Typography>
          </div>
          <div className="flex flex-col gap-2">
            <Typography textStyle="label-sm-regular" color="secondary">Renews on</Typography>
            <Typography textStyle="body-md-medium">14 March 2027</Typography>
          </div>
          <div className="flex flex-col gap-2">
            <Typography textStyle="label-sm-regular" color="secondary">Premium</Typography>
            <Typography textStyle="body-md-medium">₹8,499 a year</Typography>
          </div>
        </div>
      </Drawer>
    </>
  );
}

export function RenewSheet() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Renew bike policy</Button>
      <Drawer
        open={open}
        onClose={close}
        side="bottom"
        title="Renew your bike policy"
        description="Honda Activa, KA 05 MN 4321"
        footer={
          <>
            <Button variant="ghost" onClick={close}>Remind me later</Button>
            <Button onClick={close}>Pay ₹1,299</Button>
          </>
        }
      >
        <div className="flex flex-col gap-12">
          <div className="flex justify-between gap-16">
            <Typography textStyle="body-md-regular" color="secondary">Third-party cover</Typography>
            <Typography textStyle="body-md-regular">₹714</Typography>
          </div>
          <div className="flex justify-between gap-16">
            <Typography textStyle="body-md-regular" color="secondary">Own damage cover</Typography>
            <Typography textStyle="body-md-regular">₹387</Typography>
          </div>
          <div className="flex justify-between gap-16">
            <Typography textStyle="body-md-regular" color="secondary">GST at 18%</Typography>
            <Typography textStyle="body-md-regular">₹198</Typography>
          </div>
          <Separator />
          <div className="flex justify-between gap-16">
            <Typography textStyle="body-md-semibold">Total</Typography>
            <Typography textStyle="body-md-semibold">₹1,299</Typography>
          </div>
        </div>
      </Drawer>
    </>
  );
}

export function CoverList() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const covered = [
    "Damage in an accident",
    "Theft of the car",
    "Fire",
    "Floods, storms and earthquakes",
    "Damage in a riot or a strike",
    "Damage while the car is towed",
    "Broken glass",
    "Falling trees and other objects",
    "Damage by animals",
    "Injury to the owner while driving",
    "Harm to other people",
    "Damage to other people's property",
    "Towing to the nearest garage",
    "Legal costs after an accident",
  ];

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>See what is covered</Button>
      <Drawer
        open={open}
        onClose={close}
        size="sm"
        title="What is covered"
        description="Comprehensive car insurance"
        footer={<Button onClick={close}>Go back</Button>}
      >
        <div className="flex flex-col gap-16">
          {covered.map((item) => (
            <div key={item} className="flex items-center gap-12">
              <span className="inline-flex size-16 shrink-0 text-(--iconBrand) [&_svg]:size-full" aria-hidden="true">
                <Tick />
              </span>
              <Typography textStyle="body-md-regular">{item}</Typography>
            </div>
          ))}
        </div>
      </Drawer>
    </>
  );
}

/* ── Tabs ─────────────────────────────────────────────────── */

/** The still picture of tabs. Its ids come from useId, so it can sit on a page next to real tabs. */
export function TabsPreview() {
  const idBase = useId();
  return (
    <Tabs
      label="Car policy"
      idBase={idBase}
      value="cover"
      onChange={() => {}}
      items={[
        { id: "cover", label: "Cover" },
        { id: "claims", label: "Claims" },
        { id: "documents", label: "Documents" },
      ]}
    />
  );
}

const PLAY_TABS = [
  { id: "cover", label: "Cover", text: "Accidents, theft, fire and floods. Zero depreciation is included." },
  { id: "claims", label: "Claims", text: "1 claim in review: windshield repair, ₹6,400." },
  { id: "documents", label: "Documents", text: "Your policy document and 2 payment receipts." },
  { id: "payments", label: "Payments", text: "₹8,499 paid on 14 March 2026. Next payment on 14 March 2027." },
  { id: "nominee", label: "Nominee", text: "Priya Sharma, added on 2 January 2026." },
];

/** The tabs in the playground: how many there are, and which one starts selected. Not shown as code. */
export function TabsPlay({ count, selected }: { count: number; selected: "first" | "second" | "last" }) {
  const items = PLAY_TABS.slice(0, count);
  const start = selected === "first" ? items[0] : selected === "second" ? items[1] : items[items.length - 1];
  const [tab, setTab] = useState(start.id);
  const idBase = useId();

  return (
    <div className="m-auto flex w-full max-w-480 flex-col gap-16">
      <Tabs label="Car policy" idBase={idBase} value={tab} onChange={setTab} items={items} />
      <TabPanel idBase={idBase} id={tab}>
        <Typography textStyle="body-md-regular">{items.find((item) => item.id === tab)?.text}</Typography>
      </TabPanel>
    </div>
  );
}

export function PolicyTabs() {
  const [tab, setTab] = useState("cover");

  return (
    <div className="flex flex-col gap-16">
      <Tabs
        label="Car policy"
        idBase="policy"
        value={tab}
        onChange={setTab}
        items={[
          { id: "cover", label: "Cover" },
          { id: "claims", label: "Claims" },
          { id: "documents", label: "Documents" },
        ]}
      />
      <TabPanel idBase="policy" id={tab}>
        {tab === "cover" && <Typography textStyle="body-md-regular">Accidents, theft, fire and floods. Zero depreciation is included.</Typography>}
        {tab === "claims" && <Typography textStyle="body-md-regular">1 claim in review: windshield repair, ₹6,400.</Typography>}
        {tab === "documents" && <Typography textStyle="body-md-regular">Your policy document and 2 payment receipts.</Typography>}
      </TabPanel>
    </div>
  );
}

export function PolicyLists() {
  const [tab, setTab] = useState("active");

  return (
    <div className="flex flex-col gap-16">
      <Tabs
        label="Your policies"
        idBase="policies"
        value={tab}
        onChange={setTab}
        items={[
          { id: "active", label: "Active" },
          { id: "expired", label: "Expired" },
        ]}
      />
      <TabPanel idBase="policies" id={tab}>
        {tab === "active" && (
          <DataTable
            head={["Policy", "Renews on", "Premium"]}
            rows={[
              ["Car insurance", "14 March 2027", "₹8,499"],
              ["Health insurance", "2 January 2027", "₹14,200"],
            ]}
          />
        )}
        {tab === "expired" && (
          <DataTable
            head={["Policy", "Ended on", "Premium"]}
            rows={[["Travel insurance", "9 May 2026", "₹650"]]}
          />
        )}
      </TabPanel>
    </div>
  );
}
