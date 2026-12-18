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
    text: "A patient picks an open time. Any doctor, any office.",
  },
  {
    label: "ALL-IN-ONE PORTAL",
    step: "02 / 03",
    text: "Your staff check it and confirm. Nothing books itself.",
  },
  {
    label: "PATIENT PHONE",
    step: "03 / 03",
    text: "Confirmed on their phone. Reminded before the visit.",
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
          data-src="/nexus/logo-ignition.mp4"
          loop
          muted
          playsInline
          poster="/nexus/end-poster.jpg"
          preload="none"
        />
      </div>
      <div className="h-copy">
        <div className="h-pill" data-in="1">
          <i />
          COMING SOON
        </div>
        <h1 className="h-h1">
          <Lines lines={["From request", "to attended", "visit."]} />
        </h1>
        <p className="h-sub" data-in="2">
          The all-in-one patient acquisition platform for your practice. Your
          website, booking calendar, front desk and reporting run on one patient
          record, alongside the EHR you already use. So you can see which
          marketing ended in a visit that happened.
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
      <div className="h-legal">ILLUSTRATIVE WORKFLOW</div>
    </section>
  );
}

/*
 * "The usual setup" describes common practice tools by type, never a named product.
 * Every line in the Nexus column is something the platform is built to do; nothing here is a live claim.
 */
const DIFFERENCES = [
  {
    area: "Booking",
    nexus:
      "One calendar opens with every doctor and every office. The soonest openings come first, and same-day times are highlighted.",
    usual:
      "A contact form, or a scheduler that asks for an office, a doctor and a visit type before it shows one open time.",
  },
  {
    area: "Your schedule",
    nexus:
      "A request never takes the slot by itself. Staff confirm it, and Nexus rechecks for conflicts at that moment.",
    usual:
      "Online booking writes straight into the schedule, or it is only a form and the phone tag begins.",
  },
  {
    area: "Existing patients",
    nexus:
      "Nexus flags the patient records that could match. Staff choose the right one before the visit is confirmed.",
    usual:
      "Each online request arrives as a new contact. Duplicate records are found later, if at all.",
  },
  {
    area: "Insurance",
    nexus:
      "Insurance details arrive with the request. Staff record the benefits, the evidence and who verified them. Unclear cases go to a manager.",
    usual:
      "Coverage is sorted out by phone afterwards, and the answer lives in someone’s notes.",
  },
  {
    area: "Messages",
    nexus:
      "Permission is kept for each kind of message and each channel. Agreeing to appointment texts covers reminders, nothing else.",
    usual:
      "One checkbox is treated as permission for every text and email that follows.",
  },
  {
    area: "Reporting",
    nexus:
      "Each request keeps its source and its outcome: confirmed, attended or missed. Reports end at attended visits, by office and by doctor.",
    usual:
      "Reports stop at leads and form fills, because the marketing tool never learns who showed up.",
  },
  {
    area: "Your EHR",
    nexus:
      "Charts stay in your EHR. Nexus is built to connect to it, starting read-only, and your practice checks the openings before any time goes online.",
    usual:
      "Software that brings its own charting, or tools that never see your real schedule.",
  },
  {
    area: "Patient privacy",
    nexus:
      "The booking form runs in its own frame and loads no third-party scripts. What a patient types is never passed to the page around it.",
    usual:
      "Booking forms often sit on pages that also load advertising and analytics scripts.",
  },
];

