import { motion } from "motion/react";
import { Compass, Sparkles } from "lucide-react";
import { timelineEntries } from "../../data/timeline";
import TimelineTrack from "./TimelineTrack";
import ScrollFloat from "../ui/ScrollFloat";

export default function LearningPathSection() {
  return (
    <section id="learning-path" className="py-24 md:py-32 px-6 bg-bg-primary relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border/60">
          <div>
            <div className="flex items-center gap-2 text-accent text-xs font-mono mb-2 uppercase tracking-wider">
              <Compass size={14} />
              <span>Milestones & Growth</span>
            </div>
            <ScrollFloat className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight">
              My Journey
            </ScrollFloat>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="text-text-secondary mt-3 max-w-lg leading-relaxed text-sm md:text-base"
            >
              From grinding DSA contests at 2 AM and fighting segmentation faults to shipping full-stack apps that actually work on someone else's machine.
            </motion.p>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-bg-card border border-border text-xs font-mono text-text-muted self-start md:self-auto">
            <Sparkles size={14} className="text-accent" />
            <span>2022 – Present Progression</span>
          </div>
        </div>

        {/* Timeline Track */}
        <div className="mt-16">
          <TimelineTrack entries={timelineEntries} />
        </div>
      </div>
    </section>
  );
}
