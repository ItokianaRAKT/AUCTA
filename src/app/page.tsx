import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import About from "@/features/about/About";
import Approach from "@/features/approach/Approach";
import Contact from "@/features/contact/Contact";
import Domains from "@/features/domains/Domains";
import Hero from "@/features/hero/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Domains />
        <Approach />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
