import Header from "@/components/layout/Header";
import Approach from "@/features/approach/Approach";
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
      </main>
    </>
  );
}
