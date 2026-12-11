import { useState } from "react";
import { Alert } from "@acko/alert";
import type { AlertLayout, AlertVariant } from "@acko/alert";
import { Button } from "@acko/button";
import { toast } from "../../../ui/feedback";

/* Small pieces with their own state, used by the display registry.
   They live here so the registry files export data only.
   The example code on each page is cut from this file as text (see demoCode in ./snippet.ts),
   so keep every example a plain "export function Name() { … }" that reads well on its own. */

/** The alert in the playground. Dismissing it swaps in a button that brings it back. */
export function AlertPlay({ variant, layout, title, body, dismissible }: { variant: AlertVariant; layout: AlertLayout; title: string; body: string; dismissible: boolean }) {
  const [shown, setShown] = useState(true);

  if (!shown) {
    return (
      <Button variant="ghost" size="sm" onClick={() => setShown(true)}>
        Show the alert again
      </Button>
    );
  }

  return (
    <Alert variant={variant} layout={layout} title={title || undefined} dismissible={dismissible} onDismiss={() => setShown(false)}>
      {body}
    </Alert>
  );
}

/** Example: an alert that can be dismissed. The alert does not hide itself. */
export function RenewalReminder() {
  const [shown, setShown] = useState(true);

  if (!shown) {
    return (
      <Button variant="ghost" size="sm" onClick={() => setShown(true)}>
        Show the reminder again
      </Button>
    );
  }

  return (
    <Alert variant="warning" title="Your car policy expires in 3 days" dismissible onDismiss={() => setShown(false)}>
      Renew before 14 March to keep your 20% no-claim bonus.
    </Alert>
  );
}

/** Example: a toast when it worked, an alert when it didn't. */
export function ReminderSettings() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex w-360 max-w-full flex-col gap-16">
      {failed && (
        <Alert variant="error" title="We couldn't set the reminder">
          Check your connection and try again.
        </Alert>
      )}
      <div className="flex flex-wrap gap-12">
        <Button
          onClick={() => {
            setFailed(false);
            toast("Renewal reminder set");
          }}
        >
          Set a reminder
        </Button>
        <Button variant="secondary" onClick={() => setFailed(true)}>
          Show a failure
        </Button>
      </div>
    </div>
  );
}
