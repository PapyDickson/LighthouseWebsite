import { SiteHeader } from "@/components/sections/site-header";
import { Hero } from "@/components/sections/hero";
import { Why } from "@/components/sections/why";
import { Pillars } from "@/components/sections/pillars";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ContactForm } from "@/components/sections/contact-form";
import { GetInvolved } from "@/components/sections/get-involved";
import { SiteFooter } from "@/components/sections/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Why />
        <Pillars />
        <HowItWorks />
        <ContactForm />
        <GetInvolved />
      </main>
      <SiteFooter />
    </>
  );
}
