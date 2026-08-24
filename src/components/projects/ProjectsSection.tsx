import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code2 } from "lucide-react";
import { projects } from "../../data/projects";
import ProjectBento from "./ProjectBento";
import ScrollFloat from "../ui/ScrollFloat";

type CategoryFilter = "all" | "fullstack" | "systems";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="projects" className="py-24 md:py-32 px-6 bg-bg-primary relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border/60">
          <div>
            <div className="flex items-center gap-2 text-accent text-xs font-mono mb-2 uppercase tracking-wider">
              <Code2 size={14} />
              <span>Selected Work</span>
            </div>
            <ScrollFloat className="font-mono text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary">
              Featured Projects
            </ScrollFloat>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="text-text-secondary mt-3 max-w-lg leading-relaxed text-sm md:text-base"
            >
              Full-stack web applications, visual workflow engines, and intelligent sensor tools — built to solve real problems with clean code.
            </motion.p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-bg-card/90 backdrop-blur-xl border border-border self-start md:self-auto shadow-sm">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                filter === "all"
                  ? "bg-accent text-white font-semibold shadow-md shadow-accent/20"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary/60"
              }`}
            >
              All ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter("fullstack")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                filter === "fullstack"
                  ? "bg-accent text-white font-semibold shadow-md shadow-accent/20"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary/60"
              }`}
            >
              Full-Stack
            </button>
            <button
              type="button"
              onClick={() => setFilter("systems")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                filter === "systems"
                  ? "bg-accent text-white font-semibold shadow-md shadow-accent/20"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary/60"
              }`}
            >
              Systems & AI
            </button>
          </div>
        </div>

        {/* Project List */}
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
