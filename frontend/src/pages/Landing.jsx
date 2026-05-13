import { useEffect } from "react";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Collection from "@/components/site/Collection";
import Mint from "@/components/site/Mint";
import Roadmap from "@/components/site/Roadmap";
import Team from "@/components/site/Team";
import FAQ from "@/components/site/FAQ";
import Footer from "@/components/site/Footer";
import Petals from "@/components/site/Petals";

export default function Landing() {
  useEffect(() => {
    document.title = "KAGE NEKO — Shadow Clan NFT";
  }, []);

  return (
    <main className="relative min-h-screen bg-[#050208] text-[#F9F6F0] overflow-x-hidden" data-testid="landing-page">
      <Petals />
      <Navbar />
      <Hero />
      <About />
      <Collection />
      <Mint />
      <Roadmap />
      <Team />
      <FAQ />
      <Footer />
    </main>
  );
}
