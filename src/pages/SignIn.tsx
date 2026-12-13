import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@acko/button";
import { Card } from "@acko/card";
import { RadioGroup } from "@acko/radio";
import { TextInput } from "@acko/text-input";
import { Typography } from "@acko/typography";
import { TEAMS, VIEWS } from "../lib/site";
import { SAMPLE_EMAIL, nameFromEmail, setState, useStore, type ViewId } from "../lib/store";
import { Brand } from "../shell/Shell";
import { CardBody, Small, StandIn } from "../ui/basics";

function signIn(email: string) {
  setState({ user: { email, name: nameFromEmail(email) }, done: false, welcomed: false, view: "pm", team: "" });
  window.location.hash = "home";
}

/** Move keyboard focus to the screen's title when it appears. */
function useTitleFocus(key: string) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, [key]);
  return ref;
}

export function SignIn() {
  const { flow } = useStore();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = "Sign in · acko.design";
  }, []);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter your work email, like name@acko.com.");
      input.current?.focus();
      return;
    }
    signIn(value);
  }

  return (
    <main className="ad-auth">
      <div className="ad-auth-box flex flex-col gap-16">
        <Card variant="primary">
          <CardBody roomy>
            <Brand link={false} />
            <div className="flex flex-col gap-4">
              <Typography as="h1" textStyle="heading-2xl">
                Sign in
              </Typography>
              <Typography as="p" textStyle="body-lg-regular" color="secondary">
                For everyone at ACKO who makes copy, images or screens.
              </Typography>
            </div>
            <form onSubmit={onSubmit} noValidate className="flex w-full flex-col gap-16">
              <TextInput
                ref={input}
                inputType="email"
                label="Work email"
                placeholder="name@acko.com"
                autoComplete="off"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                error={!!error}
                errorText={error || undefined}
              />
              <Button type="submit" size="md" fullWidth>
                Continue
              </Button>
            </form>
            <Typography as="p" textStyle="label-sm-medium" className="ad-or w-full">
              or
            </Typography>
            <Button variant="secondary" size="md" fullWidth onClick={() => signIn(SAMPLE_EMAIL)}>
              Use sample account
            </Button>
            <Small>Prototype: no password, nothing is sent. Any email address works.</Small>
            <div className="flex flex-wrap items-start gap-8">
              <Typography as="p" textStyle="body-md-regular" color="secondary" className="pt-6">
                Can't sign in?
              </Typography>
              <StandIn label="Ask design help" does="Opens the design help channel in Slack." size="xs" />
            </div>
          </CardBody>
        </Card>
        <Card variant="secondary">
          <CardBody roomy>
            <RadioGroup
              label="Prototype: which onboarding do you want to try?"
              size="sm"
              options={[
                { value: "1", label: "1 · No questions", description: "Lands on Home. Your profile changes the view." },
                { value: "2", label: "2 · Two questions", description: "Your answers set the Home view, then it lands on Home." },
              ]}
              value={flow}
              onChange={(value) => setState({ flow: value === "2" ? "2" : "1" })}
            />
          </CardBody>
        </Card>
      </div>
    </main>
  );
}

/** The two questions (onboarding 2). Answers set what Home shows first. */
export function Onboarding() {
  const { user } = useStore();
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState("");
  const [team, setTeam] = useState("");
  const [error, setError] = useState(false);
  const title = useTitleFocus(String(step));

  useEffect(() => {
    document.title = `Question ${step} of 2 · acko.design`;
  }, [step]);

  function finish(patch: { view?: ViewId; team?: string } = {}) {
    setState({ ...patch, done: true });
    window.location.hash = "home";
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step === 1) {
      if (!role) return setError(true);
      setState({ view: role as ViewId });
      setError(false);
      setStep(2);
    } else {
      if (!team) return setError(true);
      finish({ team });
    }
  }

  return (
    <main className="ad-auth">
      <div className="ad-auth-box" data-wide="true">
        <Card variant="primary">
          <CardBody roomy>
            <div className="flex w-full items-center justify-between gap-16">
              <Brand link={false} />
              <Typography as="p" textStyle="label-md-medium" color="secondary">
                Question {step} of 2
              </Typography>
            </div>
            <div className="flex flex-col gap-4">
              <Typography as="h1" textStyle="heading-2xl" ref={title} tabIndex={-1} className="ad-focus">
                {step === 1 ? `Hi ${user?.name ?? "there"}. What's your role?` : "Which team are you in?"}
              </Typography>
              <Typography as="p" textStyle="body-lg-regular" color="secondary">
                {step === 1 ? "Home shows what people in your role need first. The menu stays the same for everyone." : "So Home can show your team's designer and the right people to ask."}
              </Typography>
            </div>
            <form onSubmit={onSubmit} noValidate className="flex w-full flex-col gap-16">
              {step === 1 ? (
                <RadioGroup
                  label="Your role"
                  variant="card"
                  options={VIEWS.map((v) => ({ value: v.id, label: v.label, description: v.hint }))}
                  value={role}
                  onChange={(value) => {
                    setRole(value);
                    setError(false);
                  }}
                  error={error}
                />
              ) : (
                <RadioGroup
                  label="Your team"
                  variant="card"
                  options={TEAMS.map((t) => ({ value: t.name, label: t.name }))}
                  value={team}
                  onChange={(value) => {
                    setTeam(value);
                    setError(false);
                  }}
                  error={error}
                />
              )}
              {error && (
                <Typography as="p" textStyle="body-md-regular" color="error" role="alert">
                  Choose one to continue.
                </Typography>
              )}
              <div className="flex items-center justify-between gap-12 pt-8">
                <Button variant="link" size="sm" onClick={() => finish()}>
                  Skip for now
                </Button>
                <div className="flex items-center gap-12">
                  {step === 2 && (
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() => {
                        setError(false);
                        setStep(1);
                      }}
                    >
                      Back
                    </Button>
                  )}
                  <Button type="submit" size="md">
                    {step === 1 ? "Continue" : "Go to Home"}
                  </Button>
                </div>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </main>
  );
}
