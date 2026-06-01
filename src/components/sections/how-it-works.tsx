import { ScrollReveal } from "@/components/scroll-reveal";

const STEPS = [
  {
    number: 1,
    title: "Reach Out",
    description:
      "Fill out the short form below or send us a quick message. Tell us a bit about where you are in your journey.",
  },
  {
    number: 2,
    title: "Talk With Us",
    description:
      "We'll set up a friendly conversation — in person, by phone, or by video — to understand your goals and challenges.",
  },
  {
    number: 3,
    title: "Get Connected",
    description:
      "We point you to the right schools, programs, employers, and professionals — and stay with you as you take the next steps.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-20 lg:py-28"
      aria-labelledby="how-heading"
    >
      <div className="container">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2
            id="how-heading"
            className="font-heading text-3xl font-bold text-navy sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-4 text-lg text-deepBlue">
            Getting started is simple — and always free.
          </p>
        </ScrollReveal>

        <ol className="mx-auto mt-16 grid max-w-5xl gap-12 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <ScrollReveal
              as="li"
              key={step.number}
              delay={i * 120}
              className="relative flex flex-col items-center text-center"
            >
              <span
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gold font-heading text-3xl font-bold text-white shadow-card"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <h3 className="mt-6 font-heading text-xl font-bold text-navy">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs leading-relaxed text-deepBlue/90">
                {step.description}
              </p>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
