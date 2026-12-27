import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Copy, Check, Terminal, Sparkles, RefreshCw } from "lucide-react";
import { useToast } from "../ui/Toast";

export default function HeroTerminal() {
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const codeSnippet = `// karthik.config.ts
export const engineer = {
  name: "N. Karthik Akshaj",
  location: "Hyderabad, Telangana",
  role: "Incoming SDE @ Amazon",
  focus: ["Full-Stack Web", "Applied AI", "Algorithms & DSA"],
  ratings: {
    codeforces: "Expert (1600+)",
    codechef: "5-Star (2000+)"
  },
  status: "Loading next chapter... 🚀"
};`;

  const runCode = () => {
    setIsRunning(true);
    setHasRun(false);
    setTimeout(() => {
      setIsRunning(false);
      setHasRun(true);
      showToast("Simulation Complete! 🚀", "Engineer runtime initialized with 0 errors.");
    }, 700);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    showToast("Code Copied!", "Configuration copied to clipboard.");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative w-full max-w-2xl mx-auto rounded-2xl border border-slate-300/80 dark:border-border-accent/40 bg-white dark:bg-bg-card/90 backdrop-blur-2xl shadow-xl shadow-slate-900/5 dark:shadow-2xl dark:shadow-accent/15 overflow-hidden group"
    >
      {/* Ambient glowing backlight */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-border bg-slate-100/90 dark:bg-bg-secondary/90">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
          <div className="flex items-center gap-1.5 ml-3 font-mono text-xs text-slate-600 dark:text-text-muted font-medium">
            <Terminal size={13} className="text-accent" />
            <span>karthik.config.ts</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={copyCode}
            className="p-1.5 rounded-md text-slate-500 dark:text-text-muted hover:text-slate-900 dark:hover:text-text-primary hover:bg-slate-200/60 dark:hover:bg-bg-card transition-all"
            title="Copy code"
            aria-label="Copy snippet"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
          </button>
          <button
            type="button"
            onClick={runCode}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-accent/10 dark:bg-accent/15 border border-accent/30 text-accent font-mono text-xs font-semibold hover:bg-accent hover:text-white transition-all disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <RefreshCw size={12} className="animate-spin" />
                <span>Running...</span>
              </>
            ) : (
              <>
                <Play size={12} fill="currentColor" />
                <span>Run</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Editor Body */}
      <div className="p-5 font-mono text-xs md:text-sm leading-relaxed overflow-x-auto selection:bg-blue-100 dark:selection:bg-accent/30 bg-white dark:bg-bg-card">
        <pre className="text-slate-900 dark:text-text-primary">
          <span className="text-slate-400 dark:text-text-muted">// karthik.config.ts</span>
          <br />
          <span className="text-purple-700 dark:text-accent font-semibold">export const</span>{" "}
          <span className="text-slate-900 dark:text-amber-300 font-bold">engineer</span> <span className="text-slate-400 dark:text-slate-300">=</span> &#123;
          <br />
          &nbsp;&nbsp;<span className="text-slate-700 dark:text-cyan-300 font-medium">name</span><span className="text-slate-400 dark:text-slate-300">:</span>{" "}
          <span className="text-blue-600 dark:text-emerald-400">"N. Karthik Akshaj"</span>,
          <br />
          &nbsp;&nbsp;<span className="text-slate-700 dark:text-cyan-300 font-medium">location</span><span className="text-slate-400 dark:text-slate-300">:</span>{" "}
          <span className="text-blue-600 dark:text-emerald-400">"Hyderabad, Telangana"</span>,
          <br />
          &nbsp;&nbsp;<span className="text-slate-700 dark:text-cyan-300 font-medium">role</span><span className="text-slate-400 dark:text-slate-300">:</span>{" "}
          <span className="text-purple-600 dark:text-amber-300 font-semibold">"Incoming SDE @ Amazon"</span>,
          <br />
          &nbsp;&nbsp;<span className="text-slate-700 dark:text-cyan-300 font-medium">focus</span><span className="text-slate-400 dark:text-slate-300">:</span> [
          <span className="text-blue-600 dark:text-emerald-400">"Full-Stack Web"</span>,{" "}
          <span className="text-blue-600 dark:text-emerald-400">"Applied AI"</span>,{" "}
          <span className="text-blue-600 dark:text-emerald-400">"Algorithms & DSA"</span>],
          <br />
          &nbsp;&nbsp;<span className="text-slate-700 dark:text-cyan-300 font-medium">ratings</span><span className="text-slate-400 dark:text-slate-300">:</span> &#123;
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-slate-700 dark:text-cyan-300 font-medium">codeforces</span><span className="text-slate-400 dark:text-slate-300">:</span>{" "}
          <span className="text-indigo-600 dark:text-violet-300 font-semibold">"Expert (1600+)"</span>,
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-slate-700 dark:text-cyan-300 font-medium">codechef</span><span className="text-slate-400 dark:text-slate-300">:</span>{" "}
          <span className="text-amber-700 dark:text-amber-400 font-semibold">"5-Star (2000+)"</span>
          <br />
          &nbsp;&nbsp;&#125;,
          <br />
          &nbsp;&nbsp;<span className="text-slate-700 dark:text-cyan-300 font-medium">status</span><span className="text-slate-400 dark:text-slate-300">:</span>{" "}
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">"Loading next chapter... 🚀"</span>
          <br />
          &#125;;
        </pre>
      </div>

      {/* Terminal Output Drawer */}
      <AnimatePresence>
        {hasRun && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border bg-bg-secondary/95 p-4 font-mono text-xs"
          >
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-2 font-semibold">
              <Sparkles size={14} />
              <span>✓ EXECUTION COMPLETED (0 errors, 12ms)</span>
            </div>
            <div className="space-y-1 text-text-secondary">
              <p>
                <span className="text-accent">»</span> Core: TypeScript + C++ + Python + React + Spring Boot
              </p>
              <p>
                <span className="text-accent">»</span> Matchmaker: Fast learner, systems architect & competitive coder
              </p>
              <p>
                <span className="text-emerald-600 dark:text-emerald-400">»</span> Status: Available for Engineering Roles & Open Source Collaborations
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
