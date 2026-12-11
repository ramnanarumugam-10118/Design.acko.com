import { useState } from "react";
import { Button } from "@acko/button";
import { Form, FormItem, FormLabel, FormMessage } from "@acko/form";
import { TextInput } from "@acko/text-input";
import { Textarea } from "@acko/textarea";
import { ToggleGroup, ToggleGroupItem } from "@acko/toggle";
import { Typography } from "@acko/typography";
import { FieldColumn } from "./shared";

/* Live pieces for the Form page. This file exports components only. */

export function FormPreview() {
  return (
    <div className="w-240">
      <Form onSubmit={(event) => event.preventDefault()}>
        <TextInput label="Mobile number" inputType="phone" defaultValue="9876543210" readOnly />
        <Button type="submit" size="sm">
          Get my quote
        </Button>
      </Form>
    </div>
  );
}

export function FormPlay({ noValidate, required, help, button }: { noValidate: boolean; required: boolean; help: string; button: string }) {
  return (
    <FieldColumn>
      <Form noValidate={noValidate} onSubmit={(event) => event.preventDefault()}>
        <TextInput label="Email" inputType="email" required={required} helperText={help || undefined} />
        <Button type="submit">{button}</Button>
      </Form>
    </FieldColumn>
  );
}

export function NomineeForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [tried, setTried] = useState(false);
  const [saved, setSaved] = useState(false);
  const nameError = tried && name.trim() === "" ? "Enter the nominee's full name." : undefined;
  const mobileError = tried && mobile.length !== 10 ? "Enter a 10-digit mobile number." : undefined;
  return (
    <FieldColumn>
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          setTried(true);
          setSaved(name.trim() !== "" && mobile.length === 10);
        }}
      >
        <TextInput label="Nominee's full name" inputType="name" required onChange={(event) => setName(event.target.value)} errorText={nameError} />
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
      </Form>
    </FieldColumn>
  );
}

export function ClaimForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <FieldColumn>
      <Form
        onSubmit={async (event) => {
          event.preventDefault();
          setSending(true);
          await new Promise((done) => setTimeout(done, 1500));
          setSending(false);
          setSent(true);
        }}
      >
        <Textarea label="What happened?" placeholder="For example: a bike scraped the rear bumper while the car was parked." />
        <Button type="submit" loading={sending}>
          Send claim details
        </Button>
        {(sending || sent) && (
          <Typography textStyle="body-md-regular" color={sending ? "secondary" : "success"} role="status">
            {sending ? "Sending your claim details..." : "Sent. We'll message you with the next step."}
          </Typography>
        )}
      </Form>
    </FieldColumn>
  );
}

export function OwnerQuestion() {
  const [owner, setOwner] = useState("");
  return (
    <FieldColumn>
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
      </Form>
    </FieldColumn>
  );
}
