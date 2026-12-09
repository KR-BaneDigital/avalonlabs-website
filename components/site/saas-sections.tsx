import { ArrowRight } from "lucide-react";
import { PracticeTour } from "./practice-tour";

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
];
export function WorkflowSections() {
  return (
    <>
      <PracticeTour />
      <section className="site-wrap section-space grid gap-7 md:grid-cols-2 md:gap-16">
        <div>
          <p className="eyebrow">Managed services</p>
          <h2 className="section-title mt-4">
            A marketing team for your practice
          </h2>
        </div>
        <div>
          <p className="section-copy">
            Avalon Labs can build your website, manage search campaigns and
            design landing pages around the appointments you want to fill. Nexus
            connects those efforts to bookings and attended visits.
          </p>
          <a className="text-link mt-5 inline-block" href="/services">
            Explore managed services →
          </a>
        </div>
      </section>
      <section className="border-y bg-white/35">
        <div className="site-wrap section-space grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
          <div>
            <p className="eyebrow">Before launch</p>
            <h2 className="section-title mt-4">Common questions</h2>
          </div>
          <div className="divide-y">
            {questions.map(([question, answer]) => (
              <details key={question} className="group py-5 first:pt-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-medium">
                  <span>{question}</span>
                  <span
                    className="text-xl font-normal text-primary group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export function WaitlistCallout() {
  return (
    <section
      id="contact"
      className="site-wrap flex flex-col items-start justify-between gap-7 py-16 md:flex-row md:items-center"
    >
      <div>
        <p className="eyebrow">Coming soon</p>
        <h2 className="section-title mt-4">Get early access updates</h2>
        <p className="section-copy mt-3">
          We’ll email you when Avalon Nexus opens to new practices.
        </p>
      </div>
      <a className="button-primary shrink-0" href="/waitlist">
        Join the waitlist <ArrowRight size={17} aria-hidden="true" />
      </a>
    </section>
  );
}
