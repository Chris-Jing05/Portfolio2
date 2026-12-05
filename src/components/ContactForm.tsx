"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Contact form.                                                              */
/*  To make it live: set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree URL) in   */
/*  .env.local or in Vercel → Settings → Environment Variables. Without it,    */
/*  the form runs in clearly-labelled demo mode and opens the visitor's email  */
/*  client instead.                                                            */
/* -------------------------------------------------------------------------- */

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Fields = { name: string; email: string; subject: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

const empty: Fields = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (v: Fields) => {
    const e: Partial<Fields> = {};
    if (!v.name.trim()) e.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Please add a valid email address.";
    if (!v.subject.trim()) e.subject = "Please add a subject.";
    if (v.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
    return e;
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
    `${values.message}\n\n— ${values.name} (${values.email})`,
  )}`;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (!ENDPOINT) {
      // Demo mode — hand off to the visitor's email client.
      window.location.href = mailto;
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  };

  const field = (name: keyof Fields, label: string, type = "text", textarea = false) => {
    const id = `contact-${name}`;
    const err = errors[name];
    const cls = cn(
      "peer w-full border-b bg-transparent py-3 text-lg text-paper outline-none transition-colors placeholder:text-white/30 focus:border-accent",
      err ? "border-red-400" : "border-white/25",
    );
    return (
      <div className={textarea ? "sm:col-span-2" : undefined}>
        <label htmlFor={id} className="eyebrow text-white/50">
          {label}
        </label>
        {textarea ? (
          <textarea
            id={id}
            name={name}
            rows={4}
            value={values[name]}
            onChange={(e) => setValues({ ...values, [name]: e.target.value })}
            aria-invalid={!!err}
            aria-describedby={err ? `${id}-err` : undefined}
            className={cn(cls, "resize-none")}
            placeholder="Tell me about the role or project…"
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            autoComplete={name === "email" ? "email" : name === "name" ? "name" : "off"}
            value={values[name]}
            onChange={(e) => setValues({ ...values, [name]: e.target.value })}
            aria-invalid={!!err}
            aria-describedby={err ? `${id}-err` : undefined}
            className={cls}
          />
        )}
        {err && (
          <p id={`${id}-err`} className="mt-2 text-sm text-red-300">
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 sm:grid-cols-2">
      {!ENDPOINT && (
        <p className="border border-white/20 p-4 text-sm leading-relaxed text-white/70 sm:col-span-2">
          <strong className="font-medium text-accent">Demo form.</strong> No email service is connected yet — submitting
          will open your email app with the message pre-filled. You can also email me directly at{" "}
          <a href={`mailto:${profile.email}`} className="text-paper underline underline-offset-4">
            {profile.email}
          </a>
          .
        </p>
      )}
      {field("name", "Name")}
      {field("email", "Email", "email")}
      <div className="sm:col-span-2">{field("subject", "Subject")}</div>
      {field("message", "Message", "text", true)}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-12 items-center justify-center gap-3 bg-accent px-6 text-sm font-medium text-ink transition-colors hover:bg-paper disabled:opacity-60"
        >
          {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {ENDPOINT ? "Send message" : "Send via email app"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </button>
        <p role="status" aria-live="polite" className="text-sm text-white/70">
          {status === "sent" && (ENDPOINT ? "Thanks — your message has been sent." : "Your email app should now be open.")}
          {status === "error" && (
            <>
              Something went wrong.{" "}
              <a href={mailto} className="text-accent underline underline-offset-4">
                Email me instead
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
