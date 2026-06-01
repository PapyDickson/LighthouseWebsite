import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] items-start justify-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Background image (replace /public/hero.jpg with final art) */}
      <Image
        src="/hero.jpg"
        alt="Four friends standing on a coastal bluff at sunset, looking out toward a lighthouse across the sea"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Navy overlay: darker at top (behind text) fading to let the sunset show */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/55 to-navy/40"
        aria-hidden="true"
      />

      {/* Content occupies roughly the top half on desktop */}
      <div className="container relative z-10 flex flex-col items-center pt-28 text-center md:pt-32 lg:pt-36">
        <p className="mb-4 font-serif text-base italic text-skyBlue sm:text-lg">
          The Lighthouse USA
        </p>
        <h1 className="max-w-3xl font-heading text-4xl font-bold leading-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
          Your Guide on the Journey Home.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand/95 sm:text-xl">
          The Lighthouse USA walks alongside legal immigrants — connecting them
          with the people, programs, and partners who turn arrival into
          belonging.
        </p>

        <div className="mt-9 flex flex-col items-center gap-5">
          <Button asChild variant="gold" size="lg">
            <Link href="#contact">Get Guidance</Link>
          </Button>
          <Link
            href="#how-it-works"
            className="group inline-flex items-center gap-1.5 rounded text-sm font-medium text-white/90 underline-offset-4 transition-colors hover:text-gold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            New here? Learn how it works
            <ArrowDown
              className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
