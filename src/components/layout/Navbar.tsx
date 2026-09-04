import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Command } from "lucide-react";
import GooeyNav from "./GooeyNav";
import OptionWheel from "../ui/OptionWheel";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#learning-path" },
  { label: "Contact", href: "#contact" },
];

const sectionIds = navLinks.map((l) => l.href.slice(1));

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

export default function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const isClickingRef = useRef(false);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Single rAF-throttled scroll listener drives both the shrink state and the
  // active-section highlight. Positions are read from the live DOM on every
  // frame, so sections that mount late (StackSection is lazy-loaded) are picked
  // up automatically instead of being missed by a one-shot observer setup.
  useEffect(() => {
    let frame = 0;

    const resolveActiveSection = () => {
      // A section counts as active once its top edge crosses 35% of the viewport.
      const marker = window.innerHeight * 0.35;
      let active = 0;

      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) active = i;
      }

      // The last section is often too short to ever cross the marker, so pin it
      // once the page is scrolled to the bottom.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) active = sectionIds.length - 1;

      return active;
    };

    const sync = () => {
      frame = 0;
      setScrolled(window.scrollY > 50);
      if (isClickingRef.current) return;
      const next = resolveActiveSection();
      setActiveSection((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(sync);
    };

    // Deferred to the next frame so the first pass runs after layout settles.
    frame = requestAnimationFrame(sync);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Drop the pending click-lock timer if the navbar unmounts mid-scroll.
  useEffect(
    () => () => {
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    },
    []
  );

  const handleNavSelect = (index: number, href: string) => {
    setActiveSection(index);
    isClickingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickingRef.current = false;
    }, 850);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop — Dynamic Island */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        className="hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-50 items-center gap-2"
      >
        <div
          className={`flex items-center gap-1 rounded-full border transition-all duration-500 ${
            scrolled
              ? "bg-bg-primary/85 backdrop-blur-xl border-border shadow-xl shadow-black/30 px-2 py-1"
              : "bg-bg-primary/50 backdrop-blur-md border-white/6 px-2 py-1"
          }`}
        >
          {/* Logo — appears on scroll */}
          <motion.a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavSelect(0, "#hero");
            }}
            animate={{
              width: scrolled ? "auto" : 0,
              opacity: scrolled ? 1 : 0,
              marginRight: scrolled ? 4 : 0,
            }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className="font-mono text-xs font-semibold text-accent overflow-hidden whitespace-nowrap pl-3 cursor-pointer"
          >
            akshaj
          </motion.a>

          {/* Smooth Sliding Motion Nav */}
          <GooeyNav
            items={navLinks}
            activeIndex={activeSection}
            onSelect={handleNavSelect}
          />
        </div>

        {/* Available Pulse Status Indicator */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("contact");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-full border border-border bg-bg-primary/70 hover:bg-bg-card hover:border-emerald-500/40 backdrop-blur-xl transition-all duration-200 text-xs font-mono shadow-md group cursor-pointer"
          title="Status: Open for Engineering Roles & Projects"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-500">
            Available
          </span>
        </a>

        {/* Quick Command Trigger Pill */}
        {onOpenCommandPalette && (
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-border bg-bg-primary/70 hover:bg-bg-card hover:border-border-accent backdrop-blur-xl text-text-muted hover:text-text-primary transition-all duration-200 text-xs font-mono shadow-md"
            title="Open Command Palette (Cmd+K)"
          >
            <Command size={12} className="text-accent" />
            <kbd className="text-[10px] text-text-muted font-mono">⌘K</kbd>
          </button>
        )}

        {/* Theme Toggle Button */}
        <ThemeToggle />
      </motion.nav>

      {/* Mobile — floating pill with hamburger */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        className="md:hidden fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm"
      >
        <div className="flex items-center justify-between gap-4 rounded-full bg-bg-primary/90 backdrop-blur-xl border border-border shadow-xl shadow-black/30 px-5 py-2.5">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavSelect(0, "#hero");
            }}
            className="font-mono text-sm font-semibold text-text-primary flex items-center gap-1.5"
          >
            <span className="text-accent">~</span>/akshaj
          </a>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="p-1.5 rounded-lg text-text-secondary hover:text-accent border border-border/60 bg-bg-secondary"
                aria-label="Open command search"
              >
                <Command size={15} />
              </button>
            )}

            <button
              type="button"
              className="text-text-secondary hover:text-accent transition-colors p-1"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile 3D OptionWheel Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className="fixed inset-0 z-60 bg-bg-primary/95 backdrop-blur-3xl flex flex-col justify-between p-6"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <div className="font-mono text-sm font-semibold text-text-primary flex items-center gap-1.5">
                <span className="text-accent">~</span>/akshaj
              </div>
              <button
                type="button"
                className="p-2 rounded-full border border-border bg-bg-secondary text-text-secondary hover:text-accent hover:border-text-muted/40 transition-colors"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Middle: 3D Option Wheel */}
            <div className="w-full flex-1 flex flex-col items-center justify-center relative my-4">
              <p className="text-[11px] font-mono text-text-muted uppercase tracking-widest mb-6">
                Drag or Tap to Navigate
              </p>

              <div className="w-full h-80 relative flex items-center justify-center">
                <OptionWheel
                  items={navLinks.map((l) => l.label)}
                  defaultSelected={activeSection}
                  side="center"
                  fontSize={2.4}
                  spacing={1.4}
                  curve={1.2}
                  tilt={10}
                  blur={2}
                  fade={0.35}
                  smoothing={180}
                  draggable={true}
                  textColor="#71717a"
                  activeColor="#ffffff"
                  onSelect={(index) => {
                    handleNavSelect(index, navLinks[index].href);
                    setTimeout(() => setMobileOpen(false), 250);
                  }}
                  onChange={(index) => {
                    setActiveSection(index);
                  }}
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col items-center gap-3">
              {onOpenCommandPalette && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="w-full max-w-xs inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-accent/15 border border-accent/30 text-accent font-mono text-xs font-medium hover:bg-accent hover:text-white transition-all shadow-md"
                >
                  <Command size={14} />
                  <span>Command Palette (⌘K)</span>
                </button>
              )}
              <p className="font-mono text-[10px] text-text-muted">
                N. Karthik Akshaj &mdash; Portfolio
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
