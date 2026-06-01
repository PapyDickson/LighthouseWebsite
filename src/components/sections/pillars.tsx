import {
  BookOpen,
  Compass,
  GraduationCap,
  Briefcase,
  PiggyBank,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { ScrollReveal } from "@/components/scroll-reveal";

type Pillar = {
  icon: LucideIcon;
  name: string;
  description: string;
};

const PILLARS: Pillar[] = [
  {
    icon: BookOpen,
    name: "Language Support",
    description:
      "English classes, conversation groups, translation help, and citizenship-test prep — connections to the right learning partner for your level.",
  },
  {
    icon: Compass,
    name: "Environment Adaptation",
    description:
      "Cultural orientation, school enrollment, driving lessons, and help getting comfortable with American daily life.",
  },
  {
    icon: GraduationCap,
    name: "Academic Exploration",
    description:
      "School counselors, GED prep, scholarships, and college pathways for students and parents.",
  },
  {
    icon: Briefcase,
    name: "Career Guidance",
    description:
      "Resume help, interview prep, credential evaluation, and employer connections to put your skills to work.",
  },
  {
    icon: PiggyBank,
    name: "Financial Education",
    description:
      "Budgeting, banking, credit-building, and trusted tax-prep services to help you manage money with confidence.",
  },
  {
    icon: ShieldCheck,
    name: "Estate Planning",
    description:
      "Wills, healthcare directives, and affordable legal help so you can protect what matters most.",
  },
];

export function Pillars() {
  return (
    <section
      id="pillars"
      className="bg-skyBlue/15 py-20 lg:py-28"
      aria-labelledby="pillars-heading"
    >
      <div className="container">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2
            id="pillars-heading"
            className="font-heading text-3xl font-bold text-navy sm:text-4xl"
          >
            Six Pillars of Guidance
          </h2>
          <p className="mt-4 text-lg text-deepBlue">
            Whatever stage of the journey you&apos;re on, we connect you with the
            right people and programs.
          </p>
        </ScrollReveal>

        <ul className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal as="li" key={pillar.name} delay={(i % 3) * 100}>
                <Card className="group h-full border-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                  <CardContent className="p-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-oceanBlue group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-navy">
                      {pillar.name}
                    </h3>
                    <p className="mt-3 leading-relaxed text-deepBlue/90">
                      {pillar.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
