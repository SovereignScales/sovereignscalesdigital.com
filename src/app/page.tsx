import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { IndustryStrip } from "@/components/IndustryStrip";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Results } from "@/components/Results";
import { Testimonials } from "@/components/Testimonials";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <IndustryStrip />
        <Services />
        <Process />
        <Results />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
