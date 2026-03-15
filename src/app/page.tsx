import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FooterSection from "../components/FooterSection";
import DynamicModel from "../components/DynamicModel";
import ScrollProgress from "../components/ScrollProgress";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <DynamicModel />
      <FooterSection />
    </main>
  );
}
