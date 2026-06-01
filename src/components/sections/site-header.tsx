"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Lightbulb } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#why", label: "Why" },
  { href: "#pillars", label: "Pillars" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#get-involved", label: "Get Involved" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-shadow duration-300",
        scrolled
          ? "border-border/60 bg-white/95 shadow-sm backdrop-blur"
          : "border-transparent bg-white/80 backdrop-blur"
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4">
        {/* Wordmark */}
        <Link
          href="#top"
          className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label="The Lighthouse USA — home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-gold">
            <Lightbulb className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-heading text-lg font-bold leading-none text-navy">
            The Lighthouse{" "}
            <span className="text-gold">USA</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded text-sm font-medium text-deepBlue transition-colors hover:text-oceanBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" className="hidden sm:inline-flex">
            <Link href="#contact">Get Guidance</Link>
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-border/60 bg-white md:hidden"
          aria-label="Primary mobile"
        >
          <ul className="container flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-md px-2 py-3 text-base font-medium text-deepBlue hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="px-2 py-3">
              <Button asChild variant="gold" className="w-full">
                <Link href="#contact" onClick={() => setOpen(false)}>
                  Get Guidance
                </Link>
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
