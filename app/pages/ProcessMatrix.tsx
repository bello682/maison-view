"use client";

import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "We begin by understanding your vision, space constraints, and functional goals, followed by site evaluation.",
    icon: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Design & Planning",
    description:
      "Our team creates detailed 3D spatial models and material specifications that reflect your requirements.",
    icon: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=400&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "With carefully selected master contractors, we execute every phase with structural precision.",
    icon: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=400&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "Project Handover",
    description:
      "Upon completion, we conduct a walkthrough to ensure every finish and fixture meets perfection.",
    icon: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=400&auto=format&fit=crop",
  },
];

export default function ProcessMatrix() {
  return (
    <section className="py-24 px-6 md:px-16 bg-[#fafafa] text-[#131415]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400 block mb-2">
            // How We Work
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase">
            Description{" "}
            <span className="text-[#D4A359] font-serif italic">
              Architecture
            </span>{" "}
            <br />
            Process For Exceptional Results.
          </h2>
        </div>

        {/* 4 Step Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="relative bg-white border border-gray-200 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow group"
            >
              <div>
                <div className="w-full h-32 rounded-lg overflow-hidden mb-6 bg-gray-100">
                  <img
                    src={step.icon}
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  <span className="text-[#D4A359] font-mono mr-1.5">
                    {step.number}.
                  </span>
                  {step.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              {/* Watermark Step Number */}
              <span className="text-5xl font-bold font-mono text-gray-100 absolute bottom-4 right-4 pointer-events-none select-none">
                {step.number}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
