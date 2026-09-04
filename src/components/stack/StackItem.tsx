import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { StackItemData } from "../../data/stack";
import { TechIcon } from "./TechIcon";

interface StackItemProps {
  item: StackItemData;
}

export default function StackItem({ item }: StackItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--glow-x", `${x}%`);
    e.currentTarget.style.setProperty("--glow-y", `${y}%`);
  };

  const getLevelBadgeClass = (level?: string) => {
    switch (level) {
      case "Production":
        return "text-emerald-500 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Core":
        return "text-accent bg-accent/10 border-accent/20";
      case "Advanced":
        return "text-cyan-500 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
      default:
        return "text-text-muted bg-bg-secondary border-border";
    }
  };

  const getLevelDotClass = (level?: string) => {
    switch (level) {
      case "Production":
        return "bg-emerald-400";
      case "Core":
        return "bg-accent";
      case "Advanced":
        return "bg-cyan-400";
      default:
        return "bg-text-muted";
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex items-center justify-between px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl bg-bg-card/90 border border-border hover:border-accent/40 hover:bg-bg-card-hover transition-all duration-200 shadow-sm hover:shadow-lg hover:shadow-accent/5 cursor-default"
    >
      {/* Dynamic Cursor Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          background:
            "radial-gradient(150px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(83, 74, 183, 0.12), transparent 70%)",
        }}
      />

      {/* Floating Project Interlink Tooltip on Hover */}
      <AnimatePresence>
        {isHovered && item.usedIn && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="hidden sm:flex items-center gap-1.5 absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-lg bg-bg-primary/95 border border-accent/30 shadow-xl shadow-black/20 backdrop-blur-xl z-30 pointer-events-none"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[11px] font-medium text-text-primary">
              {item.usedIn}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2.5 sm:gap-3.5 relative z-10 min-w-0 flex-1">
        <span className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 group-hover:scale-110 transition-transform duration-200 flex items-center justify-center">
          <TechIcon name={item.icon} />
        </span>
        <span
          title={item.name}
          className="font-mono text-xs sm:text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors duration-200 leading-snug"
        >
          {item.name}
        </span>
      </div>

      {item.level && (
        <>
          {/* Mobile indicator: Micro colored pulse dot */}
          <span
            className={`sm:hidden relative z-10 w-1.5 h-1.5 rounded-full shrink-0 ml-1.5 ${getLevelDotClass(
              item.level
            )}`}
            title={item.level}
          />

          {/* Desktop/Tablet badge: Full text pill */}
          <span
            className={`hidden sm:inline-flex relative z-10 px-2 py-0.5 rounded-md text-[10px] font-mono border shrink-0 ${getLevelBadgeClass(
              item.level
            )}`}
          >
            {item.level}
          </span>
        </>
      )}
    </div>
  );
}
