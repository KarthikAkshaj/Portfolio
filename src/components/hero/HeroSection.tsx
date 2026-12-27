import { personal } from "../../data/personal";
import HeroContent from "./HeroContent";
import HeroTerminal from "./HeroTerminal";
import WebThreads from "../ui/WebThreads";
import SilkThreads from "../ui/SilkThreads";
import PixelBlast from "./PixelBlast";
import { useTheme } from "../../context/ThemeContext";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useReducedMotion } from "motion/react";

export default function HeroSection() {
  const { isDark } = useTheme();
  // The backdrops below were only hidden with CSS, so the desktop build still
  // spun up the mobile WebGL context (and vice versa). Gate the actual mount.
  const isMobile = useMediaQuery("(max-width: 767px)");
  // CSS cannot stop a WebGL render loop, so skip these canvases outright.
  const prefersReducedMotion = useReducedMotion();
  const showBackdrop = !prefersReducedMotion;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12"
    >
      {/* Mobile: PixelBlast background (Active in both Light & Dark modes, zero shadow overlay) */}
      <div
        className="absolute inset-0 z-0 pointer-events-auto md:hidden"
        style={{
          maskImage: "linear-gradient(to bottom, black 0%, black 80%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 80%, transparent 100%)",
        }}
      >
        {isMobile && showBackdrop && (
          <PixelBlast
            variant="square"
            pixelSize={5}
            color={isDark ? "#8B5CF6" : "#534AB7"}
            patternDensity={0.55}
            patternScale={2.5}
            speed={0.35}
            edgeFade={0.25}
            transparent={true}
          />
        )}
      </div>

      {/* Desktop: Dark Mode WebThreads (WebGL Neon Glow) */}
      <div
        className={`absolute -top-12 -bottom-24 inset-x-0 z-0 hidden md:block transition-opacity duration-300 ${
          isDark ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 8%, black 78%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 8%, black 78%, transparent 100%)",
        }}
      >
        {!isMobile && showBackdrop && (
          <WebThreads
            color1="#5227FF"
            color2="#FF9FFC"
            color3="#FFFFFF"
            speed={0.2}
            threadCount={6}
            frequency={5.0}
            spread={0.18}
            taper={1.0}
            position={0.5}
            fanMode="center"
            glow={0.02}
            falloff={0.6}
            thickness={1.1}
            brightness={0.52}
            opacity={1.0}
            mirror={true}
            shimmer={false}
            grain={true}
            grainIntensity={0.05}
            mouseInteraction={true}
            mouseStrength={0.3}
            className="w-full h-full"
            active={isDark}
          />
        )}
      </div>

      {/* Desktop: Light Mode SilkThreads (Crisp Vector Silk Ribbons) */}
      <div
        className={`hidden md:block transition-opacity duration-300 ${
          !isDark ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {!isMobile && showBackdrop && (
          <SilkThreads
            threadCount={6}
            speed={0.8}
            active={!isDark}
          />
        )}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-16 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-5 pointer-events-auto relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-white/65 dark:bg-[#06060b]/75 blur-2xl"
            />
            <HeroContent
              name={personal.name}
              role={personal.role}
              tagline={personal.tagline}
              taglines={personal.taglines}
              location={personal.location}
              github={personal.github}
              linkedin={personal.linkedin}
              email={personal.email}
            />
          </div>
          <div className="lg:col-span-7 flex justify-center pointer-events-auto w-full">
            <HeroTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
