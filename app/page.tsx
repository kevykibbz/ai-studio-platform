import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import SecondaryFeature from "@/components/SecondaryFeature";
import Discover from "@/components/Discover";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050510] text-white selection:bg-indigo-500 selection:text-white">
      <Navbar />
      
      <main className="transition-all duration-500 ease-in-out">
        <Hero />
        <Features />
        <HowItWorks />
        <SecondaryFeature />
        <Discover />
        <Footer />
      </main>
    </div>
  );
}
