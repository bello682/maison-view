import HeroSection from "./pages/hero";
import PortfolioGallery from "./pages/PortfolioGallery";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-black text-brand-white">
      {/* Hero Section */}
      <HeroSection />
      {/* Portfolio Gallery Section */}
      <PortfolioGallery />
    </main>
  );
}
