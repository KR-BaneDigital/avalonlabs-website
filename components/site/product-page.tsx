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
        <header className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-56 left-1/2 h-[620px] w-[1200px] max-w-none -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(122_92_255/.17),transparent)]"
          />
          <div className="site-wrap relative pt-[clamp(56px,7vw,120px)] pb-[clamp(48px,6vw,96px)]">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="page-title mt-6 max-w-5xl">{title}</h1>
            <p className="mt-7 max-w-2xl text-[clamp(17px,1.32vw,21px)] text-muted-foreground leading-relaxed">
              {intro}
            </p>
            <a className="button-primary mt-9" href="/waitlist">
              Join the waitlist
            </a>
          </div>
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
    <div className="border-t border-border-strong">
      {rows.map((row) => (
        <section
          className="grid gap-6 border-b py-10 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-12"
          key={row.title}
        >
          <div>
            {row.status ? <p className="label mb-3">{row.status}</p> : null}
            <h2 className="font-medium text-[clamp(23px,2vw,32px)] leading-tight">
              {row.title}
            </h2>
          </div>
          <div>
            <p className="text-muted-foreground leading-relaxed">{row.copy}</p>
            <ul className="mt-6 grid gap-3 text-[15px]">
              {row.points.map((p) => (
                <li className="flex gap-3" key={p}>
                  <span className="text-primary" aria-hidden="true">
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
