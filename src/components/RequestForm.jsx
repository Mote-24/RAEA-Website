"use client";

import { useState } from "react";
import { ArrowRight } from "@/components/Icon";
import { CONTACT_EMAIL } from "@/data/nav";

/* Formspree endpoint. Set NEXT_PUBLIC_FORMSPREE_ENDPOINT in Vercel to the
   free-tier form pointed at ihsraea@gmail.com. Until it is set, the form
   falls back to an email draft so no message is ever silently lost. */
const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";

function Field({ field, idPrefix }) {
  const id = `${idPrefix}-${field.name}`;
  const shared =
    "mt-2 w-full border border-ink-300 bg-paper px-3 py-2.5 text-ink-900 placeholder:text-ink-500 transition-colors duration-200 ease-draft hover:border-ink-400 focus:border-signal";
  return (
    <div className={field.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="notation text-ink-500">
        {field.label}
        {field.required && <span className="ml-1 text-oxide">*</span>}
      </label>
      {field.type === "textarea" ? (
        <textarea
          id={id}
          name={field.name}
          rows={field.rows || 4}
          required={field.required}
          placeholder={field.placeholder}
          className={shared}
        />
      ) : field.type === "select" ? (
        <select id={id} name={field.name} required={field.required} className={shared} defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          {field.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type || "text"}
          required={field.required}
          placeholder={field.placeholder}
          className={shared}
        />
      )}
    </div>
  );
}

export default function RequestForm({ id, subject, fields, submitLabel = "Send", success }) {
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("_subject", subject);

    if (!ENDPOINT) {
      const lines = [...data.entries()]
        .filter(([k]) => !k.startsWith("_"))
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(lines)}`;
      setState("mail");
      return;
    }

    setState("sending");
    setError("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      form.reset();
      setState("sent");
    } catch (err) {
      setState("error");
      setError(err.message || "The request could not be sent.");
    }
  }

  if (state === "sent") {
    return (
      <div className="border border-ink-300 bg-paper p-6">
        <p className="notation text-ink-500">Received</p>
        <p className="mt-2 max-w-measure text-ink-800">{success}</p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} className="border border-ink-300 bg-paper p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <Field key={f.name} field={f} idPrefix={id} />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="group inline-flex items-center gap-2.5 border border-ink-900 bg-ink-900 px-4 py-2.5 text-paper transition-colors duration-200 ease-draft hover:border-signal-deep hover:bg-signal-deep disabled:cursor-not-allowed disabled:border-ink-300 disabled:bg-ink-300 disabled:text-ink-600"
        >
          <span className="notation">{state === "sending" ? "Sending…" : submitLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-draft group-hover:translate-x-1" />
        </button>
        <p className="notation text-ink-500">Required fields marked *</p>
      </div>

      <div aria-live="polite">
      {state === "error" && (
        <p role="alert" className="mt-4 border border-oxide/40 bg-paper-100 p-3 text-sm text-oxide">
          {error} Send the same details to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>{" "}
          and RAEA will pick it up there.
        </p>
      )}
      {state === "mail" && (
        <p className="mt-4 border border-ink-200 bg-paper-100 p-3 text-sm text-ink-700">
          If an email draft didn&rsquo;t open, send the same details to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          . Your answers are still in the form above.
        </p>
      )}
      </div>
    </form>
  );
}
