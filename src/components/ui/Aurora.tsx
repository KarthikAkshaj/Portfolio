import { motion } from "motion/react";

interface AuroraProps {
  colorStops?: string[];
  amplitude?: number;
  speed?: number;
  opacity?: number;
  className?: string;
}

export default function Aurora({
  colorStops = ["#534AB7", "#7C3AED", "#C4B5FD", "#F472B6"],
  opacity = 0.38,
  className = "",
}: AuroraProps) {
  const [c1, c2, c3, c4] = colorStops;

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      style={{ opacity }}
    >
      {/* Aurora Layer 1: Top-Center Deep Violet Pulsing Wave */}
      <motion.div
        animate={{
          x: ["-10%", "15%", "-5%", "-10%"],
          y: ["-20%", "5%", "-15%", "-20%"],
          scale: [1, 1.25, 1.1, 1],
          rotate: [0, 25, -15, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[15%] left-[20%] w-[650px] sm:w-[850px] h-[550px] rounded-full blur-[100px]"
        style={{
          background: `radial-gradient(ellipse at center, ${c1} 0%, ${c2} 45%, transparent 75%)`,
        }}
      />

      {/* Aurora Layer 2: Right Luminous Lavender/Amethyst Flow */}
      <motion.div
        animate={{
          x: ["10%", "-15%", "5%", "10%"],
          y: ["-10%", "20%", "0%", "-10%"],
          scale: [1.1, 1, 1.3, 1.1],
          rotate: [0, -30, 15, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-[10%] -right-[10%] w-[600px] sm:w-[750px] h-[600px] rounded-full blur-[110px]"
        style={{
          background: `radial-gradient(circle at center, ${c3} 0%, ${c2} 50%, transparent 75%)`,
        }}
      />

      {/* Aurora Layer 3: Left Radiant Rose-Amethyst Glow */}
      <motion.div
        animate={{
          x: ["-15%", "10%", "-5%", "-15%"],
          y: ["10%", "-15%", "15%", "10%"],
          scale: [1, 1.3, 1.05, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute top-[25%] -left-[15%] w-[550px] sm:w-[700px] h-[550px] rounded-full blur-[105px]"
        style={{
          background: `radial-gradient(ellipse at center, ${c4} 0%, ${c1} 55%, transparent 80%)`,
        }}
      />

      {/* Aurora Layer 4: Bottom Center Floating Glow Bridge */}
      <motion.div
        animate={{
          x: ["5%", "-10%", "15%", "5%"],
          y: ["-5%", "15%", "-10%", "-5%"],
          scale: [1.2, 1, 1.15, 1.2],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute -bottom-[20%] left-[30%] w-[700px] sm:w-[900px] h-[500px] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(ellipse at center, ${c2} 0%, ${c3} 40%, transparent 70%)`,
        }}
      />

      {/* Subtle Dot Matrix Texture */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: "radial-gradient(#534ab7 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}
