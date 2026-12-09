import { ArrowDown, ArrowRight } from "lucide-react";
import { ScheduleAnimation } from "./schedule-animation";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden">
      <div className="site-wrap grid items-center gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div className="rise flex flex-col items-start gap-6">
          <p className="eyebrow inline-flex items-center gap-3 text-primary">
            <span className="size-2 rounded-full bg-accent" />
            Coming soon
          </p>
          <h1
            id="hero-title"
            className="font-medium text-[clamp(2.65rem,7vw,5.65rem)] leading-[1.04] tracking-[-.065em]"
          >
            Avalon <span className="text-primary">Nexus</span>
          </h1>
          <p className="max-w-lg text-balance text-2xl leading-tight tracking-tight md:text-3xl">
            One platform for patient access and practice growth.
          </p>
          <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Give patients an easier way to book. Give your team one place to
            manage requests, verify coverage and see which campaigns bring
            patients through the door.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="/waitlist" className="button-primary">
              Join the waitlist <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a
              href="#preview"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Explore Nexus <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
        <ScheduleAnimation />
      </div>
    </section>
  );
}
