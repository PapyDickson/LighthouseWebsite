import Link from "next/link";
import { Heart, HandHeart, Handshake } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";

export function GetInvolved() {
  return (
    <section
      id="get-involved"
      className="bg-white py-20 lg:py-28"
      aria-labelledby="involved-heading"
    >
      <div className="container">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2
            id="involved-heading"
            className="font-heading text-3xl font-bold text-navy sm:text-4xl"
          >
            Support the Work
          </h2>
          <p className="mt-4 text-lg text-deepBlue">
            Every newcomer&apos;s journey home is made possible by people who
            show up. Here&apos;s how you can help.
          </p>
        </ScrollReveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {/* Donate */}
          <ScrollReveal className="flex h-full flex-col rounded-xl bg-navy p-8 text-white shadow-card">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
              <Heart className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-heading text-xl font-bold">Donate</h3>
            <p className="mt-3 flex-1 leading-relaxed text-sand/90">
              Your gift funds the intake, coordination, and follow-through that
              turn a referral into a real next step.
            </p>
            <Button
              variant="gold"
              className="mt-6 w-full"
              disabled
              aria-disabled="true"
            >
              Donate (Coming Soon)
            </Button>
          </ScrollReveal>

          {/* Volunteer */}
          <ScrollReveal
            delay={120}
            className="flex h-full flex-col rounded-xl bg-skyBlue p-8 text-navy shadow-card"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/10 text-navy">
              <HandHeart className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-heading text-xl font-bold">Volunteer</h3>
            <p className="mt-3 flex-1 leading-relaxed text-navy/90">
              Mentor a newcomer, translate at intake appointments, or share your
              professional expertise with families finding their footing.
            </p>
            <Button asChild className="mt-6 w-full bg-navy text-white hover:bg-navy/90">
              <Link href="#contact">Volunteer With Us</Link>
            </Button>
          </ScrollReveal>

          {/* Partner */}
          <ScrollReveal
            delay={240}
            className="flex h-full flex-col rounded-xl bg-gold p-8 text-navy shadow-card"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/10 text-navy">
              <Handshake className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-heading text-xl font-bold">Partner</h3>
            <p className="mt-3 flex-1 leading-relaxed text-navy/90">
              If your school, business, faith community, or practice can welcome
              newcomers, join our partner network and become a destination on
              the map.
            </p>
            <Button asChild className="mt-6 w-full bg-navy text-white hover:bg-navy/90">
              <Link href="#contact">Partner With Us</Link>
            </Button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
