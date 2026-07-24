"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_ITEMS, PortfolioItem } from "../data/portfolioData";
import {
  Layers,
  Maximize2,
  X,
  Compass,
  Calendar,
  MapPin,
  Eye,
} from "lucide-react";

type FilterCategory = "all" | "interior" | "exterior" | "blueprint";

export default function PortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [showBlueprintView, setShowBlueprintView] = useState(false);

  const filteredItems = PORTFOLIO_ITEMS.filter((item) => {
    if (activeFilter === "all") return true;
    return item.category === activeFilter;
  });

  const filterTabs: { id: FilterCategory; label: string }[] = [
    { id: "all", label: "All Projects" },
    { id: "exterior", label: "Exterior Designs" },
    { id: "interior", label: "Interior Spaces" },
    { id: "blueprint", label: "Drawing Plans & CAD" },
  ];

  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-brand-white/10 pb-8">
        <div>
          <span className="text-brand-accent tracking-[0.3em] text-xs uppercase font-mono block mb-3">
            // Selected Works
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-brand-white tracking-tight">
            PORTFOLIO{" "}
            <span className="text-brand-accent font-serif italic">&</span> PLANS
          </h2>
        </div>
        <p className="text-brand-white/60 max-w-md text-sm leading-relaxed">
          Explore architectural concepts spanning ultra-HD renders, spatial
          interior studies, and precise execution drawings.
        </p>
      </div>

      {/* Filter Tabs with Sliding Active Indicator */}
      <div className="flex flex-wrap items-center gap-3 mb-12 border-b border-brand-white/10 pb-4">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`relative px-5 py-2.5 text-xs tracking-widest uppercase font-mono transition-colors duration-300 ${
                isActive
                  ? "text-brand-black font-semibold"
                  : "text-brand-white/60 hover:text-brand-white"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeFilterBadge"
                  className="absolute inset-0 bg-brand-white rounded-sm -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Animated Grid of Projects */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative bg-brand-subtle border border-brand-white/10 overflow-hidden rounded-sm flex flex-col justify-between"
            >
              {/* Image Container with Hover Zoom & Overlay */}
              <div
                className="relative h-80 w-full overflow-hidden cursor-pointer"
                onClick={() => {
                  setSelectedItem(item);
                  setShowBlueprintView(item.category === "blueprint");
                }}
              >
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0"
                />

                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 bg-brand-black/80 backdrop-blur-md px-3 py-1 border border-brand-white/10 text-[10px] font-mono tracking-widest uppercase text-brand-white/80">
                  {item.category}
                </div>

                {/* Expand Icon Hover Trigger */}
                <div className="absolute top-4 right-4 bg-brand-accent/90 text-brand-black p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Card Meta Info */}
              <div className="p-6 border-t border-brand-white/10 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center justify-between text-xs text-brand-white/50 font-mono mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-accent" />{" "}
                      {item.location}
                    </span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="text-xl font-light text-brand-white tracking-wide group-hover:text-brand-accent transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-white/60 mt-1 line-clamp-2 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSelectedItem(item);
                    setShowBlueprintView(item.category === "blueprint");
                  }}
                  className="mt-6 flex items-center justify-between text-xs font-mono tracking-widest uppercase text-brand-white/80 border-t border-brand-white/5 pt-4 group-hover:text-brand-white transition-colors"
                >
                  <span>Inspect Details</span>
                  <Eye className="w-4 h-4 text-brand-accent group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* High-Definition Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-brand-black/95 backdrop-blur-xl"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brand-subtle border border-brand-white/20 w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-0 relative shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 z-20 bg-brand-black/80 text-brand-white hover:text-brand-accent p-3 border border-brand-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Left Column: Image Viewer */}
              <div className="lg:col-span-7 bg-brand-black relative min-h-[350px] lg:min-h-[550px] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-brand-white/10">
                <img
                  src={
                    showBlueprintView && selectedItem.blueprintImage
                      ? selectedItem.blueprintImage
                      : selectedItem.coverImage
                  }
                  alt={selectedItem.title}
                  className="w-full h-full object-cover max-h-[600px]"
                />

                {/* View Switcher Toggle if Blueprint Exists */}
                {selectedItem.blueprintImage && (
                  <div className="absolute bottom-6 left-6 z-10 flex items-center gap-2 bg-brand-black/90 p-1.5 border border-brand-white/20">
                    <button
                      onClick={() => setShowBlueprintView(false)}
                      className={`px-3 py-1.5 text-[10px] font-mono tracking-widest uppercase transition-colors ${
                        !showBlueprintView
                          ? "bg-brand-white text-brand-black font-semibold"
                          : "text-brand-white/60"
                      }`}
                    >
                      3D Render
                    </button>
                    <button
                      onClick={() => setShowBlueprintView(true)}
                      className={`px-3 py-1.5 text-[10px] font-mono tracking-widest uppercase transition-colors ${
                        showBlueprintView
                          ? "bg-brand-white text-brand-black font-semibold"
                          : "text-brand-white/60"
                      }`}
                    >
                      CAD Blueprint
                    </button>
                  </div>
                )}
              </div>

              {/* Modal Right Column: Project Details */}
              <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono text-brand-accent mb-4">
                    <span className="uppercase tracking-widest">
                      // {selectedItem.category}
                    </span>
                    <span>•</span>
                    <span className="text-brand-white/60">
                      {selectedItem.year}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-light text-brand-white tracking-tight mb-2">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm font-mono text-brand-white/50 mb-6">
                    {selectedItem.subtitle}
                  </p>

                  <p className="text-sm text-brand-white/80 leading-relaxed font-light mb-8">
                    {selectedItem.description}
                  </p>

                  {/* Tech Specs Table */}
                  <div className="border-t border-brand-white/10 pt-6">
                    <h4 className="text-xs font-mono tracking-widest text-brand-white/40 uppercase mb-4">
                      Technical Specifications
                    </h4>
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex justify-between border-b border-brand-white/5 pb-2">
                        <span className="text-brand-white/50">Location</span>
                        <span className="text-brand-white">
                          {selectedItem.location}
                        </span>
                      </div>
                      {selectedItem.specs.map((spec, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between border-b border-brand-white/5 pb-2"
                        >
                          <span className="text-brand-white/50">
                            {spec.label}
                          </span>
                          <span className="text-brand-white">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-brand-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-white/40">
                    Maison View Studio Archive
                  </span>
                  <button className="bg-brand-white text-brand-black hover:bg-brand-accent font-mono text-xs tracking-widest uppercase px-6 py-3 transition-colors">
                    Request Full CAD
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
