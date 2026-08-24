import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import type { TimelineEntryData } from "../../data/timeline";
import TimelineEntry from "./TimelineEntry";

interface TimelineTrackProps {
  entries: TimelineEntryData[];
}

export default function TimelineTrack({ entries }: TimelineTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.6"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop: centered line */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-px bg-accent origin-top hidden md:block"
        style={{
          scaleY: smoothProgress,
          height: "100%",
          boxShadow: "0 0 8px rgba(139, 92, 246, 0.5)",
        }}
      />

      {/* Mobile: left-aligned line */}
      <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-px bg-border/80 md:hidden" />
      <motion.div
        className="absolute left-3 sm:left-4 top-0 w-px bg-accent origin-top md:hidden"
        style={{
          scaleY: smoothProgress,
          height: "100%",
          boxShadow: "0 0 10px rgba(139, 92, 246, 0.8)",
        }}
      />

      <div className="space-y-16 md:space-y-24">
        {entries.map((entry, i) => (
          <TimelineEntry key={`${entry.year}-${entry.title}`} entry={entry} index={i} />
        ))}
      </div>
    </div>
  );
}
