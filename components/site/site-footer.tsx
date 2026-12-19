import { CONTACT_EMAIL } from "@/lib/contact";
import { PORTAL_LOGIN } from "@/lib/portal";
import { Logo } from "./logo";

const LINK = "text-muted-foreground transition-colors hover:text-white";

export function SiteFooter() {
  return (
    <footer className="relative border-white/[.07] border-t">
      <div className="site-wrap grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo className="h-[13px] w-auto text-white" />
          <p className="mt-6 max-w-xs text-muted-foreground text-sm leading-relaxed">
            The all-in-one patient acquisition platform for your practice.
          </p>
          <p className="mt-5 text-sm text-subtle-foreground">
            A product of Avalon Labs. © {new Date().getFullYear()} Avalon Labs
            LLC
          </p>
        </div>
        <nav
          aria-label="Product footer"
          className="flex flex-col items-start gap-3 text-sm"
        >
          <span className="label mb-1">Explore</span>
          <a className={LINK} href="/nexus">
            Avalon Nexus
          </a>
          <a className={LINK} href="/integrations">
            Integrations
          </a>
          <a className={LINK} href="/services">
            Growth services
          </a>
          <a className={LINK} href="/security">
            Security
          </a>
          <a className={LINK} href="/blog">
            Blog
          </a>
          <a className={LINK} href={PORTAL_LOGIN}>
            Nexus sign in ↗
          </a>
        </nav>
        <nav
          aria-label="Company footer"
          className="flex flex-col items-start gap-3 text-sm"
        >
          <span className="label mb-1">Let’s talk</span>
          <a className={LINK} href="/waitlist">
            Join the waitlist
          </a>
          <a className={`${LINK} break-all`} href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <a className={LINK} href="/privacy">
            Privacy policy
          </a>
          <a className={LINK} href="/terms">
            Website terms
          </a>
        </nav>
      </div>
      <div className="site-wrap border-white/[.07] border-t py-6 text-subtle-foreground text-xs leading-relaxed">
        Avalon Labs LLC is a Delaware limited liability company. Avalon Nexus is
        coming soon. This website is for practice teams and business inquiries.
        Product screens are illustrative workflows with sample data.
      </div>
    </footer>
  );
}
