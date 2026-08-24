import { motion } from "motion/react";
import { MapPin, Github, Linkedin, ArrowRight, Copy, Check, Sparkles, Terminal, FileDown } from "lucide-react";
import { useState } from "react";
import TextType from "../ui/TextType";
import { useToast } from "../ui/Toast";
import SpecularButton from "../ui/SpecularButton";
import { useTheme } from "../../context/ThemeContext";

interface HeroContentProps {
  name: string;
  role: string;
  tagline: string;
  taglines?: readonly string[] | string[];
  location: string;
  github: string;
  linkedin: string;
  email: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function HeroContent({
  name,
  role,
  tagline,
  taglines,
  location,
  github,
  linkedin,
  email,
}: HeroContentProps) {
  const [copied, setCopied] = useState(false);
  const { isDark } = useTheme();
  const { showToast } = useToast();

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    showToast("Email Copied!", `${email} copied to your clipboard.`);
    setTimeout(() => setCopied(false), 2500);
  };

  const activeTaglines = taglines && taglines.length > 0 ? (Array.isArray(taglines) ? taglines : [...taglines]) : tagline;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col"
    >
      {/* Status Badges */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          Open to Opportunities
        </span>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#d9d5f7] dark:border-border bg-[#eeecfb] dark:bg-bg-card/80 text-[#3c3489] dark:text-text-muted text-xs font-mono font-medium">
          <MapPin size={12} className="text-accent" />
          {location}
        </span>
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        variants={itemVariants}
        className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-text-primary leading-tight mt-6 tracking-tight"
      >
        Hi, I'm <span className="text-[#3c3489] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-accent dark:via-violet-300 dark:to-indigo-300 font-extrabold">{name}</span>
      </motion.h1>

      {/* Role */}
      <motion.p
        variants={itemVariants}
        className="font-mono text-lg md:text-xl text-[#534ab7] dark:text-accent font-semibold mt-3 flex items-center gap-2"
      >
        <Terminal size={18} />
        {role}
      </motion.p>

      {/* Rotating Taglines */}
      <motion.div
        variants={itemVariants}
        className="max-w-lg mt-4 min-h-[4.25rem] sm:min-h-[3.5rem] leading-relaxed"
      >
        <TextType
          text={activeTaglines}
          typingSpeed={35}
          deletingSpeed={20}
          pauseDuration={2600}
          initialDelay={800}
          loop={true}
          showCursor={true}
          cursorCharacter="▋"
          cursorClassName="text-accent drop-shadow-[0_0_8px_rgba(83,74,183,0.8)] dark:drop-shadow-[0_0_8px_rgba(139,92,246,0.9)]"
          className="text-slate-800 dark:text-white font-mono text-sm md:text-base font-medium leading-relaxed drop-shadow-[0_1px_4px_rgba(255,255,255,0.8)] dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
        />
      </motion.div>

      {/* Key Metric Highlight Chips */}
      <motion.div
        variants={itemVariants}
        className="flex flex-wrap gap-2 mt-6 pt-2"
      >
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eeecfb] dark:bg-bg-card border border-[#d9d5f7] dark:border-border/80 text-[11px] font-mono text-[#3c3489] dark:text-text-secondary font-medium">
          <Sparkles size={12} className="text-amber-500 dark:text-amber-400" />
          <span>CodeChef 5★ (2000+)</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eeecfb] dark:bg-bg-card border border-[#d9d5f7] dark:border-border/80 text-[11px] font-mono text-[#3c3489] dark:text-text-secondary font-medium">
          <Sparkles size={12} className="text-accent" />
          <span>Codeforces Expert</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eeecfb] dark:bg-bg-card border border-[#d9d5f7] dark:border-border/80 text-[11px] font-mono text-[#3c3489] dark:text-text-secondary font-medium">
          <Sparkles size={12} className="text-indigo-500 dark:text-cyan-400" />
          <span>8+ Open Source PRs</span>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 mt-8">
        <SpecularButton
          size="md"
          radius={14}
          tint={isDark ? "#8B5CF6" : "#534AB7"}
          tintOpacity={isDark ? 0.35 : 0.95}
          lineColor={isDark ? "#E9D5FF" : "#D9D5F7"}
          baseColor={isDark ? "#7C3AED" : "#3C3489"}
          intensity={1.5}
          proximity={280}
          followMouse={true}
          onClick={() => {
            const el = document.getElementById("projects");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="shadow-xl shadow-accent/25 hover:shadow-accent/45 transition-all text-white"
        >
          <span className="flex items-center gap-2 text-white font-mono text-sm font-semibold">
            Explore Projects
            <ArrowRight size={15} />
          </span>
        </SpecularButton>

        <a
          href="/resume.pdf"
          download="Karthik_Akshaj_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#d9d5f7] dark:border-border bg-[#eeecfb]/80 dark:bg-bg-card hover:bg-[#eeecfb] dark:hover:bg-bg-card-hover text-[#3c3489] dark:text-text-secondary text-sm font-mono font-medium hover:text-[#2a2468] dark:hover:text-text-primary hover:border-accent transition-all duration-200 shadow-sm group/resume"
        >
          <FileDown size={16} className="text-[#534ab7] dark:text-accent group-hover/resume:-translate-y-0.5 transition-transform" />
          <span>Resume</span>
        </a>

        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#d9d5f7] dark:border-border bg-[#eeecfb]/80 dark:bg-bg-card hover:bg-[#eeecfb] dark:hover:bg-bg-card-hover text-[#3c3489] dark:text-text-secondary text-sm font-mono font-medium hover:text-[#2a2468] dark:hover:text-text-primary hover:border-accent transition-all duration-200 shadow-sm"
        >
          {copied ? (
            <>
              <Check size={16} className="text-emerald-500 dark:text-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={16} className="text-[#534ab7] dark:text-text-muted" />
              <span>Copy Email</span>
            </>
          )}
        </button>

        <div className="flex items-center gap-2 pl-1">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border border-[#d9d5f7] dark:border-border bg-[#eeecfb]/80 dark:bg-bg-card hover:bg-[#eeecfb] dark:hover:bg-bg-card-hover text-[#3c3489] dark:text-text-secondary hover:text-[#2a2468] dark:hover:text-accent hover:border-accent transition-all shadow-sm"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border border-[#d9d5f7] dark:border-border bg-[#eeecfb]/80 dark:bg-bg-card hover:bg-[#eeecfb] dark:hover:bg-bg-card-hover text-[#3c3489] dark:text-text-secondary hover:text-[#2a2468] dark:hover:text-accent hover:border-accent transition-all shadow-sm"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
