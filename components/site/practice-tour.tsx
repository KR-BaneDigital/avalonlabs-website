"use client";

import {
  CalendarDays,
  CheckCircle2,
  ChartNoAxesColumn,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

const stages = [
  {
    label: "Booking",
    icon: CalendarDays,
    title: "Let patients find the right time.",
    copy: "Show openings across providers and locations on your own website. Highlight same-day visits and carry the original referral source into each request.",
    heading: "Appointment request",
    status: "Awaiting review",
    rows: [
      ["Visit", "New patient"],
      ["Requested time", "Today, 2:30 PM"],
      ["Provider", "Dr. Jordan Lee · Downtown"],
      ["Source", "Google Ads"],
    ],
    href: "/nexus#booking-preview",
    link: "Try the booking widget",
  },
  {
    label: "Intake",
    icon: ShieldCheck,
    title: "Give staff the details to confirm.",
    copy: "Check for an existing patient record, review insurance and resolve uncertain matches before confirming the visit in your practice calendar.",
    heading: "Request review",
    status: "Ready to confirm",
    rows: [
      ["Patient record", "New patient verified"],
      ["Coverage", "Benefits reviewed"],
      ["Visit length", "30 minutes"],
      ["Location", "Downtown"],
    ],
    href: "/integrations",
    link: "Explore EHR connections",
  },
  {
    label: "Follow-up",
    icon: MessageSquareText,
    title: "Keep the conversation going.",
    copy: "Schedule reminders around the appointment, collect feedback after the visit and give staff a clear owner for each follow-up.",
    heading: "Patient communication",
    status: "Visit completed",
    rows: [
      ["Text permission", "Opted in"],
      ["Reminder", "Sent 24 hours before visit"],
      ["Feedback request", "Scheduled for tomorrow"],
      ["Follow-up team", "Downtown front desk"],
    ],
    href: "/nexus",
    link: "Explore patient communication",
  },
  {
    label: "Analytics",
    icon: ChartNoAxesColumn,
    title: "See which campaigns lead to visits.",
    copy: "Follow requests through confirmation and attendance. Compare results by source, provider and location, using the booking date or the date of care.",
    heading: "Patient acquisition",
    status: "Google Ads",
    rows: [
      ["Reporting period", "Last 30 days · Downtown"],
      ["Booking requests", "120"],
      ["Confirmed", "96"],
      ["Attended", "84"],
    ],
    href: "/services",
    link: "Explore managed marketing",
  },
];

export function PracticeTour() {
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];
  return (
    <section
      id="preview"
      className="bg-[#103c40] text-white"
      aria-labelledby="preview-heading"
    >
      <div className="site-wrap section-space">
        <p className="eyebrow text-[#d6bd82]">Platform preview</p>
        <h2 id="preview-heading" className="section-title mt-4">
          Follow a visit through Nexus
        </h2>
        <div
          role="group"
          aria-label="Explore a workflow"
          className="mt-9 grid grid-cols-2 gap-1 rounded-lg border border-white/20 bg-black/10 p-1 sm:grid-cols-4"
        >
          {stages.map(({ label, icon: Icon }, index) => (
            <button
              type="button"
              key={label}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm px-2 text-sm font-medium text-white/85 hover:bg-white/10 focus-visible:outline-white aria-pressed:bg-background aria-pressed:text-primary sm:text-base"
            >
              <Icon size={17} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="mt-10 grid items-center gap-9 md:grid-cols-2 md:gap-16"
        >
          <div>
            <h3 className="max-w-md text-balance text-2xl font-medium tracking-tight md:text-3xl">
              {stage.title}
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-white/80">
              {stage.copy}
            </p>
            <a
              href={stage.href}
              className="mt-6 inline-block text-sm font-medium underline decoration-white/40 underline-offset-4"
            >
              {stage.link} →
            </a>
          </div>
          <div className="rounded-lg bg-background p-5 text-foreground shadow-xl sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-primary">Avalon Nexus</span>
              <span className="text-xs text-muted-foreground">Sample data</span>
            </div>
            <h4 className="mt-7 text-xl font-medium tracking-tight">
              {stage.heading}
            </h4>
            <p className="mt-2 flex items-center gap-2 text-sm text-primary">
              <CheckCircle2 size={15} aria-hidden="true" />
              {stage.status}
            </p>
            <dl className="mt-5 divide-y border-t">
              {stage.rows.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[2fr_3fr] gap-3 py-3 text-sm last:pb-0"
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
