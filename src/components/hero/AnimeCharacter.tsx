import { motion } from "motion/react";

export default function AnimeCharacter() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex items-center justify-center"
    >
      {/* Ambient glow behind character */}
      <div className="absolute inset-0 bg-accent/10 rounded-full blur-3xl scale-75" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="/anime-dev.svg"
          alt="Anime developer illustration"
          className="relative w-full max-w-xs md:max-w-sm lg:max-w-md drop-shadow-[0_0_30px_rgba(139,92,246,0.2)]"
        />
      </motion.div>
    </motion.div>
  );
}
