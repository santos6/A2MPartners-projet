import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Differentiation } from "@/components/sections/Differentiation";
import { Method } from "@/components/sections/Method";
import { Proof } from "@/components/sections/Proof";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <About />
        <Services />
        <Differentiation />
        <Method />
        <Proof />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
