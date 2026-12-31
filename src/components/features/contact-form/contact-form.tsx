"use client";
import { useState, useTransition } from "react";
import { sendInquiry } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ContactState } from "@/lib/contact-schema";
import { logError } from "@/lib/logger";

const fields = [
  { name: "name", label: "Your name", type: "text" },
  { name: "email", label: "Your email", type: "email" },
  { name: "phone", label: "Phone number", type: "tel" },
  { name: "message", label: "How can we help you?", type: "textarea" },
] as const;

export function ContactForm() {
  const [state, setState] = useState<ContactState | null>(null);
  const [pending, startTransition] = useTransition();

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    startTransition(async () => {
      try {
        const result = await sendInquiry(new FormData(form));
        setState(result);
        if (result.ok) form.reset();
      } catch (error) {
        logError("Contact form", error);
        setState({ ok: false, message: "Network problem. Please try again." });
      }
    });
  }

  return (
    <form onSubmit={send} className="grid gap-3">
      {fields.map(({ name, label, type }) => {
        const error = state?.errors?.[name]?.[0];
        const props = { name, placeholder: label, "aria-label": label, required: true, "aria-invalid": Boolean(error), "aria-describedby": error ? `${name}-error` : undefined };
        return (
          <div key={name}>
            {type === "textarea" ? <Textarea rows={4} {...props} /> : <Input type={type} {...props} />}
            {error && <p id={`${name}-error`} className="mt-1 text-sm text-red-400">{error}</p>}
          </div>
        );
      })}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" disabled={pending} className="disabled:opacity-60">{pending ? "Sending…" : "Send inquiry"}</Button>
      <p role="status" className={state?.ok ? "text-primary" : "text-red-400"}>{state?.message}</p>
    </form>
  );
}
