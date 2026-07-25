"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    rating: 5,
    count: "2,680 reviews",
    quote:
      "I absolutely love my new modern living room! The clean lines, neutral tones, and minimalist interior create such a calming & stylish atmosphere. Highly recommend their modern interior services!",
    name: "Morgan Dufresne",
    role: "Property Owner",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    rating: 5,
    count: "1,940 reviews",
    quote:
      "From concept to reality, the team turned my alpine sanctuary into a living art piece. The double-height glass panels and raw stone finishes exceeded all our expectations.",
    name: "Evelyn Vance",
    role: "Villa Owner",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const active = REVIEWS[index];

  return (
    <section className="py-24 px-6 md:px-16 bg-[#18191b] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#D4A359] block mb-2">
            // Our Clients Say
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase">
            Here's What{" "}
            <span className="text-[#D4A359] font-serif italic">Warm Words</span>{" "}
            <br />
            Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#212225] border border-white/10 p-8 md:p-12 rounded-2xl relative">
          {/* Left Project Image */}
          <div className="lg:col-span-5 h-[320px] md:h-[400px] rounded-xl overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Right Quote Content */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* Rating Badge */}
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-white font-mono">
                    4.80
                  </span>
                  <div className="flex text-[#D4A359]">
                    {[...Array(active.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-white/40 font-mono">
                    ({active.count})
                  </span>
                </div>

                <Quote className="w-10 h-10 text-[#D4A359]/30" />

                <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light italic font-serif">
                  "{active.quote}"
                </p>

                {/* Author Details */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <img
                    src={active.avatar}
                    alt={active.name}
                    className="w-12 h-12 rounded-full object-cover border border-[#D4A359]"
                  />
                  <div>
                    <h4 className="text-sm font-medium text-white">
                      {active.name}
                    </h4>
                    <span className="text-xs text-white/50">{active.role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav Arrows */}
            <div className="flex items-center gap-3 self-end">
              <button
                onClick={() =>
                  setIndex(
                    (prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length,
                  )
                }
                className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-[#D4A359] text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIndex((prev) => (prev + 1) % REVIEWS.length)}
                className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-[#D4A359] text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
