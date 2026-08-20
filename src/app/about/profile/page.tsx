import AboutHero from "@/components/about/AboutHero";
import CompanyProfile from "@/components/about/CompanyProfile";
import VisionMissionValues from "@/components/about/VisionMissionValues";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function ProfilePage() {
  return (
    <>
      <Navbar />

      <main>
        <AboutHero />
        <CompanyProfile />
        <VisionMissionValues />
      </main>

      <Footer />
    </>
  );
}