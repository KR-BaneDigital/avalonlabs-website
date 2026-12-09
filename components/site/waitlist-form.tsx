"use client";

import { ArrowRight, Check } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { sessionSource } from "@/lib/demo-attribution";

export function WaitlistForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [joined, setJoined] = useState(false);
  const attempt = useRef({ body: "", key: "" });
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const fields = new FormData(event.currentTarget);
    sending.current = true;
    setBusy(true);
    setError("");
    try {
      const signup = {
        purpose: "waitlist",
        name: String(fields.get("name") || "").trim(),
        practice: String(fields.get("practice") || "").trim(),
        email: String(fields.get("email") || "").trim(),
        consent: fields.get("consent") === "on",
        companyWebsite: fields.get("companyWebsite") || "",
      };
      const body = JSON.stringify(signup);
      if (attempt.current.body !== body) {
        attempt.current = { body, key: crypto.randomUUID() };
      }
      const response = await fetch("/api/demo-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...signup,
          submissionKey: attempt.current.key,
          attribution: sessionSource(),
        }),
      });
      const result = await response.json();
      if (!response.ok || result.joined !== true) {
        setError(
          result.error || "We couldn’t confirm your signup. Please try again."
        );
        return;
      }
      setJoined(true);
    } catch {
      setError(
        "We couldn’t confirm your signup. Check your connection and try again."
      );
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  if (joined) {
    return (
      <div role="status" className="py-3">
        <Check
          aria-hidden="true"
          className="mb-6 size-10 rounded-full bg-primary p-2 text-primary-foreground"
        />
        <h2 className="text-3xl font-medium tracking-tight">
          You’re on the list.
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Your email is on the Avalon Nexus waitlist. We’ll be in touch when
          access opens.
        </p>
        <a href="/nexus" className="text-link mt-8 inline-block">
          Explore Avalon Nexus
        </a>
      </div>
    );
  }

  return (
    <form
      aria-label="Join the Avalon Nexus waitlist"
      aria-busy={busy}
      onSubmit={submit}
    >
      <fieldset disabled={busy} className="grid min-w-0 gap-3 sm:gap-5">
        <label className="field-label">
          Full name
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
          />
        </label>
        <label className="field-label">
          Work email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label className="field-label">
          Practice or organization
          <input
            name="practice"
            autoComplete="organization"
            required
            minLength={2}
            maxLength={160}
          />
        </label>
        <p className="text-sm text-muted-foreground">
          Please leave out patient information.
        </p>
        <div className="sr-only" aria-hidden="true">
          <label>
            Company website confirmation
            <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input
            name="consent"
            type="checkbox"
            required
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <span>
            I agree to receive emails about Avalon Nexus availability.{" "}
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Privacy policy
            </a>
          </span>
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-800">
            {error}
          </p>
        )}
        <button type="submit" className="button-primary w-full">
          {busy ? "Joining…" : "Join the waitlist"}
          <ArrowRight aria-hidden="true" size={17} />
        </button>
      </fieldset>
    </form>
  );
}