export function Differences() {
  return (
    <section className="h-sec h-vsec" id="difference">
      <div className="h-wrap">
        <div className="h-eye" data-rv="">
          <i />
          What is different
        </div>
        <h2 className="h-h2 h-rvl">
          <Lines lines={["What Nexus does", "that others don’t."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.12)}>
          Most practices piece together a website, a booking form, a reminder
          service and a review tool. Here is where that setup usually falls
          short, and what Nexus does in each place.
        </p>
        <div className="h-cmp">
          <div aria-hidden="true" className="h-ch" data-rv="">
            <span />
            <span>The usual setup</span>
            <span>Avalon Nexus</span>
          </div>
          {DIFFERENCES.map((row, index) => (
            <div
              className="h-cr"
              data-rv=""
              key={row.area}
              style={after(0.03 + index * 0.04)}
            >
              <h3>{row.area}</h3>
              <p className="u">
                <span className="h-ck">The usual setup</span>
                {row.usual}
              </p>
              <p className="n">
                <span className="h-ck">Avalon Nexus</span>
                {row.nexus}
              </p>
            </div>
          ))}
        </div>
        <p className="h-fine" data-rv="">
          Avalon Nexus is coming soon. EHR connections are in development, and
          each one is checked with your practice before it is switched on. “The
          usual setup” describes common practice tools in general, not any one
          product.
        </p>
      </div>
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
          <Lines lines={["One record,", "not four tools."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.15)}>
          In Nexus the website, the booking calendar, the front desk queue and
          the patient’s phone all work from the same record. A request arrives
          with its source attached. A confirmation reaches the patient without
          retyping. The report knows whether the visit happened.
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
            <p>Every step writes to one record</p>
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
    lead: "The booking calendar shows every doctor and office together, soonest openings first. Patients see times before they are asked anything. The same calendar runs on your Nexus website and on any landing page.",
    number: "01",
    points: [
      "No office, doctor or visit-type questions before the first time appears",
      "Only the doctors, offices and visit types you approve",
      "Your colors and your wording, on your site or any landing page",
    ],
    tag: "SAMPLE PRACTICE SITE",
    title: ["Every doctor.", "Every office.", "One calendar."],
  },
  {
    demo: "portal",
    eyebrow: "All-in-one portal",
    id: "portal",
    lead: "Each request reaches the front desk with the work already done: the time asked for, where the patient came from, the records that could match and the insurance they entered. The schedule never changes without a person.",
    number: "02",
    points: [
      "Possible duplicate patients flagged before you confirm",
      "Benefits, evidence and who verified them, saved with the request",
      "Conflicts rechecked at the moment of confirmation",
    ],
    tag: "FRONT DESK VIEW",
    title: ["Staff confirm.", "Nexus checks."],
  },
  {
    demo: "phone",
    eyebrow: "Patient phone",
    id: "phone",
    lead: "When staff confirm, the patient is told. Reminders are timed from the appointment, and feedback requests wait until the visit is marked attended. Each kind of message needs its own permission.",
    number: "03",
    points: [
      "Confirmation sent when staff approve",
      "Reminders timed from the appointment",
      "Separate permission for texts, emails and surveys",
    ],
    tag: "",
    title: ["Messages tied", "to the visit."],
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
              <div className="h-note">Illustrative workflow</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const REPORTS = [
  {
    text: "Tracked campaigns shown beside what patients say brought them in.",
    title: "Source to attended visit",
  },
  {
    text: "Compared by the day patients reached out or the day they were seen.",
    title: "By office and doctor",
  },
  {
    text: "Which plans new patients carry, and which cases are still unresolved.",
    title: "Insurance mix",
  },
  {
    text: "Drafts of what changed. Your staff edit and approve them.",
    title: "AI-assisted summaries",
  },
];

export function Reporting() {
  return (
    <section className="h-sec h-vsec" id="reporting">
      <div
        className="h-glow"
        style={{
          background:
            "radial-gradient(closest-side,rgba(122,92,255,.11),rgba(5,7,14,0))",
          height: 820,
          left: -220,
          top: "6%",
          width: 820,
        }}
      />
      <div className="h-wrap">
        <div className="h-eye" data-rv="">
          <b>04</b>
          <i />
          Reporting
        </div>
        <h2 className="h-h2 h-rvl">
          <Lines lines={["Reports that end", "at the visit."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.12)}>
          An ad platform can count requests. It cannot know who showed up. Nexus
          holds the outcome of every request, so each one keeps its source
          through confirmed, attended or missed.
        </p>
        <div className="h-vals">
          {REPORTS.map((report, index) => (
            <div
              className="h-val"
              data-rv=""
              key={report.title}
              style={after(0.04 + index * 0.06)}
            >
              <b>{report.title}</b>
              <p>{report.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ROLES = [
  {
    text: "Which marketing ended in attended visits, by office and by doctor.",
    title: "Practice owners",
  },
  {
    text: "Requests, schedules and unresolved insurance for every location in one place.",
    title: "Practice managers",
  },
  {
    text: "Requests arrive with source, matching records and insurance attached. No retyping.",
    title: "Front desk teams",
  },
  {
    text: "Campaigns counted in attended visits, beside what patients say brought them in.",
    title: "Marketing teams",
  },
];

export function WhoItIsFor() {
  return (
    <section className="h-sec h-vsec" id="who">
      <div className="h-wrap">
        <div className="h-eye" data-rv="">
          <i />
          Who it is for
        </div>
        <h2 className="h-h2 h-rvl">
          <Lines lines={["Built for", "specialty practices."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.12)}>
          One office or many. Everyone who touches a new patient works from the
          same record.
        </p>
        <div className="h-vals">
          {ROLES.map((role, index) => (
            <div
              className="h-val"
              data-rv=""
              key={role.title}
              style={after(0.04 + index * 0.06)}
            >
              <b>{role.title}</b>
              <p>{role.text}</p>
            </div>
          ))}
        </div>
        <div className="h-band" data-rv="" style={after(0.1)}>
          <div>
            <b>Careful with patient data</b>
            <p>
              Invitation-only access, multifactor sign-in, role-based
              permissions, practice-level data isolation and an audit record of
              changes. The booking form loads no third-party scripts. SOC 2
              attestation is pending.
            </p>
          </div>
          <a href="/security">How Nexus protects practice data</a>
        </div>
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
    text: "Who is coming in and what is waiting.",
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
    text: "Forms patients finish on their phone before the visit.",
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
          Avalon Nexus is coming soon. Join the waitlist and get the email the
          day early access opens.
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
