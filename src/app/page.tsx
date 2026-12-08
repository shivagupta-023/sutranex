import { Animation } from "@/components/Animation";
import { WhyUs, Process, Founder } from "@/components/Approach";
import { Contact, Footer } from "@/components/Contact";
import { Hero, Marquee } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Portfolio } from "@/components/Portfolio";
import { About, Services } from "@/components/Studio";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Portfolio />
        <WhyUs />
        <Process />
        <Founder />
        <Contact />
      </main>
      <Footer />
      <Animation />
    </>
  );
}
