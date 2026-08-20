import AboutPreview from "@/components/home/AboutPreview";
import FeatureCards from "@/components/home/FeatureCards";
import Hero from "@/components/home/Hero";
import LatestNews from "@/components/home/LatestNews";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <FeatureCards />
        <AboutPreview />
        <LatestNews />
      </main>

      <Footer />
    </>
  );
}