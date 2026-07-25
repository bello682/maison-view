"use client";

import { motion } from "framer-motion";

const ARTICLES = [
  {
    id: 1,
    category: "Residences",
    date: "May 28, 2026",
    title: "Four Ways For Creating Extra Space In Small Homes",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    category: "Interior",
    date: "May 25, 2026",
    title: "Timeless Furniture Pieces Every Home Needs",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "Tips & Ideas",
    date: "May 20, 2026",
    title: "How Does One Go About Buying Furniture?",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop",
  },
];

export default function BlogGrid() {
  return (
    <section className="py-24 px-6 md:px-16 bg-[#ffffff] text-[#131415]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400 block mb-2">
            // Straight From The Newsroom
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase">
            Take A Look At{" "}
            <span className="text-[#D4A359] font-serif italic">Our Latest</span>{" "}
            <br />
            Blog & Articles.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative h-64 rounded-xl overflow-hidden mb-4 bg-gray-100">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-[#D4A359] text-black text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-sm">
                  {article.category}
                </span>
              </div>
              <span className="text-xs font-mono text-gray-400 mb-2">
                {article.date}
              </span>
              <h3 className="text-lg font-medium text-gray-900 group-hover:text-[#D4A359] transition-colors line-clamp-2">
                {article.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
