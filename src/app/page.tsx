import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import Stats from "@/components/sections/Stats";
import Projects from "@/components/sections/Projects";
import Expertise from "@/components/sections/Expertise";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Stats />
      <Projects />
      <SocialProof />
      <Expertise />
      <Process />
      <Services />
      <Testimonials />
      <CTA />
      <Contact />
    </div>
  );
}













