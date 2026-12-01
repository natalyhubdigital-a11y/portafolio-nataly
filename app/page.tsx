import { About } from "@/components/about";
import { Cases } from "@/components/cases";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Process } from "@/components/process";
import { RadarTeaser } from "@/components/radar-teaser";
import { Services } from "@/components/services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <RadarTeaser />
        <Marquee />
        <Services />
        <Process />
        <Cases />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
