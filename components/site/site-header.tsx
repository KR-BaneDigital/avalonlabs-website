"use client";

import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PORTAL_LOGIN } from "@/lib/portal";
import { Logo } from "./logo";

const NAV = [
  { href: "/nexus", label: "Avalon Nexus" },
  { href: "/integrations", label: "Integrations" },
  { href: "/services", label: "Growth services" },
  { href: "/security", label: "Security" },
  { href: "/blog", label: "Blog" },
];

const MOBILE_NAV = [
  ...NAV,
  { href: "/waitlist", label: "Join the waitlist" },
  { href: PORTAL_LOGIN, label: "Nexus sign in" },
];

interface SiteHeaderProps {
  /** Float over the page instead of taking up room, for the homepage's full-height hero. */
  overlay?: boolean;
}

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);
  const closeOnEscape = useCallback((event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }, []);

  // Clear over the top of the page, a dark glass bar once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`${overlay ? "fixed inset-x-0" : "sticky"} top-0 z-[100] border-b pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color] duration-300 ${
        solid
          ? "border-white/[.07] bg-background/75 backdrop-blur-lg backdrop-saturate-150"
          : "border-transparent"
      }`}
    >
      <a
        className="sr-only z-30 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground text-sm focus:not-sr-only focus:absolute focus:top-3 focus:left-4"
        href="#main-content"
      >
        Skip to content
      </a>
      <div className="site-wrap flex h-[72px] max-w-none items-center justify-between gap-6">
        <a
          aria-label="Avalon Nexus home"
          className="flex shrink-0 items-center"
          href="/"
          onClick={closeMenu}
        >
          <Logo className="h-[clamp(11px,1.02vw,19.5px)] w-auto text-white" />
        </a>
        <nav
          aria-label="Primary"
          className="hidden items-center gap-[clamp(18px,2.2vw,38px)] lg:flex"
        >
          <ul className="flex items-center gap-[clamp(18px,2.2vw,38px)]">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  className="relative block py-2 font-medium text-[14.5px] text-muted-foreground transition-colors duration-200 after:absolute after:right-full after:bottom-0.5 after:left-0 after:h-[1.5px] after:bg-primary after:shadow-[0_0_8px_var(--primary)] after:transition-[right] after:duration-300 hover:text-white hover:after:right-0"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="button-primary button-small" href="/waitlist">
            Join the waitlist
          </a>
        </nav>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong px-4 font-medium text-sm lg:hidden"
          onClick={toggleMenu}
          onKeyDown={closeOnEscape}
          ref={menuButton}
          type="button"
        >
          Menu
          {menuOpen ? (
            <X aria-hidden="true" className="size-4" />
          ) : (
            <Menu aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>
      <nav
        aria-label="Mobile"
        className={`${menuOpen ? "block" : "hidden"} site-wrap max-w-none border-t py-4 lg:hidden`}
        id="mobile-navigation"
      >
        <ul className="flex flex-col">
          {MOBILE_NAV.map((item) => (
            <li key={item.href}>
              <a
                className="block py-3 text-muted-foreground hover:text-white"
                href={item.href}
                onClick={closeMenu}
                onKeyDown={closeOnEscape}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
