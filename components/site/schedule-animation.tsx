"use client";

import { CalendarDays, Check, Clock3, RotateCcw, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./schedule-animation.module.css";

const week = [
  ["Mon", 14],
  ["Tue", 15],
  ["Wed", 16],
  ["Thu", 17],
  ["Fri", 18],
] as const;

function Calendar() {
  return (
    <div className={styles.calendar}>
      <div className={styles.heading}>
        <CalendarDays size={21} strokeWidth={1.65} />
        <strong>Practice calendar</strong>
        <span>June</span>
      </div>
      <div className={styles.week}>
        {week.map(([day, date]) => (
          <div key={day} className={date === 16 ? styles.today : undefined}>
            {day}
            <b>{date}</b>
          </div>
        ))}
      </div>
      <div className={styles.agenda}>
        <div className={styles.row}>
          <span>9:00 AM</span>
          <div className={styles.visit}>
            <b>Follow-up</b>Dr. Morgan
          </div>
        </div>
        <div className={styles.row}>
          <span>9:30 AM</span>
          <div className={styles.slot}>
            <div className={styles.open}>Available</div>
            <div className={styles.booked}>
              <b>New patient visit</b>Dr. Lee
              <Check size={17} />
            </div>
          </div>
        </div>
        <div className={styles.row}>
          <span>10:00 AM</span>
          <div className={styles.visit}>
            <b>Consultation</b>Dr. Patel
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingStatus() {
  return (
    <div className={styles.notice}>
      <div className={styles.request}>
        <span>
          <Send size={19} />
        </span>
        <div>
          <b>Booking requested</b>Wednesday, June 16 · 9:30 AM
        </div>
      </div>
      <div className={styles.review}>
        <span>
          <Clock3 size={20} />
        </span>
        <div>
          <b>Staff reviewing request</b>New patient visit · Dr. Lee
        </div>
      </div>
      <div className={styles.confirmed}>
        <span>
          <Check size={22} />
        </span>
        <div>
          <b>Appointment confirmed</b>Wednesday, June 16 · 9:30 AM
        </div>
      </div>
    </div>
  );
}

export function ScheduleAnimation() {
  const figure = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(0);

  useEffect(() => {
    const element = figure.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.6) return;
        setPlay((current) => Math.max(1, current));
        observer.disconnect();
      },
      { threshold: 0.6 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <figure
      ref={figure}
      data-playing={play > 0}
      className={styles.scene}
      aria-label="Example of a patient booking in Avalon Nexus"
    >
      <div key={play} className={styles.stage} aria-hidden="true">
        <Calendar />
        <BookingStatus />
      </div>
      <figcaption className={styles.caption}>
        <span className="sr-only">
          A patient requests an available time. Staff review the request and the
          confirmed visit appears on the calendar.
        </span>
        <button
          type="button"
          onClick={() => setPlay((value) => value + 1)}
          className={styles.replay}
        >
          <RotateCcw size={14} aria-hidden="true" />
          Replay
        </button>
      </figcaption>
    </figure>
  );
}
