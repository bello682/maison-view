import HeroSection from "./pages/hero";
import MasonryGallery from "./pages/MasonryGallery";
import PortfolioGallery from "./pages/PortfolioGallery";
import AntraHeroSection from "./pages/AntraHeroSection";
import SplitHeroSection from "./pages/SplitHeroSection";
import ProcessMatrix from "./pages/ProcessMatrix";
import TestimonialSlider from "./pages/TestimonialSlider";
import BlogGrid from "./pages/BlogGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-black text-brand-white">
      {/* Hero Section */}
      <HeroSection />
      <SplitHeroSection />
      {/* Portfolio Gallery Section */}
      <PortfolioGallery />
      <MasonryGallery />
      <AntraHeroSection />
      <ProcessMatrix />
      <TestimonialSlider />
      <BlogGrid />
    </main>
  );
}
