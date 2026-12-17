import type { CSSProperties, ReactNode } from "react";
import { ConvergeGlyph, Logo } from "@/components/site/logo";

/*
 * The homepage's sections. Class names (h-…) and ids are the ones the light engine looks for
 * (components/nexus/engine/home.js) and the ones app/nexus-home.css styles, so keep them as they are.
 * data-rv marks something that rises into place when it scrolls into view; --d delays it.
 */

const after = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line) => (
        <span className="h-ln" key={line}>
          <span>{line}</span>
        </span>
      ))}
    </>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      {children}
    </svg>
  );
}

const CAPTIONS = [
  {
    label: "WEBSITE + CUSTOM WIDGET",
    step: "01 / 03",
    text: "A patient requests a visit on your own website.",
  },
  {
    label: "ALL-IN-ONE PORTAL",
    step: "02 / 03",
    text: "Your front desk confirms it in one click.",
  },
  {
    label: "PATIENT PHONE",
    step: "03 / 03",
    text: "The patient knows right away. Reminder set.",
  },
];

export function HomeHero() {
  return (
    <section aria-label="Avalon Nexus" className="h-hero" id="top">
      <div aria-hidden="true" className="h-vis">
        <div id="stage">
          <canvas height={1080} id="gl" width={1920} />
          <canvas height={1080} id="fxb" width={1920} />
          <div id="world" />
          <canvas height={1080} id="fx" width={1920} />
          <div id="type" />
        </div>
        <video
          className="h-fb"
          data-src="/nexus/hero-loop.mp4"
          loop
          muted
          playsInline
          poster="/nexus/hero-poster.jpg"
          preload="none"
        />
      </div>
      <div className="h-copy">
        <div className="h-pill" data-in="1">
          <i />
          COMING SOON
        </div>
        <h1 className="h-h1">
          <Lines lines={["Run your whole", "practice from", "one place."]} />
        </h1>
        <p className="h-sub" data-in="2">
          Your website, your booking widgets, your patients’ phones and your
          front desk portal, all working together.
        </p>
        <div className="h-cta" data-in="3">
          <a className="p h-btn" href="/waitlist">
            Join the waitlist
          </a>
          <a className="g h-btn" href="#film">
            <span className="h-play" />
            <span className="h-lg">Watch the 30 second film</span>
            <span className="h-sm">Watch the film</span>
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="h-caps">
        {CAPTIONS.map((caption) => (
          <div className="h-cap" key={caption.step}>
            <div className="k">
              <b>{caption.step}</b>
              <i />
              {caption.label}
            </div>
            <div className="d">{caption.text}</div>
          </div>
        ))}
      </div>
      <div className="h-legal">ILLUSTRATIVE WORKFLOW · SAMPLE DATA</div>
    </section>
  );
}

const CHIPS = [
  {
    icon: (
      <>
        <rect height="15" rx="2.5" width="18" x="3" y="4.5" />
        <path d="M3 9h18M6.5 6.8h.01M9 6.8h.01" />
      </>
    ),
    note: "Built in Nexus",
    title: "Website",
  },
  {
    icon: (
      <>
        <rect height="15" rx="2.5" width="16" x="4" y="5" />
        <path d="M8 3v4M16 3v4M4 10h16M8.5 14.5l2.2 2.2 4.3-4.6" />
      </>
    ),
    note: "Made to match",
    title: "Booking widgets",
  },
  {
    icon: (
      <>
        <rect height="16" rx="3" width="16" x="4" y="4" />
        <path d="M4 9.5h16M9 9.5V20M12.5 13.5h4M12.5 16.5h3" />
      </>
    ),
    note: "Staff confirm",
    title: "Front desk portal",
  },
  {
    icon: (
      <>
        <rect height="19" rx="2.8" width="10" x="7" y="2.5" />
        <path d="M10.5 5.3h3M10 13l1.6 1.6 2.8-3.2" />
      </>
    ),
    note: "Told right away",
    title: "Patient phone",
  },
];

