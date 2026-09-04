import { type ReactNode } from "react";
import { motion } from "motion/react";
import { 
  Github, 
  ExternalLink, 
  Calendar, 
  CheckCircle2, 
  ArrowUpRight, 
  Flame
} from "lucide-react";
import type { ProjectData } from "../../data/projects";
import {
  PantryMatcherWidget,
  NodeWorkflowWidget,
  FrameSkipWidget,
  BleRadarWidget,
} from "./ProjectInteractiveWidgets";

function BentoTile({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--glow-x", `${x}%`);
    e.currentTarget.style.setProperty("--glow-y", `${y}%`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.35,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      }}
      onMouseMove={handleMouseMove}
      className={`group/tile relative overflow-hidden rounded-2xl border border-border/80 bg-white dark:bg-bg-card/90 backdrop-blur-xl p-5 md:p-6 transition-all duration-300 ease-out hover:border-text-muted/30 hover:shadow-xl hover:shadow-black/5 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] ${className}`}
    >
      {/* Dynamic Cursor Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100"
        style={{
          background:
            "radial-gradient(400px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(139, 92, 246, 0.08), transparent 60%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

interface ProjectBentoProps {
  project: ProjectData;
  index: number;
}

export default function ProjectBento({ project, index }: ProjectBentoProps) {
  const base = index * 0.04;

  const getDomain = (title: string) => {
    return `${title.toLowerCase().replace(/[^a-z0-9]/g, "")}.dev`;
  };

  // Select appropriate interactive widget based on project
  const renderInteractiveWidget = () => {
    switch (project.title.toLowerCase()) {
      case "ownchef":
        return <PantryMatcherWidget />;
      case "easy-clicks":
        return <NodeWorkflowWidget />;
      case "strobe":
        return <FrameSkipWidget />;
      case "indoornav ble":
        return <BleRadarWidget />;
      default:
        return null;
    }
  };

  const hasWidget = ["ownchef", "easy-clicks", "strobe", "indoornav ble"].includes(
    project.title.toLowerCase()
  );

  return (
    <div className="rounded-3xl border border-border/80 bg-slate-50/70 dark:bg-[#0D0D14]/90 p-4 md:p-6 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-border-accent/60 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
      {/* Top Browser-Like Chrome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-border/60">
        <div className="flex items-center gap-2.5">
          {/* macOS window controls */}
          <div className="flex items-center gap-1.5 mr-1">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56]/90 border border-[#E0443E]/50" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]/90 border border-[#DEA123]/50" />
            <div className="w-3 h-3 rounded-full bg-[#27C93F]/90 border border-[#1AAB29]/50" />
          </div>

          {/* Dimmed URL */}
          <span className="font-mono text-xs text-text-muted/75 hidden md:inline-block tracking-tight">
            https://{getDomain(project.title)}
          </span>

          {/* Category Badge */}
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-bg-secondary border border-border text-text-secondary font-semibold ml-1">
            {project.category === "fullstack" ? "Full-Stack Web" : "Systems & AI"}
          </span>

          {index === 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/15 border border-amber-500/30 text-amber-500 font-semibold">
              <Flame size={11} /> Flagship
            </span>
          )}
        </div>

        {/* Top GitHub & Live Links Bar */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-accent/30 bg-accent/10 hover:bg-accent text-accent hover:text-white text-xs font-medium transition-all duration-200 shadow-xs hover:shadow-md hover:shadow-accent/25 hover:-translate-y-0.5"
              title={`View ${project.title} GitHub Repository`}
            >
              <Github size={13} className="group-hover/btn:rotate-12 transition-transform duration-200" />
              <span>GitHub Repo</span>
              <ArrowUpRight size={12} className="opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-accent text-white text-xs font-medium hover:bg-accent-dim transition-all duration-200 shadow-xs hover:shadow-md hover:shadow-accent/25 hover:-translate-y-0.5"
              title={`Open ${project.title} Live Preview`}
            >
              <ExternalLink size={13} />
              <span>Live Preview</span>
            </a>
          )}
          <div className="hidden sm:flex items-center gap-1.5 text-text-muted text-xs font-mono pl-2">
            <Calendar size={12} className="text-text-muted" />
            <span>{project.period}</span>
          </div>
        </div>
      </div>

      {/* Grid Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* ── 1. Title, Tech Stack & Metrics (col-span-5) ── */}
        <BentoTile className="lg:col-span-5 flex flex-col justify-between" delay={base}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold text-text-muted">01</span>
              <span className="font-mono text-[11px] font-semibold text-text-muted uppercase tracking-wider">
                CORE ARCHITECTURE
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight">
              {project.title}
            </h3>
            <p className="text-text-secondary text-sm font-medium mt-1.5 leading-snug">
              {project.subtitle}
            </p>

            {/* Impact Metrics Badges */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-medium"
                  >
                    <span>{metric}</span>
                  </span>
                ))}
              </div>
            )}

            {/* Tech Stack Pills */}
            <div className="mt-5">
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-2">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-bg-secondary/80 border border-border/80 text-text-secondary hover:border-text-muted/40 hover:text-text-primary transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-text-muted text-xs font-mono mt-6 pt-3 border-t border-border/40">
            <Calendar size={12} className="text-text-muted" />
            <span>Timeline: {project.period}</span>
          </div>
        </BentoTile>

        {/* ── 2. Interactive Feature Widget / Engineering Sandbox (col-span-7) ── */}
        <BentoTile className="lg:col-span-7 flex flex-col justify-between" delay={base + 0.03}>
          {hasWidget ? (
            <div className="flex flex-col h-full justify-between">
              {renderInteractiveWidget()}
            </div>
          ) : (
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="font-mono text-xs font-bold text-text-muted">02</span>
                  <span className="font-mono text-[11px] font-semibold text-text-muted uppercase tracking-wider">
                    WHAT IT DOES
                  </span>
                </div>
                <p className="text-sm md:text-base text-text-secondary leading-relaxed font-sans">
                  {project.whatItDoes}
                </p>
              </div>
            </div>
          )}
        </BentoTile>

        {/* ── 3. Problem Solved (col-span-5) ── */}
        <BentoTile className="lg:col-span-5 flex flex-col justify-between" delay={base + 0.06}>
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="font-mono text-xs font-bold text-text-muted">03</span>
              <span className="font-mono text-[11px] font-semibold text-text-muted uppercase tracking-wider">
                THE PROBLEM SOLVED
              </span>
            </div>
            <p className="text-xs md:text-sm text-text-secondary leading-relaxed font-sans">
              {project.problemItSolves}
            </p>
          </div>
        </BentoTile>

        {/* ── 4. Key Highlights & Architectural Features (col-span-7) ── */}
        <BentoTile className="lg:col-span-7 flex flex-col justify-between" delay={base + 0.09}>
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="font-mono text-xs font-bold text-text-muted">04</span>
              <span className="font-mono text-[11px] font-semibold text-text-muted uppercase tracking-wider">
                ENGINEERING HIGHLIGHTS
              </span>
            </div>
            <ul className="space-y-2.5">
              {project.description.map((line, i) => (
                <li
                  key={i}
                  className="text-xs md:text-sm text-text-secondary leading-relaxed flex items-start gap-2.5"
                >
                  <CheckCircle2 size={14} className="text-text-muted shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </BentoTile>
      </div>
    </div>
  );
}
