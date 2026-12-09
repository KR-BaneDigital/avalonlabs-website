import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { WaitlistCallout } from "./saas-sections";
export function ProductPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <header className="site-wrap section-space">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-medium leading-[1.1] tracking-tight md:text-6xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            {intro}
          </p>
          <a className="button-primary mt-8" href="/waitlist">
            Join the waitlist
          </a>
        </header>
        {children}
        <WaitlistCallout />
      </main>
      <SiteFooter />
    </>
  );
}
export function FeatureRows({
  rows,
}: {
  rows: { title: string; status?: string; copy: string; points: string[] }[];
}) {
  return (
    <div className="border-t border-foreground">
      {rows.map((row) => (
        <section
          className="grid gap-6 border-b py-9 md:grid-cols-[1fr_1.4fr] md:gap-16"
          key={row.title}
        >
          <div>
            {row.status ? <p className="eyebrow mb-3">{row.status}</p> : null}
            <h2 className="text-2xl font-medium tracking-tight">{row.title}</h2>
          </div>
          <div>
            <p className="text-muted-foreground leading-relaxed">{row.copy}</p>
            <ul className="mt-5 grid gap-3 text-sm">
              {row.points.map((p) => (
                <li className="flex gap-3" key={p}>
                  <span className="text-accent" aria-hidden="true">
                    ↗
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
