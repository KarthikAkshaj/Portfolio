import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { GraduationCap, Briefcase, Award, GitPullRequest, Code2, ChevronRight } from "lucide-react";
import type { TimelineEntryData } from "../../data/timeline";
import { useTheme } from "../../context/ThemeContext";

interface TimelineEntryProps {
  entry: TimelineEntryData;
  index: number;
}

export default function TimelineEntry({ entry, index }: TimelineEntryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  // Track the entry's position relative to the middle of the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // Calculate neon glow saturation as the laser reaches this exact row
  const textColor = useTransform(
    scrollYProgress,
    [0.75, 1],
    ["var(--color-text-muted)", "var(--color-accent)"]
  );

  const textShadow = useTransform(
    scrollYProgress,
    [0.75, 1],
    ["none", isDark ? "0 0 16px rgba(139, 92, 246, 0.7)" : "none"]
  );

  const getIcon = (title: string, subtitle: string) => {
    if (subtitle.includes("IIIT")) return <GraduationCap size={15} />;
    if (subtitle.includes("Hacktoberfest") || title.includes("Open Source")) return <GitPullRequest size={15} />;
    if (subtitle.includes("Research") || title.includes("Research")) return <Award size={15} />;
    if (subtitle.includes("Production") || subtitle.includes("Full-Stack")) return <Code2 size={15} />;
    return <Briefcase size={15} />;
  };

  const getBadgeTheme = (subtitle: string) => {
    if (subtitle.includes("IIIT")) {
      return {
        badge: "text-amber-500 dark:text-amber-400 bg-amber-500/10 border-amber-500/30",
        dot: "bg-amber-400",
        glow: "hover:border-amber-500/40 hover:shadow-amber-500/5",
        accent: "text-amber-500 dark:text-amber-400",
      };
    }
    if (subtitle.includes("Research") || subtitle.includes("Remote")) {
      return {
        badge: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
        dot: "bg-cyan-400",
        glow: "hover:border-cyan-500/40 hover:shadow-cyan-500/5",
        accent: "text-cyan-600 dark:text-cyan-400",
      };
    }
    if (subtitle.includes("Hacktoberfest")) {
      return {
        badge: "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/30",
        dot: "bg-violet-400",
        glow: "hover:border-violet-500/40 hover:shadow-violet-500/5",
        accent: "text-violet-600 dark:text-violet-400",
      };
    }
    return {
      badge: "text-accent bg-accent/10 border-accent/30",
      dot: "bg-accent",
      glow: "hover:border-accent/40 hover:shadow-accent/5",
      accent: "text-accent",
    };
  };

  const theme = getBadgeTheme(entry.subtitle);

  return (
    <div ref={containerRef} className="relative">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.45,
          delay: index * 0.06,
          ease: [0.25, 0.46, 0.45, 0.94] as const,
        }}
      >
        {/* ── Desktop: Fixed-Center 3-Column Grid (Perfect Symmetry + Zero Overlap) ── */}
        <div className="hidden md:grid md:grid-cols-[1fr_220px_1fr] lg:grid-cols-[1fr_260px_1fr] md:gap-4 lg:gap-8 items-center">
          {/* LEFT: Card Header, Role & Technology Badges */}
          <div className={`group relative p-6 lg:p-7 rounded-2xl bg-bg-card/90 border border-border ${theme.glow} transition-all duration-300 backdrop-blur-2xl shadow-xl shadow-black/5 dark:shadow-black/20 hover:-translate-y-1 overflow-hidden text-right flex flex-col justify-between`}>
            {/* Top edge subtle highlight shimmer */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 dark:via-white/10 to-transparent pointer-events-none" />

            <div>
              <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border ${theme.badge} shadow-sm backdrop-blur-md`}>
                <span className={`w-1.5 h-1.5 rounded-full ${theme.dot} animate-pulse`} />
                {getIcon(entry.title, entry.subtitle)}
                <span>{entry.subtitle}</span>
              </span>

              <h3 className="font-mono text-lg lg:text-xl font-bold text-text-primary mt-3 group-hover:text-accent transition-colors duration-200">
                {entry.title}
              </h3>
            </div>

            {entry.tags && (
              <div className="flex flex-wrap gap-1.5 mt-5 justify-end pt-4 border-t border-border/60">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono text-text-secondary bg-bg-secondary/60 border border-border/80 hover:border-accent/40 hover:text-text-primary hover:bg-accent/10 transition-all duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* CENTER: Exact Scroll-Reach Character Neon Glow (Centered inside reserved fixed column) */}
          <div className="flex items-center justify-center relative z-10 py-2 text-center">
            {/* Tight background mask so continuous laser line runs directly behind */}
            <motion.span
              style={{
                color: textColor,
                textShadow: textShadow,
              }}
              className="font-mono text-xl lg:text-2xl font-extrabold tracking-tight whitespace-nowrap select-none px-3 py-0.5 rounded bg-bg-primary text-center"
            >
              {entry.year}
            </motion.span>
          </div>

          {/* RIGHT: Detailed Narrative & Engineering Highlights */}
          <div className={`group relative p-6 lg:p-7 rounded-2xl bg-bg-card/90 border border-border ${theme.glow} transition-all duration-300 backdrop-blur-2xl shadow-xl shadow-black/5 dark:shadow-black/20 hover:-translate-y-1 overflow-hidden flex flex-col justify-between`}>
            {/* Top edge subtle highlight shimmer */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 dark:via-white/10 to-transparent pointer-events-none" />

            <div className="flex items-start gap-2.5">
              <ChevronRight size={16} className={`${theme.accent} mt-1 shrink-0 opacity-70 group-hover:translate-x-0.5 transition-transform duration-200`} />
              <p className="text-sm lg:text-[15px] text-text-secondary leading-relaxed font-sans font-normal group-hover:text-text-primary transition-colors duration-200">
                {entry.description}
              </p>
            </div>

            <div className="mt-4 pt-3 flex items-center justify-between text-[11px] font-mono text-text-muted border-t border-border/60">
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-accent/60" />
                Verified Milestone
              </span>
              <span className="text-text-muted/60">#{String(index + 1).padStart(2, "0")}</span>
            </div>
          </div>
        </div>

        {/* ── Mobile: Left-aligned single unified card with clear offset & glowing milestone node ── */}
        <div className="md:hidden pl-7 sm:pl-9 relative">
          {/* Glowing Milestone Node on Mobile Laser Line */}
          <div className="absolute left-[-1.3rem] sm:left-[-1.65rem] top-6 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-bg-primary border-2 border-accent shadow-[0_0_10px_rgba(139,92,246,0.9)] z-10 flex items-center justify-center pointer-events-none">
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          </div>

          {/* Horizontal Connector Bridge from Laser Track to Card */}
          <div className="absolute left-[-1.3rem] sm:left-[-1.65rem] top-[1.95rem] w-4 sm:w-5 h-px bg-gradient-to-r from-accent to-transparent pointer-events-none" />

          <div className={`p-5 rounded-2xl bg-bg-card/95 border border-border ${theme.glow} shadow-xl backdrop-blur-xl relative z-10`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${theme.badge}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${theme.dot} animate-pulse`} />
                {getIcon(entry.title, entry.subtitle)}
                <span>{entry.subtitle}</span>
              </span>

              <motion.span
                style={{
                  color: textColor,
                  textShadow: textShadow,
                }}
                className="font-mono text-xs font-bold"
              >
                {entry.year}
              </motion.span>
            </div>

            <h3 className="font-mono text-base sm:text-lg font-bold text-text-primary mt-1">
              {entry.title}
            </h3>

            <p className="text-xs text-text-secondary mt-2.5 leading-relaxed font-sans">
              {entry.description}
            </p>

            {entry.tags && (
              <div className="flex flex-wrap gap-1.5 mt-3.5 pt-3 border-t border-border/60">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-[11px] font-mono text-text-secondary bg-bg-secondary/60 border border-border/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
