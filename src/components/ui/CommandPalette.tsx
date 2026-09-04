import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  ArrowRight,
  Copy,
  Github,
  Linkedin,
  Code2,
  FileText,
  FileDown,
  Sparkles,
  Terminal,
  X,
  Compass,
} from "lucide-react";
import { personal } from "../../data/personal";
import { useToast } from "./Toast";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Actions" | "Socials";
  icon: typeof Search;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    showToast("Email Copied!", `${personal.email} copied to clipboard.`);
    onClose();
  };

  const copyGithub = () => {
    navigator.clipboard.writeText(personal.github);
    showToast("GitHub URL Copied!", "Profile URL copied to clipboard.");
    onClose();
  };

  const scrollToSection = (id: string, name: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      showToast(`Navigated to ${name}`, `Scrolled to #${id}`, "info");
    }
    onClose();
  };

  const commands: CommandItem[] = [
    {
      id: "nav-hero",
      title: "Home / Hero",
      category: "Navigation",
      icon: Compass,
      action: () => scrollToSection("hero", "Home"),
    },
    {
      id: "nav-stack",
      title: "Tech Stack & Skills",
      category: "Navigation",
      icon: Terminal,
      action: () => scrollToSection("stack", "Stack"),
    },
    {
      id: "nav-projects",
      title: "Featured Projects",
      category: "Navigation",
      icon: Code2,
      action: () => scrollToSection("projects", "Projects"),
    },
    {
      id: "nav-journey",
      title: "Engineering Journey & Timeline",
      category: "Navigation",
      icon: Sparkles,
      action: () => scrollToSection("learning-path", "Journey"),
    },
    {
      id: "nav-contact",
      title: "Get in Touch / Contact Form",
      category: "Navigation",
      icon: ArrowRight,
      action: () => scrollToSection("contact", "Contact"),
    },
    {
      id: "act-download-resume",
      title: "Download Resume (PDF)",
      category: "Actions",
      icon: FileDown,
      action: () => {
        const link = document.createElement("a");
        link.href = "/resume.pdf";
        link.download = "Karthik_Akshaj_Resume.pdf";
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast("Downloading Resume...", "Karthik_Akshaj_Resume.pdf");
        onClose();
      },
    },
    {
      id: "act-copy-email",
      title: `Copy Email (${personal.email})`,
      category: "Actions",
      icon: Copy,
      action: copyEmail,
    },
    {
      id: "act-copy-github",
      title: "Copy GitHub Profile Link",
      category: "Actions",
      icon: Copy,
      action: copyGithub,
    },
    {
      id: "act-view-codeforces",
      title: "View Codeforces Profile (Expert)",
      category: "Socials",
      icon: Code2,
      action: () => {
        window.open(personal.codeforces, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "act-view-github",
      title: "Open GitHub Profile",
      category: "Socials",
      icon: Github,
      action: () => {
        window.open(personal.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "act-view-linkedin",
      title: "Open LinkedIn Profile",
      category: "Socials",
      icon: Linkedin,
      action: () => {
        window.open(personal.linkedin, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "act-resume",
      title: "Email for Resume / Inquiries",
      category: "Actions",
      icon: FileText,
      action: () => {
        window.location.assign(
          `mailto:${personal.email}?subject=Inquiry%20regarding%20Software%20Engineering%20Roles`
        );
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  // Reset while rendering rather than from an effect: React re-runs this pass
  // immediately, so the palette never paints a frame of stale search state.
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    const id = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(id);
  }, [isOpen]);

  // `filteredCommands` is a fresh array every render; keeping it behind a ref stops
  // the keydown listener from being torn down and re-attached on each keystroke.
  const commandsRef = useRef(filteredCommands);
  useEffect(() => {
    commandsRef.current = filteredCommands;
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const list = commandsRef.current;

      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (list.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev === 0 ? (list.length || 1) - 1 : prev - 1));
      } else if (e.key === "Enter" && list[selectedIndex]) {
        e.preventDefault();
        list[selectedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative w-full max-w-lg rounded-2xl bg-bg-card border border-border-accent shadow-2xl shadow-accent/20 overflow-hidden z-10"
          >
            {/* Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border bg-bg-secondary/80">
              <Search size={18} className="text-accent shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search..."
                className="w-full bg-transparent font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-text-muted hover:text-text-primary p-1 rounded-md transition-colors"
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            {/* Commands List */}
            <div className="max-h-80 overflow-y-auto p-2 divide-y divide-border/30">
              {filteredCommands.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-text-muted">
                  No matching commands found.
                </div>
              ) : (
                filteredCommands.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const isSelected = idx === selectedIndex;

                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={cmd.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors duration-150 ${
                        isSelected
                          ? "bg-accent/15 text-text-primary"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`p-1.5 rounded-md ${
                            isSelected
                              ? "bg-accent text-white"
                              : "bg-bg-secondary text-text-muted"
                          }`}
                        >
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-medium truncate">
                            {cmd.title}
                          </p>
                          <span className="text-[10px] text-text-muted uppercase tracking-wider font-mono">
                            {cmd.category}
                          </span>
                        </div>
                      </div>

                      {isSelected && (
                        <kbd className="hidden sm:block px-1.5 py-0.5 rounded text-[10px] font-mono bg-bg-secondary border border-border text-text-muted shrink-0">
                          ↵
                        </kbd>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Tip */}
            <div className="px-4 py-2 border-t border-border bg-bg-secondary/50 flex items-center justify-between text-[11px] font-mono text-text-muted">
              <span>Use ↑ ↓ to navigate, ↵ to select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
