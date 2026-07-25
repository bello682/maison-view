"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";

// Easily swap your 3D interior/architectural renders and content here!
const HERO_SHOWCASES = [
  {
    id: "sc-1",
    tagline: "MODERN INTERIOR",
    title: "NEO DESIGNS & LUXURY LIVING",
    description:
      "Crafting elegant, modern interior spaces with premium sofa craftsmanship, organic plant styling, and ambient architectural wall paneling.",
    ctaText: "EXPLORE COLLECTION",
    accentColor: "#FF8A65", // Coral / Peach
    mainImage:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1600&auto=format&fit=crop", // Modern Gray Sofa Living Room
  },
  {
    id: "sc-2",
    tagline: "SPATIAL ELEGANCE",
    title: "MINIMALIST STUDIO & FURNITURE",
    description:
      "Architectural spatial arrangement balancing clean concrete hues with warm wood accents and bespoke layout concepts.",
    ctaText: "VIEW CATALOGUE",
    accentColor: "#FF8A65",
    mainImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function SplitHeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate dynamic slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SHOWCASES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const active = HERO_SHOWCASES[currentIndex];

  return (
    <section className="relative w-full bg-[#f4f5f7] py-16 px-4 sm:px-8 md:px-12 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* MAIN HERO CONTAINER WITH SPLIT DARK CARD OVERLAY */}
        <div className="relative min-h-[550px] lg:min-h-[620px] rounded-xl overflow-hidden bg-white shadow-xl border border-gray-100 flex flex-col lg:flex-row items-stretch">
          {/* 1. LEFT DARK FLOATING CONTENT PANEL */}
          <div className="relative z-20 lg:w-[38%] bg-[#2d3238] text-white p-8 sm:p-12 flex flex-col justify-between shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col justify-between h-full space-y-8"
              >
                {/* Top Category Badge */}
                <div>
                  <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-gray-400 block mb-3">
                    {active.tagline}
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight uppercase leading-[1.15] text-white font-sans">
                    {active.title}
                  </h2>
                  <div className="w-12 h-0.5 bg-[#FF8A65] my-6" />
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                    {active.description}
                  </p>
                </div>

                {/* Bottom CTA & Controls */}
                <div className="pt-6 border-t border-gray-700/60 flex flex-col gap-6">
                  <button className="inline-flex items-center justify-between w-full bg-[#FF8A65] hover:bg-[#f17852] text-white font-semibold text-xs tracking-wider uppercase px-6 py-4 rounded-md shadow-lg transition-all transform hover:-translate-y-0.5">
                    <span>{active.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Manual Slide Switcher Controls */}
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 pt-2">
                    <span>
                      0{currentIndex + 1} / 0{HERO_SHOWCASES.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setCurrentIndex(
                            (prev) =>
                              (prev - 1 + HERO_SHOWCASES.length) %
                              HERO_SHOWCASES.length,
                          )
                        }
                        className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          setCurrentIndex(
                            (prev) => (prev + 1) % HERO_SHOWCASES.length,
                          )
                        }
                        className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 2. RIGHT 3D INTERIOR / ARCHITECTURAL RENDER STAGE */}
          <div className="relative lg:w-[62%] min-h-[350px] lg:min-h-full bg-gray-100 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.id}
                src={active.mainImage}
                alt={active.title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full h-full object-cover object-center"
              />
            </AnimatePresence>

            {/* Subtle Vignette Overlay for Depth */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#2d3238]/40 via-transparent to-transparent pointer-events-none" />

            {/* Floating Action Pill on Bottom Right of Render */}
            <div className="absolute bottom-6 right-6 hidden sm:flex items-center gap-2 bg-[#FF8A65] text-white px-5 py-2.5 rounded-full shadow-xl font-medium text-xs tracking-wide cursor-pointer hover:bg-[#f17852] transition-all">
              <Layers className="w-4 h-4" />
              <span>3D INTERACTIVE VIEW</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
