"use client";
import { useRef, useState, type FormEvent } from "react";
import { sessionSource } from "@/lib/demo-attribution";
export function DemoForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const attempt = useRef({ body: "", key: "" });
  const sending = useRef(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    setError("");
    const data = new FormData(e.currentTarget);
    const values = Object.fromEntries(data.entries());
    const payload = {
      name: values.name,
      email: values.email,
      practice: values.practice,
      role: values.role || "",
      website: values.website || "",
      phone: values.phone || "",
      locations: values.locations,
      ehr: values.ehr || "",
      priority: values.priority,
      message: values.message || "",
      consent: values.consent === "on",
      companyWebsite: values.companyWebsite || "",
      attribution: sessionSource(),
    };
    const stable = JSON.stringify(payload);
    if (attempt.current.body !== stable)
      attempt.current = { body: stable, key: crypto.randomUUID() };
    try {
      const response = await fetch("/api/demo-requests", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...payload,
          submissionKey: attempt.current.key,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.id)
        throw new Error(
          result.error || "We couldn't save your request. Please try again."
        );
      setReference(result.id);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "We couldn't save your request. Please try again."
      );
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  if (reference)
    return (
      <div className="border-t border-primary py-8" role="status">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary text-xl text-primary-foreground">
          ✓
        </span>
        <h2 className="mt-6 text-3xl font-medium tracking-tight">
          Your demo request is in.
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          We’ve saved it for the Avalon team. We’ll reach out to arrange a
          walkthrough around your practice’s needs.
        </p>
        <p className="mt-5 break-all font-mono text-xs text-muted-foreground">
          Reference: {reference}
        </p>
        <a className="text-link mt-8 inline-block" href="/platform">
          Explore the platform while you wait →
        </a>
      </div>
    );
  return (
    <form onSubmit={submit} className="grid gap-5" aria-label="Request a demo">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">
          Full name
          <input
            name="name"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
          />
        </label>
        <label className="field-label">
          Work email
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
          />
        </label>
      </div>
      <label className="field-label">
        Practice or company
        <input
          name="practice"
          required
          minLength={2}
          maxLength={160}
          autoComplete="organization"
        />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">
          Your role <span className="sr-only">optional</span>
          <input
            name="role"
            maxLength={100}
            autoComplete="organization-title"
            placeholder="Optional"
          />
        </label>
        <label className="field-label">
          Phone <span className="sr-only">optional</span>
          <input
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            placeholder="Optional"
          />
        </label>
      </div>
      <label className="field-label">
        Practice website <span className="sr-only">optional</span>
        <input
          name="website"
          type="url"
          maxLength={500}
          autoComplete="url"
          placeholder="https://"
        />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">
          Number of locations
          <select name="locations" defaultValue="1">
            <option>1</option>
            <option>2–5</option>
            <option>6–15</option>
            <option>16+</option>
          </select>
        </label>
        <label className="field-label">
          Current EHR <span className="sr-only">optional</span>
          <input
            name="ehr"
            maxLength={100}
            placeholder="For example, DrChrono"
          />
        </label>
      </div>
      <label className="field-label">
        What would you like to improve?
        <select name="priority" defaultValue="all">
          <option value="all">The full patient journey</option>
          <option value="booking">Booking and calendar experience</option>
          <option value="operations">Staff workflows and operations</option>
          <option value="growth">Website and practice growth</option>
        </select>
      </label>
      <label className="field-label">
        Anything else we should know? <span className="sr-only">optional</span>
        <textarea
          name="message"
          maxLength={2000}
          placeholder="Tell us about your business workflow or rollout needs."
          aria-describedby="business-only"
        />
      </label>
      <p id="business-only" className="text-sm text-muted-foreground">
        Business inquiries only. Please leave out patient information, medical
        details, passwords and API keys.
      </p>
      <div
        aria-hidden="true"
        className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
      >
        <label>
          Company website confirmation
          <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 size-4 shrink-0 accent-primary"
        />
        <span>
          I agree to be contacted about this request and have read the{" "}
          <a
            className="text-link"
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy policy
          </a>
          .
        </span>
      </label>
      {error ? (
        <p
          role="alert"
          className="rounded-md border border-danger/30 bg-danger/10 p-4 text-sm text-danger"
        >
          {error}
        </p>
      ) : null}
      <button
        className="button-primary justify-self-start"
        disabled={busy}
        type="submit"
      >
        {busy ? "Saving your request…" : "Request my demo →"}
      </button>
      <p className="text-xs text-muted-foreground">
        No payment details. No automatic subscription.
      </p>
    </form>
  );
}
