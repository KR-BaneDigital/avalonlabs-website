import { ArrowRight } from "lucide-react";

const questions = [
  [
    "When can my practice start using Nexus?",
    "Nexus is coming soon. Join the waitlist and Avalon Labs will email you about availability and opportunities for early access.",
  ],
  [
    "Who is Nexus designed for?",
    "Specialty and direct-to-consumer practices, from a single office to groups with multiple providers and locations. Front desk staff, practice managers and marketing teams share the same platform.",
  ],
  [
    "How will Nexus work with our EHR?",
    "Your team keeps its clinical records in the EHR. Nexus coordinates booking, intake and follow-up around it. DrChrono is the first planned connection. Live scheduling is undergoing validation.",
  ],
  [
    "Can Avalon Labs manage our website and advertising?",
    "Yes. Practices can add managed services for website design, search visibility, landing pages and advertising. The same Nexus reports will help your team see how those campaigns contribute to visits.",
  ],
  [
    "Does joining the waitlist cost anything?",
    "Joining is free. We’ll discuss pricing, locations and setup with your practice before enrollment.",
  ],
  [
    "What is Nexus designed to replace?",
    "For most practices: a separate website builder or agency, an online booking tool, a reminder service and a review tool. Your EHR stays where it is. Nexus is built to work around it.",
  ],
  [
    "How is Nexus different from a booking tool?",
    "A booking tool starts and ends at the appointment request. Nexus starts earlier and ends later. It builds the website that brings the patient in, gives your front desk one place to confirm, reminds the patient before the visit and reports which marketing led to an attended visit.",
  ],
];

export function ManagedServices() {
  return (
    <section
      className="site-wrap section-space grid gap-7 md:grid-cols-2 md:gap-16"
      id="managed-services"
    >
      <div>
        <p className="eyebrow">Managed services</p>
        <h2 className="section-title mt-5">
          A marketing team for your practice
        </h2>
      </div>
      <div>
        <p className="section-copy">
          Want it done for you? Avalon Labs can build your website, manage
          search campaigns and design landing pages around the appointments you
          want to fill. Nexus connects those efforts to bookings and attended
          visits.
        </p>
        <a className="mt-6 inline-block text-link" href="/services">
          Explore managed services →
        </a>
      </div>
    </section>
  );
}

export function CommonQuestions() {
  return (
    <section className="border-y bg-card/60">
      <div className="site-wrap section-space grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <div>
          <p className="eyebrow">Before launch</p>
          <h2 className="section-title mt-5">Common questions</h2>
        </div>
        <div className="divide-y">
          {questions.map(([question, answer]) => (
            <details className="group py-6 first:pt-0" key={question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-medium text-[17px] text-foreground [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="font-normal text-2xl text-primary leading-none transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WaitlistCallout() {
  return (
    <section className="site-wrap pb-[clamp(64px,8vw,140px)]" id="contact">
      <div className="card relative flex flex-col items-start justify-between gap-8 overflow-hidden p-7 sm:p-10 md:flex-row md:items-center md:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-32 size-[520px] bg-[radial-gradient(closest-side,rgb(61_255_192/.14),transparent)]"
        />
        <div className="relative">
          <p className="eyebrow">Coming soon</p>
          <h2 className="section-title mt-5">Get early access updates</h2>
          <p className="section-copy mt-4">
            We’ll email you when Avalon Nexus opens to new practices.
          </p>
        </div>
        <a className="button-primary relative shrink-0" href="/waitlist">
          Join the waitlist <ArrowRight aria-hidden="true" size={17} />
        </a>
      </div>
    </section>
  );
}
