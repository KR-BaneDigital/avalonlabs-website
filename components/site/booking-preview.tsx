"use client";
import { useState } from "react";
const providers = [
  {
    name: "Dr. Jordan Lee",
    initials: "JL",
    location: "Downtown",
    times: ["10:30 AM", "1:00 PM", "3:15 PM"],
  },
  {
    name: "Dr. Taylor Morgan",
    initials: "TM",
    location: "Downtown",
    times: ["11:00 AM", "2:30 PM", "4:00 PM"],
  },
  {
    name: "Dr. Alex Patel",
    initials: "AP",
    location: "Westside",
    times: ["9:45 AM", "12:15 PM", "3:30 PM"],
  },
];
export function BookingPreview() {
  const [location, setLocation] = useState("All locations");
  const [visit, setVisit] = useState("New Patient");
  const [day, setDay] = useState("Today");
  const [selected, setSelected] = useState("");
  return (
    <section
      className="border-y bg-card/60"
      id="booking-preview"
      aria-labelledby="preview-title"
    >
      <div className="site-wrap section-space">
        <div className="section-intro">
          <div>
            <p className="eyebrow">A more welcoming front door</p>
            <h2 id="preview-title" className="section-title">
              More appointments in view.
              <br />
              Fewer clicks in the way.
            </h2>
          </div>
          <p className="section-copy">
            Compare providers and times together. Highlight same-day options.
            Keep the experience consistent from your website to your landing
            pages.
          </p>
        </div>
        {/* An invented practice's own widget, so it wears the practice's colours, never Avalon's. */}
        <div className="sample-practice overflow-hidden rounded-lg shadow-[0_40px_120px_rgb(0_0_0/.55),0_0_0_1px_rgb(255_255_255/.08)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-card px-5 py-5 md:px-7">
            <div>
              <p className="font-semibold text-[17px]">
                Find a time that works for you
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Colonia Family Health · example practice
              </p>
            </div>
            <span className="rounded-full border px-3 py-1.5 font-mono text-[11px] text-muted-foreground tracking-[.12em]">
              SAMPLE PRACTICE WIDGET
            </span>
          </div>
          <div className="grid gap-4 border-b bg-[var(--sample-ice)]/60 p-5 sm:grid-cols-2 md:px-7">
            <label className="field-label">
              Visit type
              <select
                value={visit}
                onChange={(e) => {
                  setVisit(e.target.value);
                  setSelected("");
                }}
              >
                <option>New Patient</option>
                <option>Follow-up</option>
              </select>
            </label>
            <label className="field-label">
              Location
              <select
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setSelected("");
                }}
              >
                <option>All locations</option>
                <option>Downtown</option>
                <option>Westside</option>
              </select>
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-card px-5 py-4 md:px-7">
            <div className="flex gap-2" aria-label="Preview day">
              {["Today", "Tomorrow"].map((d) => (
                <button
                  aria-pressed={day === d}
                  className={`day-pill ${day === d ? "selected" : ""}`}
                  key={d}
                  onClick={() => {
                    setDay(d);
                    setSelected("");
                  }}
                  type="button"
                >
                  {d}
                </button>
              ))}
            </div>
            <span className="flex items-center gap-2 text-sm text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              {day === "Today"
                ? "Same-day options, easy to spot"
                : "Plan ahead with more choice"}
            </span>
          </div>
          <div className="grid gap-0 bg-card px-5 pb-3 md:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] md:px-7">
            {providers
              .filter(
                (p) => location === "All locations" || p.location === location
              )
              .map((p) => (
                <div className="border-t py-5 md:pr-6" key={p.name}>
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--sample-ice)] font-mono text-sm text-primary">
                      {p.initials}
                    </span>
                    <div>
                      <h3 className="font-semibold">{p.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {p.location}
                      </p>
                    </div>
                  </div>
                  <p className="mb-3 text-sm text-muted-foreground">
                    {visit} · {day}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(day === "Today"
                      ? p.times
                      : ["9:00 AM", "11:30 AM", "2:00 PM"]
                    ).map((t) => {
                      const key = `${p.name}, ${day} at ${t}`;
                      return (
                        <button
                          className={`time-pill ${selected === key ? "selected" : ""}`}
                          aria-pressed={selected === key}
                          key={t}
                          type="button"
                          onClick={() => setSelected(key)}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>
          <div
            aria-live="polite"
            className="border-t bg-[var(--sample-ice)]/60 px-5 py-4 text-sm md:px-7"
          >
            {selected ? (
              <>
                <strong>{selected}</strong>
                <p className="mt-1 text-muted-foreground">
                  In your practice’s booking flow, this is where the patient
                  continues to request this time. This preview doesn’t reserve
                  an appointment.
                </p>
                <a href="/waitlist" className="text-link mt-3 inline-block">
                  Join the Nexus waitlist →
                </a>
              </>
            ) : (
              <p className="text-muted-foreground">
                Choose a time to try the interaction. All providers and
                availability shown here are illustrative.
              </p>
            )}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <p className="text-muted-foreground text-sm">
            Designed for embedded widgets and hosted booking pages, with a
            layout that adapts to mobile.
          </p>
          <p className="label">Illustrative workflow · Sample data</p>
        </div>
      </div>
    </section>
  );
}
