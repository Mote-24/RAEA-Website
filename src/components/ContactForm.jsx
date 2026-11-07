"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/Icon";
import { CONTACT_TOPICS, contactSchema, fieldErrors } from "@/lib/contact-schema";

const inputClass =
  "mt-2 w-full border border-ink-300 bg-paper px-3 py-2.5 text-ink-900 placeholder:text-ink-500 transition-colors duration-200 ease-draft hover:border-ink-400 focus:border-signal aria-[invalid=true]:border-oxide";

function Label({ htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="notation text-ink-500">
      {children}
      <span className="ml-1 text-oxide">*</span>
    </label>
  );
}

function FieldError({ id, msg }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-oxide">
      {msg}
    </p>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const [fields, setFields] = useState({});

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Same schema as the server, so most mistakes are caught without a round trip.
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setFields(errs);
      setStatus("error");
      setError("Some fields need fixing.");
      const first = Object.keys(errs)[0];
      form.elements.namedItem(first)?.focus();
      return;
    }

    setStatus("sending");
    setError("");
    setFields({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) {
        setFields(body.fields || {});
        setError(body.error || `Something went wrong (error ${res.status}). Please try again.`);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  const statusLine = (
    <p aria-live="polite" role="status" className="sr-only">
      {status === "sending" ? "Sending your message." : status === "sent" ? "Message sent." : ""}
    </p>
  );

  if (status === "sent") {
    return (
      <div className="border border-ink-300 bg-paper p-6">
        {statusLine}
        <p className="notation text-ink-500">Received</p>
        <p className="mt-2 max-w-measure text-ink-800">
          Thanks, we&rsquo;ll reply within a few days. Check your inbox (and spam folder) for a reply from
          RAEA leadership.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-draft mt-4 text-ink-900"
        >
          Send another message
        </button>
      </div>
    );
  }

  const props = (name) => ({
    id: `contact-${name}`,
    name,
    required: true,
    "aria-invalid": fields[name] ? true : undefined,
    "aria-describedby": fields[name] ? `contact-${name}-error` : undefined,
    className: inputClass,
  });

  return (
    <form
      id="contact"
      onSubmit={onSubmit}
      noValidate
      className="border border-ink-300 bg-paper p-5 sm:p-6"
    >
      {statusLine}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <input {...props("name")} type="text" autoComplete="name" maxLength={100} />
          <FieldError id="contact-name-error" msg={fields.name} />
        </div>
        <div>
          <Label htmlFor="contact-email">Email</Label>
          <input {...props("email")} type="email" autoComplete="email" maxLength={254} />
          <FieldError id="contact-email-error" msg={fields.email} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="contact-topic">Topic</Label>
          <select {...props("topic")} defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {CONTACT_TOPICS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <FieldError id="contact-topic-error" msg={fields.topic} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="contact-message">Message</Label>
          <textarea {...props("message")} rows={6} maxLength={3000} />
          <FieldError id="contact-message-error" msg={fields.message} />
        </div>

        {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor="contact-company">Company</label>
          <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-2.5 border border-ink-900 bg-ink-900 px-4 py-2.5 text-paper transition-colors duration-200 ease-draft hover:border-signal-deep hover:bg-signal-deep disabled:cursor-not-allowed disabled:border-ink-300 disabled:bg-ink-300 disabled:text-ink-600"
        >
          <span className="notation">{status === "sending" ? "Sending…" : "Send message"}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-draft group-hover:translate-x-1" />
        </button>
        <p className="notation text-ink-500">Required fields marked *</p>
      </div>

      <div aria-live="polite">
        {status === "error" && error && (
          <p role="alert" className="mt-4 border border-oxide/40 bg-paper-100 p-3 text-sm text-oxide">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
