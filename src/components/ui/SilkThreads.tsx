import { useEffect, useRef, useState } from "react";

interface SilkThreadsProps {
  threadCount?: number;
  speed?: number;
  className?: string;
  active?: boolean;
}

export default function SilkThreads({
  threadCount = 6,
  speed = 0.8,
  className = "",
  active = true,
}: SilkThreadsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 1440, height: 800 });
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const timeRef = useRef(0);
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setDimensions({
          width: Math.max(clientWidth, 800),
          height: Math.max(clientHeight, 600),
        });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!active) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseRef.current.targetX = Math.max(0, Math.min(1, x));
      mouseRef.current.targetY = Math.max(0, Math.min(1, y));
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [active]);

  useEffect(() => {
    if (!active) return;

    let animId = 0;
    const { width, height } = dimensions;

    const animate = () => {
      timeRef.current += 0.008 * speed;
      const t = timeRef.current;

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const newPaths: string[] = [];
      const centerY = height * 0.5;

      for (let i = 0; i < threadCount; i++) {
        const idxRatio = i / Math.max(threadCount - 1, 1);
        const phaseOffset = i * 0.85;
        const amp = 45 + i * 18;
        const pinchX = width * (0.45 + (mx - 0.5) * 0.25);
        const pinchY = centerY + (my - 0.5) * 120 + (idxRatio - 0.5) * 40;

        // Start point (Left edge)
        const startY = centerY - 120 + Math.sin(t * 1.2 + phaseOffset) * (amp * 0.6);

        // Control point 1
        const cp1x = pinchX * 0.45;
        const cp1y = startY + Math.cos(t * 0.9 + phaseOffset) * amp;

        // Pinch midpoint
        const midX = pinchX;
        const midY = pinchY + Math.sin(t * 1.5 + phaseOffset) * 15;

        // Control point 2
        const cp2x = pinchX + (width - pinchX) * 0.55;
        const cp2y = centerY + 100 + Math.sin(t * 1.1 + phaseOffset) * amp;

        // End point (Right edge)
        const endY = centerY + 140 + Math.cos(t * 1.3 + phaseOffset) * (amp * 0.7);

        // Generate smooth cubic bezier SVG path
        const d = `M 0 ${startY} C ${cp1x} ${cp1y}, ${midX * 0.75} ${midY}, ${midX} ${midY} C ${midX * 1.25} ${midY}, ${cp2x} ${cp2y}, ${width} ${endY}`;
        newPaths.push(d);
      }

      setPaths(newPaths);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [active, dimensions, threadCount, speed]);

  const gradients = [
    { from: "#3C3489", to: "#534AB7", width: 2.2, opacity: 0.85 },
    { from: "#534AB7", to: "#7C3AED", width: 1.8, opacity: 0.75 },
    { from: "#6D5FD3", to: "#8B5CF6", width: 2.0, opacity: 0.80 },
    { from: "#4338CA", to: "#6366F1", width: 1.6, opacity: 0.70 },
    { from: "#312E81", to: "#4F46E5", width: 2.4, opacity: 0.85 },
    { from: "#581C87", to: "#7C3AED", width: 1.7, opacity: 0.75 },
  ];

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0%, black 8%, black 82%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 8%, black 82%, transparent 100%)",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {gradients.map((grad, idx) => (
            <linearGradient
              key={`grad-${idx}`}
              id={`silk-grad-${idx}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor={grad.from} stopOpacity="0.1" />
              <stop offset="25%" stopColor={grad.from} stopOpacity={grad.opacity} />
              <stop offset="70%" stopColor={grad.to} stopOpacity={grad.opacity} />
              <stop offset="100%" stopColor={grad.to} stopOpacity="0.1" />
            </linearGradient>
          ))}
        </defs>

        {paths.map((pathD, idx) => {
          const config = gradients[idx % gradients.length];
          return (
            <path
              key={`silk-thread-${idx}`}
              d={pathD}
              stroke={`url(#silk-grad-${idx})`}
              strokeWidth={config.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          );
        })}
      </svg>
    </div>
  );
}
