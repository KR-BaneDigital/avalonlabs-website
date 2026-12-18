import { ArrowRight } from "lucide-react";

const questions = [
  [
    "When can my practice start using Nexus?",
    "Nexus is coming soon. Join the waitlist and we email you the day early access opens.",
  ],
  [
    "Who is Nexus designed for?",
    "Specialty and direct-to-consumer practices, one office or many. Front desk staff, practice managers and marketing teams work from the same platform.",
  ],
  [
    "How will Nexus work with our EHR?",
    "Your clinical records stay in your EHR. Nexus handles booking, intake and follow-up around it. DrChrono is the first planned connection. Live scheduling is still in validation.",
  ],
  [
    "Can Avalon Labs manage our website and advertising?",
    "Yes. Add managed services for your website, search visibility, landing pages and advertising. The same Nexus reporting shows which campaigns become visits.",
  ],
  [
    "Does joining the waitlist cost anything?",
    "No. Joining is free. Pricing, locations and setup are discussed with your practice before you enroll.",
  ],
  [
    "What is Nexus designed to replace?",
    "A separate website builder or agency, a booking tool, a reminder service and a review tool. Your EHR stays. Nexus is built to work around it.",
  ],
  [
    "How is Nexus different from a booking tool?",
    "A booking tool ends at the request. Nexus also holds what happens next: staff confirmation with a conflict check, insurance verification, reminders and whether the visit was attended. That is how it can report which marketing led to visits, not only to requests.",
  ],
  [
    "Does online booking change our schedule by itself?",
    "No. A request never takes a slot by itself. Your staff confirm each one, and Nexus rechecks for conflicts at that moment. Only the doctors, offices and visit types you approve can be requested.",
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
          A marketing team judged by attended visits
        </h2>
      </div>
      <div>
        <p className="section-copy">
          Want it done for you? Avalon Labs can build your website, manage your
          local listings and run your search campaigns. Unlike an outside
          agency, our work is reported in the system that holds your schedule,
          so it is measured in attended visits.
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
          <h2 className="section-title mt-5">Hear first when Nexus opens.</h2>
          <p className="section-copy mt-4">
            Join the waitlist. We email you the day early access opens.
          </p>
        </div>
        <a className="button-primary relative shrink-0" href="/waitlist">
          Join the waitlist <ArrowRight aria-hidden="true" size={17} />
        </a>
      </div>
    </section>
  );
}
