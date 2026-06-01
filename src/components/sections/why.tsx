import { ScrollReveal } from "@/components/scroll-reveal";

export function Why() {
  return (
    <section id="why" className="bg-sand py-20 lg:py-28" aria-labelledby="why-heading">
      <div className="container">
        <ScrollReveal>
          <h2
            id="why-heading"
            className="text-center font-heading text-3xl font-bold text-navy sm:text-4xl"
          >
            Why The Lighthouse Exists
          </h2>
        </ScrollReveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-2 md:gap-12">
          {/* The Need */}
          <ScrollReveal className="rounded-xl bg-white p-8 shadow-card">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-oceanBlue">
              The Need
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-deepBlue">
              Every year, thousands of legal immigrants arrive in the United
              States with the intent to build a better life. Like any new
              journey, navigating an unfamiliar environment can be extremely
              challenging — a maze of schools, banks, employers, licensing
              offices, and legal processes.
            </p>
          </ScrollReveal>

          {/* Our Approach */}
          <ScrollReveal
            delay={120}
            className="rounded-xl bg-navy p-8 text-white shadow-card"
          >
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
              Our Approach
            </h3>
            <blockquote className="mt-4 border-l-4 border-gold pl-4 font-serif text-xl italic leading-relaxed text-sand">
              “To walk alongside legal immigrants on their journey to belonging.”
            </blockquote>
            <p className="mt-5 text-lg leading-relaxed text-sand/90">
              The Lighthouse USA points newcomers in the right direction —
              connecting them with the partners, programs, and institutions that
              help them integrate into their new environment and quickly build a
              sense of belonging.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
