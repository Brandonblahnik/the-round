import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Mission from "@/components/Mission";
import Founder from "@/components/Founder";
import Benefits from "@/components/Benefits";
import ForYou from "@/components/ForYou";
import FoundingMember from "@/components/FoundingMember";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Mission />
        <Founder />
        <Benefits />
        <ForYou />
        <FoundingMember />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
