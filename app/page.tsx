import Navbar from "@/components/Navbar";
import HeroSequence from "@/components/HeroSequence";
import ClientMarquee from "@/components/ClientMarquee";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSequence />
        <ClientMarquee />
        <Stats />
        <Services />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
