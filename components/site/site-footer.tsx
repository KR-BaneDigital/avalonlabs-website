import { PORTAL_LOGIN } from "@/lib/portal";
import { CONTACT_EMAIL } from "@/lib/contact";
import { LogoLockup } from "./logo";
export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="site-wrap grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <LogoLockup />
          <p className="mt-5 max-w-xs text-sm text-muted-foreground leading-relaxed">
            Avalon Nexus brings patient access, practice operations and
            marketing together for specialty practices.
          </p>
          <p className="mt-5 text-sm text-muted-foreground">
            © {new Date().getFullYear()} Avalon Labs LLC
          </p>
        </div>
        <nav
          aria-label="Product footer"
          className="flex flex-col items-start gap-3 text-sm"
        >
          <span className="eyebrow mb-1">Explore</span>
          <a href="/nexus">Avalon Nexus</a>
          <a href="/integrations">Integrations</a>
          <a href="/services">Growth services</a>
          <a href="/security">Security</a>
          <a href={PORTAL_LOGIN}>Nexus sign in ↗</a>
        </nav>
        <nav
          aria-label="Company footer"
          className="flex flex-col items-start gap-3 text-sm"
        >
          <span className="eyebrow mb-1">Let’s talk</span>
          <a href="/waitlist">Join the waitlist</a>
          <a className="break-all" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <a href="/privacy">Privacy policy</a>
          <a href="/terms">Website terms</a>
        </nav>
      </div>
      <div className="site-wrap border-t py-5 text-xs text-muted-foreground leading-relaxed">
        Avalon Labs LLC is a Delaware limited liability company. Avalon Nexus is
        coming soon. This website is for practice teams and business inquiries.
      </div>
    </footer>
  );
}
