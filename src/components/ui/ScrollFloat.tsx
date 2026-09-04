import { motion } from "motion/react";

interface ScrollFloatProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  stagger?: number;
  duration?: number;
  delay?: number;
}

export default function ScrollFloat({
  children,
  className = "",
  as: Tag = "h2",
  stagger = 0.025,
  duration = 0.45,
  delay = 0,
}: ScrollFloatProps) {
  // Split into words first to prevent awkward letter wrapping on mobile
  const words = children.split(" ");
  let globalCharIndex = 0;

  return (
    <Tag
      aria-label={children}
      className={`inline-flex flex-wrap items-center gap-x-[0.28em] ${className}`}
    >
      {words.map((word, wordIdx) => {
        const chars = word.split("");
        return (
          <span key={wordIdx} aria-hidden="true" className="inline-flex whitespace-nowrap">
            {chars.map((char) => {
              const charIndex = globalCharIndex++;
              return (
                <motion.span
                  key={charIndex}
                  initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.05, margin: "0px 0px -20px 0px" }}
                  transition={{
                    duration,
                    delay: delay + charIndex * stagger,
                    ease: [0.25, 0.46, 0.45, 0.94] as const,
                  }}
                  style={{ display: "inline-block" }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