export function OnePlatform() {
  return (
    <section className="h-one h-sec" id="platform">
      <div
        className="h-glow"
        style={{
          background:
            "radial-gradient(closest-side,rgba(122,92,255,.13),rgba(5,7,14,0))",
          height: 760,
          left: "50%",
          marginLeft: -550,
          top: "38%",
          width: 1100,
        }}
      />
      <div className="h-wrap">
        <div className="h-eye" data-rv="">
          <i />
          One platform
          <i />
        </div>
        <h2 className="h-h2 h-rvl">
          <Lines lines={["Stop stitching", "tools together."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.15)}>
          Most practices run a website from one company, booking from another
          and reminders from a third. Avalon Nexus builds all of it in one
          place, so a visit requested on your website reaches your front desk
          and your patient’s phone without anyone typing it twice.
        </p>
        <div className="h-conv" id="conv">
          <div className="h-chips">
            {CHIPS.map((chip, index) => (
              <div
                className="h-chip"
                data-rv=""
                key={chip.title}
                style={after(0.05 + index * 0.07)}
              >
                <Icon>{chip.icon}</Icon>
                <div>
                  <b>{chip.title}</b>
                  <span>{chip.note}</span>
                </div>
              </div>
            ))}
          </div>
          <svg aria-hidden="true" className="h-lines" height="230" id="lines">
            <defs>
              <linearGradient id="hg1" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#7A5CFF" stopOpacity="0" />
                <stop offset=".25" stopColor="#7A5CFF" stopOpacity=".7" />
                <stop offset=".7" stopColor="#3DFFC0" />
                <stop offset="1" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>
          </svg>
          <div className="h-core">
            <div className="h-core-m" id="core">
              <ConvergeGlyph className="text-white" />
            </div>
            <Logo className="h-logo" />
            <p>Everything flows through one point</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    demo: "site",
    eyebrow: "Website + custom widgets",
    id: "website",
    lead: "Nexus builds your practice website and the booking widget that lives inside it, in your colours and your words. Patients pick a day and a time. The request goes straight to your front desk.",
    number: "01",
    points: [
      "Your practice website, built in Nexus",
      "Booking and intake widgets made to match it",
      "Every request lands in one portal",
    ],
    tag: "SAMPLE PRACTICE SITE",
    title: ["A website that", "takes bookings."],
  },
  {
    demo: "portal",
    eyebrow: "All-in-one portal",
    id: "portal",
    lead: "Requests, the schedule, your website, widgets, intake forms and follow-up sit side by side. Your staff see each request the moment it arrives and confirm it with one click.",
    number: "02",
    points: [
      "Staff confirm every request",
      "Schedule, intake and follow-up together",
      "Edit your website and widgets from the same place",
    ],
    tag: "FRONT DESK VIEW",
    title: ["One portal for", "your front desk."],
  },
  {
    demo: "phone",
    eyebrow: "Patient phone",
    id: "phone",
    lead: "The moment your front desk confirms, your patient gets the news on the phone they already carry, with a reminder set and intake forms ready to fill in before the visit.",
    number: "03",
    points: [
      "Confirmation the moment staff approve",
      "A reminder before the visit",
      "Intake forms done ahead of time",
    ],
    tag: "",
    title: ["Patients know", "right away."],
  },
];

