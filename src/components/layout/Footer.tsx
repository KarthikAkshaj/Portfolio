import { motion } from "motion/react";
import { Github, Linkedin, Mail, Code, ArrowUp } from "lucide-react";
import { personal } from "../../data/personal";
import Strands from "../ui/Strands";
import { useTheme } from "../../context/ThemeContext";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#learning-path" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Github, href: personal.github, label: "GitHub" },
  { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
  { icon: Code, href: personal.codeforces, label: "Codeforces" },
];

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className="bg-bg-primary relative overflow-hidden">
      {/* Animated Glowing Strands Wave Seam Divider */}
      <div className="relative w-full overflow-hidden flex items-center justify-center -mb-4 md:-mb-8 pointer-events-none">
        <div className="w-full max-w-4xl lg:max-w-5xl h-32 sm:h-40 md:h-44">
          <Strands
            colors={isDark ? ["#f97316", "#7c3aed", "#06b6d4"] : ["#2563eb", "#06b6d4", "#6366f1"]}
            count={3}
            speed={0.5}
            amplitude={0.75}
            waviness={1.1}
            thickness={isDark ? 0.75 : 0.55}
            glow={isDark ? 2.6 : 1.2}
            taper={1.6}
            spread={0.58}
            intensity={isDark ? 0.8 : 0.45}
            opacity={isDark ? 1.0 : 0.65}
            scale={1.15}
            className="w-full h-full"
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        className="max-w-6xl mx-auto px-6 pt-8 pb-8 relative z-10"
      >
        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Quick Nav */}
          <div>
            <h4 className="font-mono text-xs font-semibold text-text-muted uppercase tracking-wider mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-sm text-text-secondary hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-mono text-xs font-semibold text-text-muted uppercase tracking-wider mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={label === "Email" ? undefined : "_blank"}
                    rel={label === "Email" ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center gap-2 font-mono text-sm text-text-secondary hover:text-accent transition-colors duration-200"
                  >
                    <Icon size={14} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Status */}
          <div>
            <h4 className="font-mono text-xs font-semibold text-text-muted uppercase tracking-wider mb-4">
              Status
            </h4>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-sm text-text-secondary">
                Open to opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mt-10 mb-6" />

        {/* Bottom bar */}
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs text-text-muted">
            built by karthik akshaj &mdash; 2026
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted hover:text-accent transition-colors duration-200"
          >
            Back to top
            <ArrowUp size={12} />
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
