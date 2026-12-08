import { ArrowRight } from "lucide-react";
const steps = [
  [
    "01",
    "Make it easy to book",
    "An experience that feels like your practice, with your providers, locations and visit types.",
  ],
  [
    "02",
    "Give every request an owner",
    "A focused staff queue for confirmations, reschedules and the conversations that need a human.",
  ],
  [
    "03",
    "Connect the operational details",
    "A shared foundation for EHR scheduling, insurance verification and appointment history.",
  ],
  [
    "04",
    "Understand what brings patients in",
    "Carry the source of a booking into practice reporting, so your team can see the whole journey.",
  ],
];
export function WorkflowSections() {
  return (
    <>
      <section className="site-wrap section-space" id="platform">
        <div className="section-intro">
          <div>
            <p className="eyebrow">One patient journey</p>
            <h2 className="section-title">
              Keep the handoffs.
              <br />
              Lose the disconnects.
            </h2>
          </div>
          <p className="section-copy">
            Your website, front desk and growth team should work from the same
            story. We’re building the platform around what happens between an
            interested patient and a confirmed appointment.
          </p>
        </div>
        <div className="border-t border-foreground">
          {steps.map(([n, title, copy]) => (
            <div
              className="grid gap-4 border-b py-7 md:grid-cols-[70px_1fr_1.3fr] md:gap-8"
              key={n}
            >
              <span className="font-mono text-sm text-accent">{n}</span>
              <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
        <a
          className="text-link mt-8 inline-flex items-center gap-2"
          href="/platform"
        >
          Explore the platform <ArrowRight size={17} aria-hidden="true" />
        </a>
      </section>
      <section className="bg-primary text-primary-foreground" id="teams">
        <div className="site-wrap section-space">
          <p className="eyebrow !text-primary-foreground/65">
            Built around your team
          </p>
          <div className="mt-5 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="section-title">
                Your practice.
                <br />
                Your way of working.
              </h2>
              <p className="mt-6 max-w-lg text-lg text-primary-foreground/80 leading-relaxed">
                Insurance-based, cash-pay or hybrid. One location or a growing
                group. Start with the workflows your team actually needs.
              </p>
              <a
                href="/request-demo"
                className="mt-8 inline-flex border-b border-primary-foreground/50 pb-1 font-medium"
              >
                Let’s map your practice →
              </a>
            </div>
            <div className="flex flex-col divide-y divide-primary-foreground/20">
              {[
                [
                  "A focused clinic workspace",
                  "Give staff a clear view of requests, working hours and follow-up, with access matched to their role.",
                ],
                [
                  "An operator’s view across practices",
                  "Manage onboarding, configuration and connections centrally. Every customer doesn’t need to be their own system administrator.",
                ],
                [
                  "Software with a service layer",
                  "Pair the platform with website, landing-page and marketing support, scoped around your practice’s goals.",
                ],
              ].map(([t, c]) => (
                <div className="py-6 first:pt-0" key={t}>
                  <h3 className="text-xl font-medium">{t}</h3>
                  <p className="mt-3 text-primary-foreground/75 leading-relaxed">
                    {c}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="site-wrap section-space">
        <div className="section-intro">
          <div>
            <p className="eyebrow">Connected with care</p>
            <h2 className="section-title">
              Built for the systems
              <br />
              your practice depends on.
            </h2>
          </div>
          <p className="section-copy">
            DrChrono is the first EHR integration in development. The connection
            model is designed to support more EHRs as the platform grows.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            [
              "DrChrono",
              "First EHR connector",
              "Calendar and appointment integration, with staff control over confirmation.",
              "/integrations",
            ],
            [
              "Practice growth",
              "Alongside the platform",
              "Custom websites, campaign landing pages and marketing operations.",
              "/services",
            ],
            [
              "Privacy & access",
              "A deliberate foundation",
              "Role-based access, practice isolation and an auditable history of work.",
              "/security",
            ],
          ].map(([title, label, copy, href]) => (
            <div className="border-t pt-6" key={title}>
              <p className="eyebrow">{label}</p>
              <h3 className="mt-4 text-2xl font-medium">{title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {copy}
              </p>
              <a className="text-link mt-5 inline-block" href={href}>
                Learn more →
              </a>
            </div>
          ))}
        </div>
      </section>
      <section className="border-y bg-accent/[.06]">
        <div className="site-wrap grid gap-9 py-16 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">Intelligence with accountability</p>
            <h2 className="section-title mt-4">
              AI that supports
              <br />
              the people doing the work.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              The roadmap includes assisted follow-up, draft communications and
              explanations of practice trends. Clinic teams stay in control of
              patient communication and appointment decisions.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              AI assistance, review outreach and advertising conversion
              integrations are planned capabilities. Their availability will be
              confirmed in your pilot scope.
            </p>
            <a className="text-link mt-6 inline-block" href="/platform#roadmap">
              View the product roadmap →
            </a>
          </div>
        </div>
      </section>
      <section className="site-wrap section-space">
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow">A few things to know</p>
            <h2 className="section-title mt-4">
              Made for a real
              <br />
              practice rollout.
            </h2>
          </div>
          <div className="divide-y border-y">
            {[
              [
                "Can we use our existing website?",
                "Yes. The booking experience is being built for both an embedded widget and a hosted booking page. Your demo will cover the placement and branding that fit your current site and landing pages.",
              ],
              [
                "Does this replace our EHR?",
                "The EHR remains the clinical system of record. This platform focuses on discovery, booking, staff coordination and the connected practice workflows around it.",
              ],
              [
                "What is available today?",
                "We’re working with an initial practice in a private pilot. Admin and clinic workspaces, booking configuration and request workflows are built; live DrChrono scheduling is still being validated. We’ll show the current product and agree on the rollout scope with you.",
              ],
              [
                "Can you manage the setup for us?",
                "Yes. Assisted onboarding and centralized administration are part of the model. Website and growth services can be included in a separate, clearly scoped engagement.",
              ],
              [
                "How does pricing work?",
                "We scope the platform around your locations, providers and required integrations, then separate any managed services. Request a demo for a proposal; there is no checkout or automatic subscription on this website.",
              ],
            ].map(([q, a]) => (
              <details className="py-5" key={q}>
                <summary className="cursor-pointer font-medium text-lg marker:text-primary">
                  {q}
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export function DemoCallout() {
  return (
    <section className="border-t" id="contact">
      <div className="site-wrap flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div>
          <p className="eyebrow">Start with your practice</p>
          <h2 className="section-title mt-4">Let’s connect the pieces.</h2>
          <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Show us how your team works. We’ll walk through the platform, your
            calendar needs and a practical path to rollout.
          </p>
        </div>
        <a className="button-primary shrink-0" href="/request-demo">
          Request a demo <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
