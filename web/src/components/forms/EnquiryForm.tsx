"use client";

import { useEffect, useId, useRef, useState } from "react";
import { getAttribution } from "@/lib/analytics/attribution";
import { CONTACT_COUNTRIES, CONTACT_ROLES, CONTACT_SOURCES } from "@/content/contact-options";
import { Roll } from "@/components/ui/Roll";
import { track } from "@/lib/analytics/track";
import type { FormField } from "@/types/content";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The enquiry form shared by the homepage and the contact page. `formId` is what shows up in analytics
 * (form_view / form_start / form_submit / lead_created), so each placement can be measured on its own.
 * `buttonClass` picks the submit button colour.
 */
export function EnquiryForm({
  formId,
  submitLabel,
  footnote,
  buttonClass = "btn--navy",
  messageLabel = "What are you working on?",
  compact = false,
  full = false,
  short = false,
  fieldConfig,
  recipientEmail,
}: {
  formId: string;
  submitLabel: string;
  footnote?: string | null;
  buttonClass?: string;
  /** Label of the big message box. */
  messageLabel?: string;
  /** Content-width button and a left-aligned footnote, for forms that sit beside text. */
  compact?: boolean;
  /** The contact page's longer form: labels above the fields, role / country / source dropdowns. */
  full?: boolean;
  /** Just name, email and the message (for the careers page). */
  short?: boolean;
  /** CMS-managed field definitions. When provided, overrides labels, placeholders, options and visibility for the full form. */
  fieldConfig?: FormField[] | null;
  /** Route this form's submissions to a specific recipient. Must match an address configured in env vars on the server. */
  recipientEmail?: string;
}) {
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Look up a field's CMS config; falls back to defaults so hardcoded and CMS-driven forms share one code path.
  const FALLBACK_OPTIONS: Record<string, string[]> = { role: CONTACT_ROLES, country: CONTACT_COUNTRIES, source: CONTACT_SOURCES };
  const fieldDef = (key: string) => fieldConfig?.find((f) => f.key === key);
  const fieldLabel = (key: string, def: string) => fieldDef(key)?.label ?? def;
  const fieldPlaceholder = (key: string, def: string) => fieldDef(key)?.placeholder ?? def;
  const fieldHidden = (key: string) => fieldDef(key)?.hidden === true;
  const fieldOptions = (key: string) => {
    const opts = fieldDef(key)?.options;
    return opts?.length ? opts.map((o) => o.label) : (FALLBACK_OPTIONS[key] ?? []);
  };

  useEffect(() => {
    const el = form.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          track("form_view", { form_id: formId });
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [formId]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) next.email = "Please enter a valid email address.";
    if (full) {
      if (!data.organisation?.trim()) next.organisation = "Please enter your organisation.";
      if (!data.role) next.role = "Please select your role.";
      if (!data.country) next.country = "Please select your country.";
    }
    if (!data.message?.trim()) next.message = "Tell us a little about what you're working on.";
    setErrors(next);
    if (Object.keys(next).length) {
      track("form_submit", { form_id: formId, success: false, error: "validation" });
      // focus the first invalid field (the aria-invalid flags are not rendered yet, so look it up by name)
      (e.currentTarget.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, attribution: getAttribution(), page: location.pathname, ...(recipientEmail ? { recipientEmail } : {}) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const { eventId } = (await res.json()) as { eventId: string };
      track("form_submit", { form_id: formId, success: true });
      track("lead_created", { form_id: formId, event_id: eventId });
      setStatus("sent");
      form.current?.reset();
    } catch (err) {
      track("form_submit", { form_id: formId, success: false, error: (err as Error).message });
      setStatus("error");
    }
  };

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="field">
      <label htmlFor={`${uid}-${name}`} className="field__label">
        {label}
      </label>
      <input
        id={`${uid}-${name}`}
        name={name}
        placeholder=" "
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${uid}-${name}-err` : undefined}
        {...props}
      />
      {errors[name] && (
        <p className="field__error" id={`${uid}-${name}-err`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  if (status === "sent") {
    return (
      <p className="contact__sent" role="status">
        Thank you. Your message has been sent and we&apos;ll respond within 24 hours.
      </p>
    );
  }

  const labelled = (name: string, label: string, required: boolean, control: React.ReactNode) => (
    <div className="field field--static">
      <label htmlFor={`${uid}-${name}`} className="field__label">
        {label}
        {required && " *"}
      </label>
      {control}
      {errors[name] && (
        <p className="field__error" id={`${uid}-${name}-err`}>
          {errors[name]}
        </p>
      )}
    </div>
  );
  const input = (name: string, placeholder: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input
      id={`${uid}-${name}`}
      name={name}
      placeholder={placeholder}
      aria-invalid={errors[name] ? true : undefined}
      aria-describedby={errors[name] ? `${uid}-${name}-err` : undefined}
      {...props}
    />
  );
  const select = (name: string, placeholder: string, options: string[]) => (
    <select
      id={`${uid}-${name}`}
      name={name}
      defaultValue=""
      aria-invalid={errors[name] ? true : undefined}
      aria-describedby={errors[name] ? `${uid}-${name}-err` : undefined}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );

  return (
    <form
      ref={form}
      className={`form${compact ? " form--compact" : ""}${full ? " form--full" : ""}`}
      data-stagger={full ? "" : undefined}
      noValidate
      onSubmit={onSubmit}
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          track("form_start", { form_id: formId });
        }
      }}
    >
      {full ? (
        <>
          <div className="form__row">
            {labelled("name", fieldLabel("name", "Name"), true, input("name", fieldPlaceholder("name", "Enter your full name"), { autoComplete: "name", required: true }))}
            {labelled("email", fieldLabel("email", "Email"), true, input("email", fieldPlaceholder("email", "name@organisation.com"), { type: "email", autoComplete: "email", required: true }))}
          </div>
          <div className="form__row">
            {labelled("organisation", fieldLabel("organisation", "Organisation"), true, input("organisation", fieldPlaceholder("organisation", "Enter organisation name"), { autoComplete: "organization", required: true }))}
            {labelled("role", fieldLabel("role", "Role"), true, select("role", fieldPlaceholder("role", "Select your role"), fieldOptions("role")))}
          </div>
          <div className="form__row">
            {labelled("country", fieldLabel("country", "Country"), true, select("country", fieldPlaceholder("country", "Select country"), fieldOptions("country")))}
            {!fieldHidden("source") && labelled("source", fieldLabel("source", "How did you hear about us?"), false, select("source", fieldPlaceholder("source", "Optional"), fieldOptions("source")))}
          </div>
        </>
      ) : short ? (
        <div className="form__row">
          {field("name", "Name", { autoComplete: "name", required: true })}
          {field("email", "Email Address", { type: "email", autoComplete: "email", required: true })}
        </div>
      ) : (
        <>
          <div className="form__row">
            {field("name", "Name", { autoComplete: "name", required: true })}
            {field("phone", "Phone Number", { type: "tel", autoComplete: "tel" })}
          </div>
          <div className="form__row">
            {field("email", "Email Address", { type: "email", autoComplete: "email", required: true })}
            {field("organisation", "Organisation", { autoComplete: "organization" })}
          </div>
          {field("role", "What's Your Role?")}
        </>
      )}
      <div className={full ? "field field--static" : "field"}>
        <label htmlFor={`${uid}-message`} className="field__label">
          {fieldLabel("message", messageLabel)}
          {full && " *"}
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={full ? 6 : 5}
          placeholder={full ? fieldPlaceholder("message", "Describe the challenge, timeline, and any systems involved.") : " "}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
        />
        {errors.message && (
          <p className="field__error" id={`${uid}-message-err`}>
            {errors.message}
          </p>
        )}
      </div>
      {/* Honeypot: hidden from people, irresistible to bots */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" className={`btn ${buttonClass} form__submit`} disabled={status === "sending"}>
        <Roll>{status === "sending" ? "Sending…" : `${submitLabel} →`}</Roll>
      </button>
      {status === "error" && (
        <p className="field__error" role="alert">
          Something went wrong sending your message. Please try again in a moment.
        </p>
      )}
      {footnote && <p className="form__foot">{footnote}</p>}
    </form>
  );
}
