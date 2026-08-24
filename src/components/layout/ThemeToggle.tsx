import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-bg-card/70 hover:bg-bg-card hover:border-border-accent backdrop-blur-xl text-text-muted hover:text-text-primary transition-all duration-200 shadow-md ${className}`.trim()}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <span aria-hidden="true" className="relative h-4 w-4 flex items-center justify-center">
        <Sun
          size={16}
          className={`absolute text-amber-400 transition-all duration-300 ${
            isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }`}
        />
        <Moon
          size={16}
          className={`absolute text-accent transition-all duration-300 ${
            !isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}
