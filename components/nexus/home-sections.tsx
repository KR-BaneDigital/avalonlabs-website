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
    text: "Patients take an open time, even after hours.",
  },
  {
    label: "ALL-IN-ONE PORTAL",
    step: "02 / 03",
    text: "Your staff confirm with everything in front of them.",
  },
  {
    label: "PATIENT PHONE",
    step: "03 / 03",
    text: "The patient knows at once, and gets a reminder.",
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
          <Lines lines={["Stop losing", "new patients", "to phone tag."]} />
        </h1>
        <p className="h-sub" data-in="2">
          The all-in-one patient acquisition platform for your practice.
          Patients take an open time on your website instead of waiting for a
          callback. Your front desk confirms with insurance and history already
          in hand. You see which marketing brought the patients who showed up.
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
 * Each line leads with what the patient or the practice gains; the sentence under it says what
 * makes that possible. Nothing here is a live claim: the product is coming soon.
 */
const GAINS = [
  {
    heading: "What your practice gets",
    items: [
      {
        how: "People book when they are ready, nights and weekends included. Today’s open times are the first thing they see, so same-day gaps get a chance to fill.",
        value: "New patients on the schedule, not in voicemail.",
      },
      {
        how: "Nothing books itself. Only the doctors, offices and visit types you approve can be requested, and your staff confirm every one.",
        value: "A schedule you still control.",
      },
      {
        how: "Each request arrives with the patient’s history, any matching record and their insurance attached, ready to confirm. No retyping and no duplicate charts.",
        value: "Less phone tag at the front desk.",
      },
      {
        how: "Every request keeps its source through to attended or missed. You see which campaigns bring patients who show up, and which only bring inquiries.",
        value: "Proof of which marketing brings patients.",
      },
      {
        how: "Charts stay in your EHR. Nexus is built to connect to it, starting read-only, so there is nothing to migrate.",
        value: "Nothing new for your doctors to learn.",
      },
    ],
    side: "practice",
  },
  {
    heading: "What your patients get",
    items: [
      {
        how: "They see every doctor’s open times on your website and take the soonest one, even for today, at any hour. Most practice sites offer a form and a wait.",
        value: "An appointment, not a callback.",
      },
      {
        how: "Your staff confirm every request and Nexus checks the schedule again at that moment. A time they were given is not taken back by a double booking.",
        value: "A visit they can count on.",
      },
      {
        how: "Their insurance details come in with the request, so your staff can check coverage before the visit instead of in the waiting room.",
        value: "No insurance surprise at the desk.",
      },
      {
        how: "A confirmation and a reminder for the visit they booked. Agreeing to appointment texts never puts them on a marketing list.",
        value: "Only the messages they agreed to.",
      },
      {
        how: "The booking form loads no scripts from advertisers or other companies, and nothing they type is passed to the page around it.",
        value: "Their details stay with your practice.",
      },
    ],
    side: "patients",
  },
];

export function Gains() {
  return (
    <section className="h-sec h-vsec" id="value">
      <div className="h-wrap">
        <div className="h-eye" data-rv="">
          <i />
          What it brings
        </div>
        <h2 className="h-h2 h-rvl">
          <Lines lines={["For your practice.", "For your patients."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.12)}>
          Most practices lose new patients between the website and the first
          visit: a form nobody answers until morning, a call that goes to
          voicemail, an insurance surprise at the desk. Here is what each side
          gains with Nexus, and what makes it possible.
        </p>
        <div className="h-two">
          {GAINS.map((group, at) => (
            <div
              className={`h-side ${group.side}`}
              data-rv=""
              key={group.side}
              style={after(0.04 + at * 0.08)}
            >
              <h3>{group.heading}</h3>
              <ul>
                {group.items.map((item, index) => (
                  <li className="h-gain" key={item.value}>
                    <em>{String(index + 1).padStart(2, "0")}</em>
                    <div>
                      <b>{item.value}</b>
                      <p>{item.how}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="h-fine" data-rv="">
          Avalon Nexus is coming soon. EHR connections are in development, and
          each one is checked with your practice before it is switched on.
        </p>
      </div>
    </section>
  );
}

const CHIPS = [
  {
    gain: "Patients can book the moment they find you.",
    icon: (
      <>
        <rect height="15" rx="2.5" width="18" x="3" y="4.5" />
        <path d="M3 9h18M6.5 6.8h.01M9 6.8h.01" />
      </>
    ),
    title: "Website",
  },
  {
    gain: "Open times on any page you already have.",
    icon: (
      <>
        <rect height="15" rx="2.5" width="16" x="4" y="5" />
        <path d="M8 3v4M16 3v4M4 10h16M8.5 14.5l2.2 2.2 4.3-4.6" />
      </>
    ),
    title: "Booking widgets",
  },
  {
    gain: "Every request arrives ready to confirm.",
    icon: (
      <>
        <rect height="16" rx="3" width="16" x="4" y="4" />
        <path d="M4 9.5h16M9 9.5V20M12.5 13.5h4M12.5 16.5h3" />
      </>
    ),
    title: "Front desk portal",
  },
  {
    gain: "Confirmed at once. Reminded before the visit.",
    icon: (
      <>
        <rect height="19" rx="2.8" width="10" x="7" y="2.5" />
        <path d="M10.5 5.3h3M10 13l1.6 1.6 2.8-3.2" />
      </>
    ),
    title: "Patient phone",
  },
];

const RECORD = [
  {
    from: "Captured by your website",
    label: "Came from",
    value: "Google search, 9:14 PM",
  },
  {
    from: "With insurance, in the widget",
    label: "Asked for",
    value: "Tuesday at 2:30 PM",
  },
  {
    from: "In the portal, insurance in hand",
    label: "Front desk",
    value: "Confirmed at 8:04 AM",
  },
  {
    from: "By text, on their own phone",
    label: "Patient",
    value: "Told at once, reminder set",
  },
];

const ONE_RECORD = [
  {
    text: "The request your website takes is the one your front desk confirms. There is no inbox in between.",
    title: "No patient lost in a handoff.",
  },
  {
    text: "What the patient entered when booking, insurance included, is in front of your staff when they confirm.",
    title: "Your staff never start from zero.",
  },
  {
    text: "Your report counts the same record your staff confirmed, so marketing is measured in patients who came in.",
    title: "Numbers that agree.",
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
          <Lines lines={["Nothing falls", "between the tools."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.15)}>
          A website from one company, booking from another, reminders from a
          third. Every handoff is a place where a new patient gets lost and a
          number stops adding up. In Nexus they share one record, so the
          request, the confirmation and the report always agree.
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
                  <span>{chip.gain}</span>
                </div>
              </div>
            ))}
          </div>
          <svg aria-hidden="true" className="h-lines" id="lines">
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
            <div className="h-core-m">
              <ConvergeGlyph className="text-white" />
            </div>
            <div className="h-rec" id="record">
              <div className="h-rec-top">
                <span>One record for every new patient</span>
                <Logo className="h-logo" />
                <span>Illustrative</span>
              </div>
              <ol className="h-rec-rows">
                {RECORD.map((row) => (
                  <li className="h-rcell" key={row.label}>
                    <em>{row.label}</em>
                    <b>{row.value}</b>
                    <span>{row.from}</span>
                  </li>
                ))}
              </ol>
              <p className="h-rec-foot">
                <i />
                One patient, one record, from the first search to the visit.
              </p>
            </div>
          </div>
          <ul className="h-keeps">
            {ONE_RECORD.map((item, index) => (
              <li
                data-rv=""
                key={item.title}
                style={after(0.05 + index * 0.08)}
              >
                <b>{item.title}</b>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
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
    lead: "A patient who finds you at 9 PM can take an open time on the spot, instead of leaving a message and moving on to the next practice. They see every doctor and office together, with the soonest openings first.",
    number: "01",
    points: [
      "Same-day openings highlighted, so today’s gaps get seen",
      "No questions to answer before the first time appears",
      "Your brand and your wording, on your site or any landing page",
    ],
    tag: "SAMPLE PRACTICE SITE",
    title: ["Booking that", "never closes."],
  },
  {
    demo: "portal",
    eyebrow: "All-in-one portal",
    id: "portal",
    lead: "No calling back for a birth date or an insurance card. Each request shows who the patient is, whether they have been seen before, the coverage they entered and where they came from. Your staff approve it, and Nexus checks the schedule once more.",
    number: "02",
    points: [
      "Returning patients recognized, so no duplicate charts",
      "Coverage checked before the visit, with a record of who checked",
      "Your staff approve every visit. Nothing books itself.",
    ],
    tag: "FRONT DESK VIEW",
    title: ["Requests arrive", "ready to confirm."],
  },
  {
    demo: "phone",
    eyebrow: "Patient phone",
    id: "phone",
    lead: "The moment your staff confirm, the visit is on the patient’s phone. A reminder goes out before the appointment without anyone at the front desk making calls. Patients only get the messages they agreed to, so a reminder is never mistaken for marketing.",
    number: "03",
    points: [
      "Confirmed the moment staff approve",
      "Reminded before the visit, with no calls to make",
      "Feedback asked for only after the visit happened",
    ],
    tag: "",
    title: ["Patients who", "arrive ready."],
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
    text: "Each campaign counted by the visits that happened.",
    title: "Patients, not inquiries",
  },
  {
    text: "See who is filling up and who has room, by request date or visit date.",
    title: "By office and doctor",
  },
  {
    text: "The plans new patients carry, and which cases are still open.",
    title: "Your insurance mix",
  },
  {
    text: "Drafts of what changed, in plain words. Your staff edit and approve them.",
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
          <Lines lines={["See which marketing", "brings patients in."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.12)}>
          Most practices know what they spend and how many inquiries come back.
          Few can say which campaign brought patients through the door. Nexus
          follows every request to attended or missed, so you can keep what
          works and cut what only brings inquiries.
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
    text: "Know what your marketing brings in, and keep control of who gets on the schedule.",
    title: "Practice owners",
  },
  {
    text: "One view of requests, schedules and open insurance questions across every location.",
    title: "Practice managers",
  },
  {
    text: "Requests arrive ready to confirm. Less phone tag and no retyping.",
    title: "Front desk teams",
  },
  {
    text: "Results counted in patients seen, so the campaigns that work are easy to defend.",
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

const SYSTEMS = [
  {
    kind: "Your EHR",
    status: "In development",
    text: "Nexus starts read-only. During setup, your practice checks its openings against the real schedule before any time is offered online. DrChrono is our first EHR integration, now in development. More EHRs are planned.",
    title: "Your EHR stays your schedule of record.",
  },
  {
    kind: "Your website",
    status: "Coming soon",
    text: "Booking runs on the site and landing pages you already have, in your colors and wording. A site built in Nexus is there if you want one.",
    title: "Your website can stay.",
  },
  {
    kind: "Your phone and email",
    status: "Planned",
    text: "Confirmations and reminders are planned to come from your own office number and email address, and calls to be matched to the listing or ad behind them. Your phone company stays the same.",
    title: "Your phone number stays yours.",
  },
  {
    kind: "Insurance plans",
    status: "Planned",
    text: "Nexus is being built to check a patient's coverage with the insurer before your front desk confirms. Your staff still make the call.",
    title: "Coverage checked before the visit.",
  },
  {
    kind: "Your Google listings",
    status: "In development",
    text: "Each Google Business Profile is linked to the right office, so your staff see public reviews beside private follow-up.",
    title: "Your listings stay where patients find you.",
  },
  {
    kind: "Your ad accounts",
    status: "Planned",
    text: "Google Ads reporting is in development, and Meta ads for Facebook and Instagram are planned. One report is built to show which campaigns bring patients in.",
    title: "Your ad accounts stay yours.",
  },
];

export function Connects() {
  return (
    <section className="h-sec h-vsec" id="connects">
      <div className="h-sysw h-wrap">
        <div>
          <div className="h-eye" data-rv="">
            <i />
            Your current systems
          </div>
          <h2 className="h-h3 h-rvl">
            <Lines lines={["Keep the systems", "you already run."]} />
          </h2>
          <p className="h-lead" data-rv="" style={after(0.12)}>
            Nexus is built to connect with your EHR, so your doctors keep the
            schedule they already work from and nothing has to be replaced to
            get started. Your practice authorizes each connection.
          </p>
          <div className="h-cta" data-rv="" style={after(0.18)}>
            <a className="g sm h-btn" href="/integrations">
              See every planned connection
            </a>
          </div>
        </div>
        <ol className="h-sys">
          {SYSTEMS.map((system, index) => (
            <li
              data-rv=""
              key={system.kind}
              style={
                {
                  "--d": `${0.05 + index * 0.07}s`,
                  "--i": index,
                } as CSSProperties
              }
            >
              <em>
                {system.kind}
                <i>{system.status}</i>
              </em>
              <b>{system.title}</b>
              <p>{system.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const STEPS = [
  {
    text: "Offices, doctors, visit types and weekly hours go into one shared form. Save it and come back. No patient records or passwords belong in it.",
    title: "One setup, done by your team or ours.",
  },
  {
    text: "Which doctors, offices and visit types patients may request, how much notice you need, and whether same-day visits are offered.",
    title: "Booking rules you approve.",
  },
  {
    text: "A booking is run from request to staff confirmation before anything is offered online, and each staff member gets their own sign-in.",
    title: "A test booking before any patient.",
  },
  {
    text: "Training, who owns the request list and the launch date are settled before the first patient books.",
    title: "A launch date your staff agree to.",
  },
];

export function GettingStarted() {
  return (
    <section className="h-sec h-vsec" id="start">
      <div className="h-wrap">
        <div className="h-eye" data-rv="">
          <i />
          Getting started
        </div>
        <h2 className="h-h2 h-rvl">
          <Lines lines={["Set up with you.", "Tested before launch."]} />
        </h2>
        <p className="h-lead" data-rv="" style={after(0.12)}>
          Getting started is one shared setup, filled in by your team or ours.
          Nothing is offered to patients until you have approved the rules and a
          test booking has gone through.
        </p>
        <ol className="h-steps">
          {STEPS.map((step, index) => (
            <li
              className="h-step"
              data-rv=""
              key={step.title}
              style={
                {
                  "--d": `${0.05 + index * 0.08}s`,
                  "--i": index,
                } as CSSProperties
              }
            >
              <em>{String(index + 1).padStart(2, "0")}</em>
              <b>{step.title}</b>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="h-startcta" data-rv="" style={after(0.1)}>
          <a className="p h-btn" href="/waitlist">
            Join the waitlist
          </a>
          <p>
            Nexus is coming soon. This is how getting started is planned to
            work.
          </p>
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
