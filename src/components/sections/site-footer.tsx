import Link from "next/link";
import { Instagram, Facebook, Linkedin, Lightbulb } from "lucide-react";

const SOCIALS = [
  { href: "#", label: "Instagram", icon: Instagram },
  { href: "#", label: "Facebook", icon: Facebook },
  { href: "#", label: "LinkedIn", icon: Linkedin },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy text-sand" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="container py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gold">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-lg font-bold text-white">
                The Lighthouse <span className="text-gold">USA</span>
              </span>
            </div>
            <p className="mt-4 font-serif text-base italic text-sand/85">
              Your guide on the journey to your new home.
            </p>
            <p className="mt-4 text-sm text-sand/75">
              Serving the Dallas–Fort Worth area, Texas.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-sand/85">
              <li>
                <a
                  href="mailto:hello@thelighthouseusa.org"
                  className="underline-offset-2 hover:text-gold hover:underline"
                >
                  hello@thelighthouseusa.org
                </a>
              </li>
              <li>Hours: Monday–Friday, 9 AM–5 PM CT</li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
              Follow
            </h3>
            <ul className="mt-4 flex gap-3">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sand transition-colors hover:bg-gold hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10">
        <p className="container py-6 text-center text-xs text-sand/60">
          © 2026 The Lighthouse USA. A Texas nonprofit corporation. 501(c)(3)
          status pending.
        </p>
      </div>
    </footer>
  );
}
