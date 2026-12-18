"use client";

import { CalendarDays } from "lucide-react";
import { type MouseEvent, useCallback, useState } from "react";

const previewDays = ["Today", "Tomorrow"];

export function BookingPreview() {
  const [day, setDay] = useState(previewDays[0]);
  const chooseDay = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    setDay(event.currentTarget.value);
  }, []);

  return (
    <section
      aria-labelledby="preview-title"
      className="border-y bg-card/60"
      id="booking-preview"
    >
      <div className="site-wrap section-space">
        <div className="section-intro">
          <div>
            <p className="eyebrow">The booking widget</p>
            <h2 className="section-title" id="preview-title">
              Patients see open times.
              <br />
              Not a contact form.
            </h2>
          </div>
          <p className="section-copy">
            They compare openings by date, doctor and location in one view and
            take the one that suits them, without choosing an office or a visit
            type first. One widget fits your website and every landing page.
          </p>
        </div>
        <p className="label mb-3">Sample practice widget</p>
        <div className="sample-practice overflow-hidden rounded-[22px] border">
          <div className="border-b bg-[#142e49] px-5 py-5 text-white md:px-7">
            <h3 className="font-medium text-xl">Find an appointment</h3>
          </div>
          <div className="grid gap-4 border-b p-5 sm:grid-cols-2 md:px-7">
            <label className="field-label">
              Location
              <select aria-describedby="calendar-status" disabled>
                <option>All locations</option>
              </select>
            </label>
            <label className="field-label">
              Doctor
              <select aria-describedby="calendar-status" disabled>
                <option>All doctors</option>
              </select>
            </label>
          </div>
          <div className="px-5 py-5 md:px-7">
            <fieldset aria-label="Preview day" className="flex flex-wrap gap-2">
              {previewDays.map((date) => (
                <button
                  aria-pressed={day === date}
                  className={day === date ? "day-pill selected" : "day-pill"}
                  key={date}
                  onClick={chooseDay}
                  type="button"
                  value={date}
                >
                  {date}
                </button>
              ))}
            </fieldset>
            <div
              aria-live="polite"
              className="mt-5 flex items-start gap-4 border-t py-6"
              id="calendar-status"
            >
              <CalendarDays
                aria-hidden="true"
                className="mt-1 size-5 shrink-0 text-primary"
              />
              <div>
                <p className="font-medium">
                  Availability for {day.toLowerCase()} is unavailable in this
                  preview.
                </p>
                <p className="mt-1 text-muted-foreground text-sm">
                  A connected practice calendar supplies doctors, locations and
                  bookable times.
                </p>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-4 font-mono text-subtle-foreground text-xs uppercase tracking-wider">
          Illustrative workflow · No live calendar connected
        </p>
      </div>
    </section>
  );
}
