import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FooterSection from "../components/FooterSection";
import dynamic from "next/dynamic";
import ScrollProgress from "../components/ScrollProgress";

// Dynamic import for 3D model component to disable SSR
const ModelSection = dynamic(() => import("../components/ModelSection"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[60vh] md:h-screen flex items-center justify-center bg-[#f5f5f7] dark:bg-black text-black dark:text-white">
      Loading 3D Model...
    </div>
  ),
});

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <ModelSection />
      <FooterSection />
    </main>
  );
}

