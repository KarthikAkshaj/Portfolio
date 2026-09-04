import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code2, Sparkles, Layers } from "lucide-react";
import { projects } from "../../data/projects";
import ProjectBento from "./ProjectBento";
import ScrollFloat from "../ui/ScrollFloat";

type CategoryFilter = "all" | "fullstack" | "systems";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  const fullstackCount = projects.filter((p) => p.category === "fullstack").length;
  const systemsCount = projects.filter((p) => p.category === "systems").length;

  return (
    <section id="projects" className="py-24 md:py-32 px-6 bg-bg-primary relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border/60">
          <div>
            <div className="flex items-center gap-2 text-accent text-xs font-mono mb-2 uppercase tracking-wider">
              <Code2 size={14} />
              <span>Selected Work & Engineering Artifacts</span>
            </div>
            <ScrollFloat className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight">
              Featured Projects
            </ScrollFloat>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="text-text-secondary mt-3 max-w-lg leading-relaxed text-sm md:text-base"
            >
              Full-stack platforms, visual workflow engines, and intelligent sensor systems — designed with tactile interactive previews and real-world architectures.
            </motion.p>
          </div>

          {/* Filter Navigation Pills with Smooth Sliding Spring Indicator */}
          <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-bg-card/90 backdrop-blur-xl border border-border self-start md:self-auto shadow-sm">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`relative px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors duration-200 cursor-pointer ${
                filter === "all" ? "text-white font-semibold" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {filter === "all" && (
                <motion.div
                  layoutId="activeFilterPill"
                  className="absolute inset-0 bg-accent rounded-xl shadow-md shadow-accent/25"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Layers size={12} />
                <span>All ({projects.length})</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setFilter("fullstack")}
              className={`relative px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors duration-200 cursor-pointer ${
                filter === "fullstack" ? "text-white font-semibold" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {filter === "fullstack" && (
                <motion.div
                  layoutId="activeFilterPill"
                  className="absolute inset-0 bg-accent rounded-xl shadow-md shadow-accent/25"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                Full-Stack ({fullstackCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setFilter("systems")}
              className={`relative px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors duration-200 cursor-pointer ${
                filter === "systems" ? "text-white font-semibold" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {filter === "systems" && (
                <motion.div
                  layoutId="activeFilterPill"
                  className="absolute inset-0 bg-accent rounded-xl shadow-md shadow-accent/25"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <Sparkles size={11} />
                <span>Systems & AI ({systemsCount})</span>
              </span>
            </button>
          </div>
        </div>

        {/* Project Bento Showcase List */}
        <div className="mt-12 space-y-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <ProjectBento project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
