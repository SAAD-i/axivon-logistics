import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ResourceCenter from "@/components/ResourceCenter";
import LatestContent from "@/components/LatestContent";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ResourceCenter />
        <LatestContent />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
