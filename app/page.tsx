import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Features } from "@/components/Features";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { MissionVisionValues } from "@/components/MissionVisionValues";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Features />
        <MissionVisionValues />
        <Gallery />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
