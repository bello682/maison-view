// "use client";
// import { Reveal } from "../components/Reveal";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";

// export default function HeroSection() {
//   const containerRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end start"],
//   });

//   // Parallax scroll effect for hero image
//   const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
//   const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);

//   return (
//     <section
//       ref={containerRef}
//       className="relative min-h-screen flex flex-col justify-between px-8 py-16 overflow-hidden"
//     >
//       {/* Background Subtle Accent Lines */}
//       <div className="absolute inset-0 grid grid-cols-4 pointer-events-none opacity-10">
//         <div className="border-r border-brand-white"></div>
//         <div className="border-r border-brand-white"></div>
//         <div className="border-r border-brand-white"></div>
//       </div>

//       <motion.div style={{ y: textY }} className="z-10 mt-20">
//         <Reveal direction="down">
//           <p className="text-brand-accent tracking-[0.3em] text-sm uppercase mb-4">
//             Architectural Studio & Interior Design
//           </p>
//         </Reveal>
//         <Reveal direction="left" delay={0.2}>
//           <h1 className="text-6xl md:text-8xl font-light tracking-tight text-brand-white max-w-5xl leading-none">
//             FORM, SPACE &{" "}
//             <span className="text-brand-accent italic font-serif">
//               STRUCTURE.
//             </span>
//           </h1>
//         </Reveal>
//       </motion.div>

