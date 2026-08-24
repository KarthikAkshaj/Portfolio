import { useState } from "react";
import { motion } from "motion/react";
import { Search, Layers, Sparkles, X } from "lucide-react";
import { stackItems, categories, type StackCategory } from "../../data/stack";
import StackItem from "./StackItem";
import ScrollFloat from "../ui/ScrollFloat";

export default function StackSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | StackCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = stackItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="stack" className="py-24 md:py-32 px-6 bg-bg-primary relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border/60">
          <div>
            <div className="flex items-center gap-2 text-accent text-xs font-mono mb-2 uppercase tracking-wider">
              <Layers size={14} />
              <span>Tooling & Ecosystem</span>
            </div>
            <ScrollFloat className="font-mono text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary">
              Tech Stack
            </ScrollFloat>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="text-text-secondary mt-3 max-w-lg leading-relaxed text-sm md:text-base"
            >
              Technologies and tools I work with regularly to build scalable backends, responsive interfaces, and distributed systems.
            </motion.p>
          </div>

          {/* Quick Stat Pill */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-bg-card border border-border text-xs font-mono text-text-muted self-start md:self-auto">
            <Sparkles size={14} className="text-accent" />
            <span>{stackItems.length} Technologies Mastered</span>
          </div>
        </div>

        {/* Controls: Category Filter Tabs + Search */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-bg-card border border-border">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-150 ${
                selectedCategory === "All"
                  ? "bg-accent text-white font-semibold shadow-md shadow-accent/20"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              All ({stackItems.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-150 ${
                  selectedCategory === cat
                    ? "bg-accent text-white font-semibold shadow-md shadow-accent/20"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative max-w-xs w-full">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stack..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-bg-card border border-border focus:border-accent text-xs font-mono text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary p-0.5"
                aria-label="Clear search"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Stack Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center text-sm font-mono text-text-muted">
            No technologies found matching "{searchQuery}".
          </div>
        ) : (
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 mt-8"
          >
            {filteredItems.map((item) => (
              <StackItem key={item.name} item={item} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
