"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Grid,
  Sliders,
} from "lucide-react";

// Easily edit or swap images here!
const GALLERY_IMAGES = [
  {
    id: "g1",
    title: "Minimalist Atrium Void",
    category: "Interior Space",
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: "g2",
    title: "Brutalist Concrete Horizon",
    category: "Exterior Design",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    colSpan: "col-span-1",
  },
  {
    id: "g3",
    title: "Monochrome Gallery Kitchen",
    category: "Interior",
    url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop",
    colSpan: "col-span-1",
  },
  {
    id: "g4",
    title: "Cantilever Alpine Retreat",
    category: "Architectural Structure",
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: "g5",
    title: "Basalt Stone Lounge",
    category: "Lighting & Materials",
    url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop",
    colSpan: "col-span-1",
  },
  {
    id: "g6",
    title: "Zen Courtyard Glass Wall",
    category: "Exterior",
    url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop",
    colSpan: "col-span-1",
  },
];

export default function MasonryGallery() {
  const [selectedImage, setSelectedImage] = useState<
    (typeof GALLERY_IMAGES)[0] | null
  >(null);
  const [activeTab, setActiveTab] = useState<"grid" | "carousel">("grid");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance for carousel mode
  useEffect(() => {
    if (activeTab !== "carousel" || !isAutoPlaying) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeTab, isAutoPlaying]);

  return (
    <section className="relative py-32 px-6 md:px-16 bg-brand-black overflow-hidden select-none">
      {/* 1. GIANT WATERMARK TEXT LIKE IN THE REFERENCE IMAGE */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03] overflow-hidden z-0">
        <span className="text-[18vw] font-bold tracking-tighter uppercase font-mono text-brand-white leading-none block">
          GALLERY
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-brand-white/10 pb-8">
          <div>
            <span className="text-brand-accent font-mono text-xs uppercase tracking-[0.3em] block mb-2">
              // Visual Index
            </span>
            <h2 className="text-4xl md:text-6xl font-extralight text-brand-white uppercase tracking-tight">
              SPATIAL{" "}
              <span className="text-brand-accent font-serif italic">
                COLLECTION
              </span>
            </h2>
          </div>

          {/* Mode Switcher: Grid vs Infinite Carousel */}
          <div className="flex items-center gap-2 bg-brand-subtle p-1.5 border border-brand-white/10 rounded-sm">
            <button
              onClick={() => setActiveTab("grid")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-widest uppercase transition-all ${
                activeTab === "grid"
                  ? "bg-brand-white text-brand-black font-semibold"
                  : "text-brand-white/60 hover:text-brand-white"
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              Grid View
            </button>
            <button
              onClick={() => setActiveTab("carousel")}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-widest uppercase transition-all ${
                activeTab === "carousel"
                  ? "bg-brand-white text-brand-black font-semibold"
                  : "text-brand-white/60 hover:text-brand-white"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              Carousel
            </button>
          </div>
        </div>

        {/* MODE 1: STAGGERED ARCHITECTURAL MASONRY GRID */}
        {activeTab === "grid" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {GALLERY_IMAGES.map((img) => (
              <motion.div
                key={img.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedImage(img)}
                className={`group relative h-80 md:h-96 ${img.colSpan} bg-brand-subtle border border-brand-white/10 overflow-hidden cursor-pointer rounded-sm`}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />

                {/* Floating Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between z-10">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-brand-accent block mb-1">
                      {img.category}
                    </span>
                    <h3 className="text-lg font-light text-brand-white tracking-wide">
                      {img.title}
                    </h3>
                  </div>
                  <div className="bg-brand-white/10 backdrop-blur-md p-2 text-brand-white group-hover:bg-brand-accent group-hover:text-brand-black transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* MODE 2: AUTO-PLAYING HORIZONTAL CAROUSEL */}
        {activeTab === "carousel" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col items-center"
          >
            <div className="relative w-full h-[60vh] md:h-[70vh] bg-brand-subtle border border-brand-white/10 overflow-hidden rounded-sm">
              <AnimatePresence mode="wait">
                <motion.img
                  key={GALLERY_IMAGES[carouselIndex].id}
                  src={GALLERY_IMAGES[carouselIndex].url}
                  alt={GALLERY_IMAGES[carouselIndex].title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                />
              </AnimatePresence>

              {/* Overlay Meta */}
              <div className="absolute bottom-8 left-8 z-10 bg-brand-black/80 backdrop-blur-md px-6 py-4 border border-brand-white/10 max-w-md">
                <span className="text-xs font-mono text-brand-accent tracking-widest uppercase block mb-1">
                  0{carouselIndex + 1} / 0{GALLERY_IMAGES.length} •{" "}
                  {GALLERY_IMAGES[carouselIndex].category}
                </span>
                <h3 className="text-2xl font-light text-brand-white">
                  {GALLERY_IMAGES[carouselIndex].title}
                </h3>
              </div>
            </div>

            {/* Carousel Navigation Controls */}
            <div className="flex items-center gap-6 mt-8">
              <button
                onClick={() =>
                  setCarouselIndex(
                    (prev) =>
                      (prev - 1 + GALLERY_IMAGES.length) %
                      GALLERY_IMAGES.length,
                  )
                }
                className="p-3 bg-brand-subtle border border-brand-white/10 text-brand-white hover:text-brand-accent transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="flex items-center gap-2 px-4 py-3 bg-brand-subtle border border-brand-white/10 font-mono text-xs tracking-widest uppercase text-brand-white hover:text-brand-accent transition-colors"
              >
                {isAutoPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                {isAutoPlaying ? "Pause Auto-Slide" : "Play Auto-Slide"}
              </button>

              <button
                onClick={() =>
                  setCarouselIndex((prev) => (prev + 1) % GALLERY_IMAGES.length)
                }
                className="p-3 bg-brand-subtle border border-brand-white/10 text-brand-white hover:text-brand-accent transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* FULL-SCREEN HD LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 bg-brand-black/95 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full max-h-[90vh] bg-brand-subtle border border-brand-white/20 rounded-sm overflow-hidden shadow-2xl flex flex-col"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 z-20 bg-brand-black/80 p-3 border border-brand-white/20 text-brand-white hover:text-brand-accent transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative flex-grow min-h-[60vh]">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover max-h-[75vh]"
                />
              </div>

              <div className="p-6 bg-brand-black border-t border-brand-white/10 flex items-center justify-between font-mono text-xs">
                <div>
                  <span className="text-brand-accent tracking-widest uppercase block mb-1">
                    {selectedImage.category}
                  </span>
                  <h4 className="text-lg text-brand-white font-sans font-light">
                    {selectedImage.title}
                  </h4>
                </div>
                <span className="text-brand-white/40 uppercase">
                  Maison View High-Resolution Archive
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
