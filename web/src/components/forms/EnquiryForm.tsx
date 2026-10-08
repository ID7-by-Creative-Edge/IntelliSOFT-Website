"use client";

import { useEffect, useId, useRef, useState } from "react";
import { getAttribution } from "@/lib/analytics/attribution";
import { Roll } from "@/components/ui/Roll";
import { track } from "@/lib/analytics/track";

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
}: {
  formId: string;
  submitLabel: string;
  footnote?: string | null;
  buttonClass?: string;
  /** Label of the big message box. */
  messageLabel?: string;
  /** Content-width button and a left-aligned footnote, for forms that sit beside text. */
  compact?: boolean;
}) {
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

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
        body: JSON.stringify({ ...data, attribution: getAttribution(), page: location.pathname }),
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

  return (
    <form
      ref={form}
      className={`form${compact ? " form--compact" : ""}`}
      noValidate
      onSubmit={onSubmit}
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          track("form_start", { form_id: formId });
        }
      }}
    >
      <div className="form__row">
        {field("name", "Name", { autoComplete: "name", required: true })}
        {field("phone", "Phone Number", { type: "tel", autoComplete: "tel" })}
      </div>
      <div className="form__row">
        {field("email", "Email Address", { type: "email", autoComplete: "email", required: true })}
        {field("organisation", "Organisation", { autoComplete: "organization" })}
      </div>
      {field("role", "What's Your Role?")}
      <div className="field">
        <label htmlFor={`${uid}-message`} className="field__label">
          {messageLabel}
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          placeholder=" "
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
