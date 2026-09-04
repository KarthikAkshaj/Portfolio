import { lazy, Suspense, useState, useEffect } from "react";
import { useReducedMotion } from "motion/react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/hero/HeroSection";
const StackSection = lazy(() => import("./components/stack/StackSection"));
import ProjectsSection from "./components/projects/ProjectsSection";
import LearningPathSection from "./components/timeline/LearningPathSection";
import ContactSection from "./components/contact/ContactSection";
import ClickSpark from "./components/ui/ClickSpark";
import CommandPalette from "./components/ui/CommandPalette";
import { ToastProvider } from "./components/ui/Toast";
import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <ClickSpark
          sparkColor="#B19EEF"
          sparkSize={10}
          sparkRadius={18}
          sparkCount={prefersReducedMotion ? 0 : 8}
          duration={400}
        >
          <div className="min-h-screen bg-bg-primary font-sans overflow-x-hidden text-text-primary selection:bg-accent/30 selection:text-white">
            <a href="#main" className="skip-link">
              Skip to content
            </a>
            <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
            <main id="main">
              <HeroSection />
              <Suspense fallback={<div className="h-96" />}>
                <StackSection />
              </Suspense>
              <ProjectsSection />
              <LearningPathSection />
              <ContactSection />
            </main>
            <Footer />

            {/* Global Command Palette */}
            <CommandPalette
              isOpen={commandPaletteOpen}
              onClose={() => setCommandPaletteOpen(false)}
            />
          </div>
        </ClickSpark>
      </ToastProvider>
    </ThemeProvider>
  );
}