export function Pillars() {
  return (
    <section aria-label="What Avalon Nexus does" className="h-pillars h-sec">
      <div className="h-wrap">
        {PILLARS.map((pillar, index) => (
          <article
            className={index % 2 === 1 ? "rev h-pillar" : "h-pillar"}
            id={pillar.id}
            key={pillar.id}
          >
            <div className="h-pc">
              <div className="h-eye" data-rv="">
                <b>{pillar.number}</b>
                <i />
                {pillar.eyebrow}
              </div>
              <h2 className="h-h3 h-rvl">
                <Lines lines={pillar.title} />
              </h2>
              <p className="h-lead" data-rv="" style={after(0.12)}>
                {pillar.lead}
              </p>
              <ul className="h-pts">
                {pillar.points.map((point, at) => (
                  <li data-rv="" key={point} style={after(0.18 + at * 0.06)}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            {/* The engine draws the live product panel inside h-box. */}
            <div className="h-demo" data-demo={pillar.demo}>
              <div className="h-box">
                {pillar.tag ? (
                  <div className="h-tag">
                    <i />
                    {pillar.tag}
                  </div>
                ) : null}
              </div>
              <div className="h-note">Illustrative workflow · Sample data</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const CARDS = [
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    text: "The day at a glance: who is coming in and what is waiting.",
    title: "Today",
  },
  {
    icon: (
      <>
        <path d="M4 6.5h16M4 12h16M4 17.5h10" />
        <circle cx="18.5" cy="17.5" r="2.2" />
      </>
    ),
    text: "Every booking request in one list. Staff confirm each one.",
    title: "Requests",
  },
  {
    icon: (
      <>
        <rect height="15" rx="2.5" width="16" x="4" y="5" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </>
    ),
    text: "Confirmed visits drop straight into the day.",
    title: "Schedule",
  },
  {
    icon: (
      <>
        <rect height="15" rx="2.5" width="18" x="3" y="4.5" />
        <path d="M3 9h18" />
      </>
    ),
    text: "Your practice site, built and edited here.",
    title: "Website",
  },
  {
    icon: (
      <>
        <rect height="7" rx="1.8" width="7" x="4" y="4" />
        <rect height="7" rx="1.8" width="7" x="13" y="4" />
        <rect height="7" rx="1.8" width="7" x="4" y="13" />
        <path d="M16.5 14v5M14 16.5h5" />
      </>
    ),
    text: "Booking and intake widgets made for your site.",
    title: "Widgets",
  },
  {
    icon: (
      <>
        <path d="M7 3.5h7.5L19 8v12.5H7z" />
        <path d="M14 3.5V8.5h5M10 13h6M10 16.5h4" />
      </>
    ),
    text: "Forms patients fill in on their phone before the visit.",
    title: "Intake",
  },
  {
    icon: (
      <>
        <path d="M4.5 6.5h15v10h-8l-4 3.2v-3.2h-3z" />
        <path d="M8.5 11h7" />
      </>
    ),
    text: "Check-ins and next steps after the visit.",
    title: "Follow-up",
  },
  {
    icon: <path d="M4 19.5h16M7 16v-4M12 16V7M17 16v-7" />,
    text: "Requests, bookings and completed forms over time.",
    title: "Analytics",
  },
];
const CARD_DELAYS = [0.02, 0.07, 0.12, 0.17, 0.06, 0.11, 0.16, 0.21];

export function InsideThePortal() {
  return (
    <section className="h-sec" id="inside">
      <div
        className="h-glow"
        style={{
          background:
            "radial-gradient(closest-side,rgba(61,255,192,.09),rgba(5,7,14,0))",
          height: 900,
          right: -200,
          top: "10%",
          width: 900,
        }}
      />
      <div className="h-wrap">
        <div className="h-eye" data-rv="">
          <i />
          Inside the portal
        </div>
        <h2 className="h-h2 h-rvl">
          <Lines lines={["Everything your", "front desk needs."]} />
        </h2>
        <div className="h-grid">
          {CARDS.map((card, index) => (
            <div
              className="h-card"
              data-rv=""
              key={card.title}
              style={after(CARD_DELAYS[index])}
            >
              <em>{String(index + 1).padStart(2, "0")}</em>
              <Icon>{card.icon}</Icon>
              <b>{card.title}</b>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Film() {
  return (
    <section className="h-film h-sec" id="film">
      <div className="h-wrap">
        <div className="h-top">
          <div>
            <div className="h-eye" data-rv="">
              <i />
              The film
            </div>
            <h2 className="h-h2 h-rvl">
              <Lines lines={["See it move."]} />
            </h2>
          </div>
          <div className="h-meta" data-rv="">
            30 seconds · Sound on
          </div>
        </div>
        <div className="h-frame" data-rv="" id="frame">
          {/* The film has no speech: its sound is music and effects. */}
          <video
            aria-label="Avalon Nexus, the 30 second film"
            data-src="/nexus/avalon-nexus-film-30s.mp4"
            id="filmv"
            playsInline
            poster="/nexus/film-poster.jpg"
            preload="none"
          >
            <track
              kind="captions"
              label="English"
              src="/nexus/avalon-nexus-film-30s.en.vtt"
              srcLang="en"
            />
          </video>
          <button
            aria-label="Play the 30 second film"
            className="h-big"
            id="playb"
            type="button"
          />
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="h-end" id="access">
      <div aria-hidden="true" className="h-endv">
        <video
          data-src="/nexus/logo-ignition.mp4"
          id="endv"
          muted
          playsInline
          poster="/nexus/end-poster.jpg"
          preload="none"
        />
      </div>
      <div className="h-access">
        <h2 className="h-h2 h-rvl">
          <Lines lines={["Be first in line."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.12)}>
          Avalon Nexus is coming soon. Join the waitlist and we will email you
          the day early access opens.
        </p>
        <div className="h-cta" data-rv="" style={after(0.2)}>
          <a className="p h-btn" href="/waitlist">
            Join the waitlist
          </a>
        </div>
      </div>
    </section>
  );
}