//       {/* Hero Showcase Image with Parallax */}
//       <div className="relative h-[60vh] w-full mt-12 overflow-hidden border border-brand-white/10">
//         <motion.img
//           style={{ scale: imageScale }}
//           src="/hero-architectural-render.jpg"
//           alt="Modern Minimalist Architecture Exterior"
//           className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
//         />
//       </div>
//     </section>
//   );
// }
"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  AnimatePresence,
} from "framer-motion";
import {
  Compass,
  Layers,
  ArrowDown,
  Eye,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

// Architectural Concepts & Texts Data
const HERO_CONCEPTS = [
  {
    tagline: "FORM & SPACE",
    highlight: "STRUCTURAL MASTERY",
    desc: "Designing spatial experiences where raw structural geometry meets monochrome elegance. Specialized in residential high-rises and alpine sanctuaries.",
  },
  {
    tagline: "LIGHT & SHADOW",
    highlight: "SPATIAL HARMONY",
    desc: "Manipulating natural illumination through cantilevered voids, double-height troffers, and low-E architectural glass paneling.",
  },
  {
    tagline: "MATERIALS & CAD",
    highlight: "MINIMALIST GEOMETRY",
    desc: "Pairing raw basalt stone with charred cedar (Shou Sugi Ban) and laser-cut steel trusses engineered to withstand extreme environmental vectors.",
  },
  {
    tagline: "VISION & CONTEXT",
    highlight: "MONOLITHIC FORM",
    desc: "Blending brutalist concrete profiles seamlessly into dramatic natural landscapes across European and Asian topographies.",
  },
];

// Architectural Showcase Renders & Blueprints
const HERO_SLIDES = [
  {
    id: "slide-1",
    title: "Villa Monolith",
    render:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop",
    blueprint:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: "slide-2",
    title: "Aether Lounge",
    render:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop",
    blueprint:
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: "slide-3",
    title: "Obsidian Residence",
    render:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
    blueprint:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2000&auto=format&fit=crop",
  },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<"render" | "blueprint">(
    "render",
  );
  const [currentConceptIndex, setCurrentConceptIndex] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Smooth Scroll Trigger for "Scroll to Explore"
  const handleScrollToNext = () => {
    if (containerRef.current) {
      const nextPosition = containerRef.current.offsetHeight * 0.95;
      window.scrollTo({
        top: nextPosition,
        behavior: "smooth",
      });
    }
  };

  // Auto-rotating timer for slides and concept titles
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentConceptIndex((prev) => (prev + 1) % HERO_CONCEPTS.length);
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Mouse Tracking for CAD Crosshair Coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [coords, setCoords] = useState({ x: "00.00", y: "00.00" });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    setCoords({
      x: ((x / rect.width) * 100).toFixed(2),
      y: ((y / rect.height) * 100).toFixed(2),
    });
  };

  // Scroll Progress Hooks
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Parallax Transformations
  const heroImageScale = useTransform(smoothProgress, [0, 1], [1, 1.25]);
  const heroTextY = useTransform(smoothProgress, [0, 1], [0, 200]);
  const textOpacity = useTransform(smoothProgress, [0, 0.6], [1, 0]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.8], [0.3, 0.9]);

  const activeConcept = HERO_CONCEPTS[currentConceptIndex];
  const activeSlide = HERO_SLIDES[currentSlideIndex];

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[120vh] w-full bg-brand-black text-brand-white overflow-hidden select-none"
    >
      {/* 1. ARCHITECTURAL DRAFTING GRID OVERLAY */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-20 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* 2. DYNAMIC CAD COORDINATES HUD */}
      <div className="absolute top-8 right-8 z-30 hidden md:flex items-center gap-6 font-mono text-[10px] tracking-widest text-brand-white/40 uppercase bg-brand-black/60 backdrop-blur-md px-4 py-2 border border-brand-white/10">
        <div className="flex items-center gap-2">
          <Compass
            className="w-3 h-3 text-brand-accent animate-spin"
            style={{ animationDuration: "12s" }}
          />
          <span>LAT: 47.3769° N</span>
        </div>
        <span>•</span>
        <div>
          <span>X: {coords.x}</span> | <span>Y: {coords.y}</span>
        </div>
        <span>•</span>
        <span className="text-brand-accent">CAD REALTIME</span>
      </div>

      {/* 3. HERO CONTENT WRAPPER */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20 flex flex-col justify-between min-h-screen">
        {/* Top Studio Meta Badge */}
        <motion.div
          style={{ y: heroTextY, opacity: textOpacity }}
          className="flex flex-col md:flex-row md:items-center justify-between border-b border-brand-white/10 pb-6 gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-white/80">
              Maison View // Architectural Studio
            </span>
          </div>
          <p className="font-mono text-xs text-brand-white/50 tracking-wider">
            CONCEPT 0{currentConceptIndex + 1} / 0{HERO_CONCEPTS.length} • 3D
            RENDERS & CAD
          </p>
        </motion.div>

        {/* Dynamic Concept Headline with AnimatePresence */}
        <motion.div
          style={{ y: heroTextY, opacity: textOpacity }}
          //   className="my-auto py-12 min-h-[220px] flex flex-col justify-center"
          className="my-auto py-8 min-h-[280px] flex flex-col justify-center"
        >
          {/* Tagline Line 1 */}
          <div className="overflow-hidden mb-2">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-extralight tracking-tighter uppercase">
              {activeConcept.tagline}
            </h1>
          </div>

          {/* Rotating Highlight Line 2 */}
          {/* <div className="overflow-hidden h-[1.2em]"> */}
          <div className="overflow-hidden pt-1 pb-2">
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeConcept.highlight}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl md:text-8xl font-light tracking-tighter uppercase text-brand-accent italic font-serif"
              >
                {activeConcept.highlight}
              </motion.h1>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom Hero Bar with Narrative and Controls */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-t border-brand-white/10 pt-8"
        >
          {/* Narrative Text Switcher */}
          <div className="max-w-md min-h-[70px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeConcept.desc}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-sm text-brand-white/70 leading-relaxed font-light"
              >
                {activeConcept.desc}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Controls: Slideshow Nav & View Switcher */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Slide Manual Nav & Play/Pause */}
            <div className="flex items-center gap-1 bg-brand-subtle p-1.5 border border-brand-white/15 rounded-sm">
              <button
                onClick={() =>
                  setCurrentSlideIndex(
                    (prev) =>
                      (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
                  )
                }
                className="p-2 text-brand-white/60 hover:text-brand-white transition-colors"
                title="Previous Project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 text-brand-white/60 hover:text-brand-white transition-colors"
                title={isPlaying ? "Pause Rotation" : "Play Rotation"}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                onClick={() =>
                  setCurrentSlideIndex(
                    (prev) => (prev + 1) % HERO_SLIDES.length,
                  )
                }
                className="p-2 text-brand-white/60 hover:text-brand-white transition-colors"
                title="Next Project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Viewport Render vs. Blueprint Switcher */}
            <div className="flex items-center gap-1 bg-brand-subtle p-1.5 border border-brand-white/15 rounded-sm">
              <button
                onClick={() => setActiveView("render")}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-widest uppercase transition-all duration-300 ${
                  activeView === "render"
                    ? "bg-brand-white text-brand-black font-semibold shadow-lg"
                    : "text-brand-white/60 hover:text-brand-white"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                HD Render
              </button>
              <button
                onClick={() => setActiveView("blueprint")}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-widest uppercase transition-all duration-300 ${
                  activeView === "blueprint"
                    ? "bg-brand-white text-brand-black font-semibold shadow-lg"
                    : "text-brand-white/60 hover:text-brand-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                CAD Blueprint
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. PARALLAX HERO VIEWPORT WITH CHANGING SLIDES */}
      <div className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden border-y border-brand-white/10 bg-brand-subtle">
        <motion.div
          style={{ scale: heroImageScale }}
          className="relative w-full h-full"
        >
          <AnimatePresence mode="wait">
            {activeView === "render" ? (
              <motion.img
                key={`render-${activeSlide.id}`}
                src={activeSlide.render}
                alt={activeSlide.title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-1000"
              />
            ) : (
              <motion.img
                key={`blueprint-${activeSlide.id}`}
                src={activeSlide.blueprint}
                alt={`${activeSlide.title} Blueprint`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full object-cover invert contrast-200 hue-rotate-180 opacity-90"
              />
            )}
          </AnimatePresence>

          {/* Active Project Title Badge */}
          <div className="absolute top-6 left-6 z-20 bg-brand-black/80 backdrop-blur-md px-4 py-2 border border-brand-white/10 font-mono text-xs uppercase tracking-widest text-brand-white/90">
            {activeSlide.title} • {activeView.toUpperCase()}
          </div>

          {/* Dynamic Scroll Vignette Overlay */}
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="absolute inset-0 bg-brand-black pointer-events-none"
          />
        </motion.div>

        {/* FUNCTIONAL SCROLL TO EXPLORE BUTTON */}
        <button
          onClick={handleScrollToNext}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-brand-white/60 hover:text-brand-accent transition-colors group cursor-pointer"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase group-hover:tracking-[0.4em] transition-all">
            Scroll To Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-brand-accent" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
