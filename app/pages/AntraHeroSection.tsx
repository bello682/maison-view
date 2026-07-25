"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";

// Easily edit or swap hero content & images here!
const HERO_SLIDES = [
  {
    id: 1,
    badge: "FAST AND RELIABLE",
    titleLine1: "The Art of Stunning",
    titleLine2: "Interior Design",
    description:
      "Whether it's your home, office, or a commercial project, we are always dedicated to bringing your vision to life.",
    statNumber: "260+",
    statText: "Successful Projects and Counting",
    specs: ["Tech Specifications", "Design Project", "3D Visualization"],
    mainImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
    smallImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    badge: "MODERN ARCHITECTURE",
    titleLine1: "Creating Elevating",
    titleLine2: "Living Spaces",
    description:
      "Crafting bespoke environments where contemporary structural geometry meets functional elegance.",
    statNumber: "190+",
    statText: "Completed Luxury Residencies",
    specs: ["CAD Planning", "Material Sourcing", "Structural Engineering"],
    mainImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    smallImage:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop",
  },
];

export default function AntraHeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentIndex];

  return (
    <section className="relative min-h-screen bg-[#131415] text-white pt-28 pb-16 px-6 md:px-12 flex flex-col justify-between overflow-hidden">
      {/* Background Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto relative z-10">
        {/* LEFT COLUMN: HERO TEXT CONTENT */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${slide.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              {/* Top Pill Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full w-max">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A359]" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-white/70">
                  {slide.badge}
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]">
                {slide.titleLine1}{" "}
                <span className="text-[#D4A359] font-serif italic block font-normal">
                  {slide.titleLine2}
                </span>
              </h1>

              {/* Description Paragraph */}
              <p className="text-sm md:text-base text-white/60 max-w-lg leading-relaxed font-light">
                {slide.description}
              </p>

              {/* Action Button */}
              <div className="pt-2">
                <button className="group inline-flex items-center gap-3 bg-[#D4A359] text-black font-medium text-sm px-6 py-3.5 rounded-sm hover:bg-white transition-all duration-300">
                  <span>Take Counsel</span>
                  <div className="p-1 bg-black/10 rounded-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    <ArrowUpRight className="w-4 h-4 text-black" />
                  </div>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: HERO VISUAL STACK */}
        <div className="lg:col-span-6 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`visual-${slide.id}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.7 }}
              className="relative rounded-2xl overflow-hidden bg-white/5 p-3 border border-white/10"
            >
              {/* Main Hero Showcase Image */}
              <div className="relative h-[380px] sm:h-[480px] w-full rounded-xl overflow-hidden">
                <img
                  src={slide.mainImage}
                  alt={slide.titleLine1}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Floating Stat Card (Top Right Overlay) */}
              <div className="absolute top-6 right-6 max-w-[240px] bg-[#1a1b1c]/90 backdrop-blur-md p-5 rounded-xl border border-white/10 shadow-2xl">
                <div className="text-3xl font-light text-white mb-1 font-serif">
                  {slide.statNumber}
                </div>
                <p className="text-xs text-white/60 leading-snug mb-3">
                  {slide.statText}
                </p>
                <div className="border-t border-white/10 pt-3 flex flex-col gap-1.5">
                  {slide.specs.map((spec, i) => (
                    <span
                      key={i}
                      className="text-[10px] text-white/40 uppercase tracking-wider block"
                    >
                      • {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Floating Inset Picture (Bottom Right Overlay) */}
              <div className="absolute bottom-6 right-6 w-32 h-24 sm:w-40 sm:h-28 rounded-lg overflow-hidden border-2 border-[#131415] shadow-xl">
                <img
                  src={slide.smallImage}
                  alt="Detail Inset"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* BOTTOM CENTER: SCROLL DOWN INDICATOR */}
      <div className="flex justify-center pt-8 relative z-10">
        <button
          onClick={() =>
            window.scrollBy({
              top: window.innerHeight * 0.8,
              behavior: "smooth",
            })
          }
          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-[#D4A359] transition-all group cursor-pointer"
        >
          <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
}
