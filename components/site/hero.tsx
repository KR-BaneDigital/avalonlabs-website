import { ArrowRight } from "lucide-react";
import { Guilloche } from "./guilloche";
import { LogoFull } from "./logo";
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="site-wrap grid items-center gap-10 py-16 md:py-24 lg:grid-cols-12"
      id="top"
    >
      <div className="rise flex flex-col items-start gap-7 lg:col-span-7">
        <p className="eyebrow inline-flex items-center gap-3">
          <span className="size-2 rounded-full bg-accent" />
          Practice software & growth
        </p>
        <h1
          id="hero-title"
          className="max-w-3xl text-balance font-medium text-5xl leading-[1.07] tracking-[-.035em] md:text-7xl"
        >
          From first click to confirmed care.
        </h1>
        <p className="max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed">
          A better front door for your practice. Bring booking, calendars, staff
          workflows and patient acquisition into one connected experience.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a className="button-primary" href="/request-demo">
            Request a demo <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="text-link" href="#booking-preview">
            Explore the booking experience ↓
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          Private pilot for specialty and direct-to-consumer practices.
        </p>
      </div>
      <div
        className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        aria-hidden="true"
      >
        <Guilloche className="h-auto w-full" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex aspect-square w-1/3 items-center justify-center rounded-full bg-background shadow-sm">
            <LogoFull className="h-auto w-3/5" />
          </div>
        </div>
        <div className="absolute bottom-[2%] left-[12%] right-[8%] flex items-center gap-3 rounded-sm border border-primary/20 bg-background/95 p-4 shadow-lg shadow-primary/5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
            ✓
          </span>
          <div>
            <p className="font-medium text-sm">A clearer path to care</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Discover. Book. Confirm. Follow through.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
