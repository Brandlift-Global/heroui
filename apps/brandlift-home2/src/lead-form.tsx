import type {FormEvent} from "react";

import {ArrowRight, ChevronDown} from "@gravity-ui/icons";
import {
  Alert,
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  Select,
  Spinner,
  TextArea,
  TextField,
} from "@heroui/react";
import {useEffect, useRef, useState} from "react";

import {MAIL_FALLBACK} from "./mail";

const ENDPOINT = "/wp-json/bl/v1/lead";

const budgets = ["Under $1k", "$1k to $3k", "$3k to $6k", "$6k+", "Let us discuss"];

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Lead capture for the contact and audit pages. Posts JSON to the site's own REST
 * endpoint (bl/v1/lead), which emails the team and stores the lead in WordPress.
 */
export const LeadForm = ({kind}: {kind: "contact" | "audit"}) => {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const started = useRef(0);

  useEffect(() => {
    started.current = Date.now();
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

    setStatus("sending");
    setError("");
    try {
      const res = await fetch(ENDPOINT, {
        body: JSON.stringify({...data, elapsed: Date.now() - started.current, kind}),
        headers: {"Content-Type": "application/json"},
        method: "POST",
      });
      const body = (await res.json().catch(() => ({}))) as {ok?: boolean; message?: string};

      if (!res.ok || !body.ok) throw new Error(body.message || "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <Alert className="rounded-2xl p-5" status="success">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title className="text-base font-bold">
            {kind === "audit" ? "Audit request received!" : "Message received!"}
          </Alert.Title>
          <Alert.Description>
            Thanks for reaching out. A strategist will reply within one business day with next
            steps.
          </Alert.Description>
        </Alert.Content>
      </Alert>
    );
  }

  return (
    <Form className="flex flex-col gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField fullWidth isRequired autoComplete="name" name="name">
          <Label>Name</Label>
          <Input placeholder="Jane Maxwell" />
          <FieldError />
        </TextField>
        <TextField fullWidth isRequired autoComplete="email" name="email" type="email">
          <Label>Email</Label>
          <Input placeholder="Your work email" />
          <FieldError />
        </TextField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {kind === "audit" ? (
          <TextField fullWidth isRequired autoComplete="url" name="website">
            <Label>Website</Label>
            <Input placeholder="yourbusiness.com" />
            <FieldError />
          </TextField>
        ) : (
          <TextField fullWidth autoComplete="organization" name="company">
            <Label>Company</Label>
            <Input placeholder="Company name (optional)" />
          </TextField>
        )}
        <Select fullWidth name="budget" placeholder="Select a range">
          <Label>Monthly budget</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator>
              <ChevronDown />
            </Select.Indicator>
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {budgets.map((b) => (
                <ListBox.Item key={b} id={b} textValue={b}>
                  {b}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
      <TextField fullWidth isRequired={kind === "contact"} name="message">
        <Label>{kind === "audit" ? "What would you like us to look at?" : "Message"}</Label>
        <TextArea
          placeholder={
            kind === "audit"
              ? "Goals, current challenges, channels you use…"
              : "Tell us a bit about your business and goals"
          }
          rows={5}
        />
        <FieldError />
      </TextField>

      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`bl-hp-${kind}`}>Leave this empty</label>
        <input autoComplete="off" id={`bl-hp-${kind}`} name="company_url" tabIndex={-1} />
      </div>

      {status === "error" ? (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>We couldn&apos;t send that</Alert.Title>
            <Alert.Description>
              {error} You can also{" "}
              <a
                className="font-semibold underline"
                data-bl-mail="Website enquiry"
                href={MAIL_FALLBACK}
              >
                email our team
              </a>
              .
            </Alert.Description>
          </Alert.Content>
        </Alert>
      ) : null}

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Description className="text-sm">
          We reply within one business day. No spam, ever.
        </Description>
        <Button
          className="h-12 rounded-xl px-7"
          isPending={status === "sending"}
          size="lg"
          type="submit"
        >
          {status === "sending" ? (
            <>
              <Spinner color="current" size="sm" /> Sending…
            </>
          ) : (
            <>
              {kind === "audit" ? "Request my free audit" : "Send message"}
              <ArrowRight height={16} width={16} />
            </>
          )}
        </Button>
      </div>
    </Form>
  );
};
