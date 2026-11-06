"use client";

import { useId, useState } from "react";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Roll } from "@/components/ui/Roll";
import { getAttribution } from "@/lib/analytics/attribution";
import { track } from "@/lib/analytics/track";

type Status = "idle" | "sending" | "sent" | "error";

/** The pale coral band with a one-line pitch and an email box. `formId` is what shows up in analytics. */
export function Newsletter({ eyebrow, heading, formId }: { eyebrow?: string | null; heading: string; formId: string }) {
  const inputId = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) {
      setError("Please enter a valid email address.");
      track("form_submit", { form_id: formId, success: false, error: "validation" });
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind: "newsletter", attribution: getAttribution(), page: location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("form_submit", { form_id: formId, success: true });
      setStatus("sent");
      form.reset();
    } catch (err) {
      track("form_submit", { form_id: formId, success: false, error: (err as Error).message });
      setStatus("error");
    }
  };

  return (
    <section className="insnews" aria-labelledby={`${inputId}-h`}>
      <div className="insnews__inner">
        <div>
          {eyebrow && <p className="insnews__eyebrow">{eyebrow}</p>}
          <h2 id={`${inputId}-h`} className="insnews__title">
            {heading}
          </h2>
        </div>
        {status === "sent" ? (
          <p className="insnews__done" role="status">
            Thank you. We will add you to the list.
          </p>
        ) : (
          <form className="insnews__form" onSubmit={onSubmit} noValidate>
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <input
              id={inputId}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@ministry.go.ke"
              aria-invalid={!!error}
              aria-describedby={error || status === "error" ? `${inputId}-msg` : undefined}
            />
            <input name="website" tabIndex={-1} autoComplete="off" className="insnews__trap" aria-hidden="true" />
            <button type="submit" className="btn btn--brand" disabled={status === "sending"}>
              <Roll>{status === "sending" ? "Sending…" : "Subscribe"}</Roll> <ArrowRight />
            </button>
            {(error || status === "error") && (
              <p id={`${inputId}-msg`} className="insnews__msg" role="alert">
                {error || "Something went wrong. Please try again."}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
