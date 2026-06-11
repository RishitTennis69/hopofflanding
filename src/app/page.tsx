import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import FAQs from "@/components/FAQs";
import FooterCTA from "@/components/FooterCTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Pricing />
        <FAQs />
        <FooterCTA />
      </main>
    </div>
  );
}
