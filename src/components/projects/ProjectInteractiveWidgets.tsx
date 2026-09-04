import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Sparkles, 
  Check, 
  Plus, 
  Play, 
  Pause, 
  Activity, 
  Radio, 
  Zap
} from "lucide-react";

// ── 1. OwnChef: Interactive Pantry Matcher Simulator ──────────────────
interface Recipe {
  name: string;
  matchScore: number;
  time: string;
  calories: string;
  required: string[];
}

const AVAILABLE_INGREDIENTS = [
  "Tomatoes",
  "Garlic",
  "Basil",
  "Pasta",
  "Olive Oil",
  "Parmesan",
  "Chili Flakes",
  "Eggs"
];

const RECIPES_DATABASE: Recipe[] = [
  {
    name: "Classic Penne all'Arrabbiata",
    matchScore: 0,
    time: "15 min",
    calories: "420 kcal",
    required: ["Tomatoes", "Garlic", "Pasta", "Chili Flakes", "Olive Oil"]
  },
  {
    name: "Aglio e Olio al Basilico",
    matchScore: 0,
    time: "12 min",
    calories: "380 kcal",
    required: ["Garlic", "Pasta", "Olive Oil", "Basil", "Parmesan"]
  },
  {
    name: "Fresh Caprese Pasta Bowl",
    matchScore: 0,
    time: "10 min",
    calories: "340 kcal",
    required: ["Tomatoes", "Basil", "Olive Oil", "Parmesan"]
  }
];

export function PantryMatcherWidget() {
  const [selected, setSelected] = useState<string[]>([
    "Tomatoes",
    "Garlic",
    "Pasta",
    "Olive Oil",
    "Basil"
  ]);

  const toggleIngredient = (ing: string) => {
    setSelected((prev) =>
      prev.includes(ing) ? prev.filter((i) => i !== ing) : [...prev, ing]
    );
  };

  // Compute recipe match scores dynamically
  const scoredRecipes = RECIPES_DATABASE.map((recipe) => {
    const matchedCount = recipe.required.filter((r) => selected.includes(r)).length;
    const score = Math.round((matchedCount / recipe.required.length) * 100);
    return { ...recipe, matchScore: score, matchedCount };
  }).sort((a, b) => b.matchScore - a.matchScore);

  const topRecipe = scoredRecipes[0];

  return (
    <div className="flex flex-col h-full justify-between gap-4 font-mono text-xs">
      {/* Header telemetry */}
      <div className="flex items-center justify-between pb-2.5 border-b border-border/50">
        <div className="flex items-center gap-1.5 text-accent font-semibold">
          <Sparkles size={13} className="animate-pulse" />
          <span>Pantry Engine Simulator</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium">
          {selected.length} items active
        </span>
      </div>

      {/* Ingredient Selector Chips */}
      <div>
        <p className="text-[11px] text-text-muted mb-2 font-sans">
          Toggle ingredients to test real-time recipe ranking:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {AVAILABLE_INGREDIENTS.map((ing) => {
            const isSelected = selected.includes(ing);
            return (
              <button
                key={ing}
                type="button"
                onClick={() => toggleIngredient(ing)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                  isSelected
                    ? "bg-accent/20 border border-accent text-accent font-semibold shadow-xs shadow-accent/20"
                    : "bg-bg-secondary/60 border border-border/70 text-text-muted hover:border-border-accent hover:text-text-primary"
                }`}
              >
                {isSelected ? <Check size={11} /> : <Plus size={11} className="opacity-50" />}
                <span>{ing}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Ranked Result Card */}
      <div className="p-3 rounded-xl bg-bg-secondary/80 border border-border/80 flex flex-col gap-2 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-wider text-text-muted font-bold">
            Ranked Match #1
          </span>
          <span
            className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${
              topRecipe.matchScore >= 80
                ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                : topRecipe.matchScore >= 50
                ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                : "bg-rose-500/15 text-rose-500 border border-rose-500/30"
            }`}
          >
            {topRecipe.matchScore}% Match
          </span>
        </div>

        <div className="font-sans font-semibold text-sm text-text-primary">
          {topRecipe.name}
        </div>

        {/* Dynamic Match Bar */}
        <div className="w-full bg-bg-card rounded-full h-1.5 overflow-hidden">
          <motion.div
            className="h-full bg-accent"
            initial={{ width: 0 }}
            animate={{ width: `${topRecipe.matchScore}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] text-text-muted pt-1">
          <span>⏱️ {topRecipe.time}</span>
          <span>🔥 {topRecipe.calories}</span>
          <span>
            {topRecipe.matchedCount}/{topRecipe.required.length} pantry items
          </span>
        </div>
      </div>
    </div>
  );
}

// ── 2. Easy-Clicks: Visual Node-Based Workflow Automation Canvas ──────
interface WorkflowNode {
  id: string;
  name: string;
  type: "trigger" | "action" | "output";
  status: "idle" | "running" | "completed";
  detail: string;
  latency: string;
}

export function NodeWorkflowWidget() {
  const [activeNode, setActiveNode] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [step, setStep] = useState<number>(0);

  const nodes: WorkflowNode[] = [
    {
      id: "node-1",
      name: "Web Scraper",
      type: "trigger",
      status: step === 0 ? "running" : "completed",
      detail: "Extracts dynamic DOM & price tables via Headless Chromium",
      latency: "142ms"
    },
    {
      id: "node-2",
      name: "AI Transformer",
      type: "action",
      status: step === 1 ? "running" : step > 1 ? "completed" : "idle",
      detail: "Embeds & normalizes unstructured text with OpenAI/CLIP",
      latency: "210ms"
    },
    {
      id: "node-3",
      name: "Supabase & Stripe",
      type: "output",
      status: step === 2 ? "running" : "idle",
      detail: "Dispatches authenticated webhook + syncs PostgreSQL schema",
      latency: "48ms"
    }
  ];

  // Auto-animate workflow steps
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 1800);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="flex flex-col h-full justify-between gap-3 font-mono text-xs">
      {/* Header controls */}
      <div className="flex items-center justify-between pb-2 border-b border-border/50">
        <div className="flex items-center gap-1.5 text-accent font-semibold">
          <Zap size={13} className="text-accent" />
          <span>Live Pipeline Canvas</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-text-muted">
            Step {step + 1} of 3
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1 rounded-md bg-bg-secondary hover:bg-bg-card text-text-muted hover:text-text-primary transition-colors cursor-pointer"
            title={isPlaying ? "Pause Pipeline" : "Play Pipeline"}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
          </button>
        </div>
      </div>

      {/* Nodes Row with connecting line */}
      <div className="relative py-2">
        {/* Background track line */}
        <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-0.5 bg-border/80 z-0" />
        {/* Animated active pulse traveling through nodes */}
        <motion.div
          className="absolute top-1/2 left-4 -translate-y-1/2 h-0.5 bg-accent z-0"
          animate={{
            width: step === 0 ? "20%" : step === 1 ? "60%" : "95%"
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />

        <div className="grid grid-cols-3 gap-2 relative z-10">
          {nodes.map((node, i) => {
            const isCurrent = step === i;
            const isSelected = activeNode === i;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(i)}
                className={`p-2 rounded-xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between h-20 ${
                  isSelected
                    ? "bg-bg-card border border-accent shadow-md shadow-accent/15 ring-1 ring-accent/30"
                    : "bg-bg-secondary/90 border border-border/80 hover:border-border-accent"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isCurrent
                        ? "bg-emerald-400 animate-ping"
                        : "bg-text-muted/40"
                    }`}
                  />
                  <span className="text-[9px] text-text-muted uppercase tracking-tight">
                    {node.latency}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-[11px] text-text-primary leading-tight truncate">
                    {node.name}
                  </div>
                  <div className="text-[9px] text-text-muted capitalize">
                    {node.type}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Node Inspector */}
      <div className="p-2.5 rounded-xl bg-bg-secondary/70 border border-border/70 text-[11px]">
        <div className="flex items-center justify-between text-text-muted text-[10px] mb-1">
          <span className="uppercase font-bold text-accent">
            Active Node Payload
          </span>
          <span>{nodes[activeNode].name}</span>
        </div>
        <p className="font-sans text-text-secondary text-xs leading-relaxed">
          {nodes[activeNode].detail}
        </p>
      </div>
    </div>
  );
}

// ── 3. Strobe: Frame Skip & Scene Detection Inspector ─────────────────
export function FrameSkipWidget() {
  const [currentFrame, setCurrentFrame] = useState<number>(42);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const totalFrames = 120;
  const keyFrames = [1, 38, 76, 114];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev >= totalFrames ? 1 : prev + 3));
    }, 150);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const isKey = keyFrames.some((k) => Math.abs(k - currentFrame) <= 2);

  return (
    <div className="flex flex-col h-full justify-between gap-3 font-mono text-xs">
      {/* Top Telemetry Header */}
      <div className="flex items-center justify-between pb-2 border-b border-border/50">
        <div className="flex items-center gap-1.5 text-accent font-semibold">
          <Activity size={13} className="text-accent" />
          <span>ONNX Video Engine</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
            91.4% Frames Skipped
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1 rounded-md bg-bg-secondary hover:bg-bg-card text-text-muted hover:text-text-primary transition-colors cursor-pointer"
            title={isPlaying ? "Pause Video Stream" : "Play Video Stream"}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
          </button>
        </div>
      </div>

      {/* Frame Scrubber Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-text-muted">
          <span>Frame: {String(currentFrame).padStart(4, "0")} / {totalFrames}</span>
          <span className={isKey ? "text-accent font-bold" : "text-text-muted"}>
            {isKey ? "⚡ Scene Change Detected" : "⏩ Redundant (Bypassed)"}
          </span>
        </div>

        {/* Timeline Visualizer with Keyframe Pins */}
        <div className="relative h-6 bg-bg-secondary rounded-lg border border-border/80 p-1 flex items-center overflow-hidden">
          {/* Keyframe Markers */}
          {keyFrames.map((kf) => (
            <div
              key={kf}
              className="absolute top-1 bottom-1 w-1 bg-accent rounded-full z-10 opacity-75"
              style={{ left: `${(kf / totalFrames) * 100}%` }}
              title={`Keyframe #${kf}`}
            />
          ))}

          {/* Current Frame Cursor */}
          <motion.div
            className="absolute top-0.5 bottom-0.5 w-2 bg-emerald-400 rounded-sm shadow-md shadow-emerald-400/50 z-20"
            style={{ left: `${(currentFrame / totalFrames) * 100}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </div>

      {/* Real-time Hardware Telemetry */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="p-2 rounded-lg bg-bg-secondary/60 border border-border/60 text-center">
          <div className="text-[9px] text-text-muted uppercase">Latency</div>
          <div className="text-xs font-bold text-text-primary mt-0.5">8.4 ms</div>
        </div>
        <div className="p-2 rounded-lg bg-bg-secondary/60 border border-border/60 text-center">
          <div className="text-[9px] text-text-muted uppercase">Engine</div>
          <div className="text-xs font-bold text-accent mt-0.5">C++17 / ONNX</div>
        </div>
        <div className="p-2 rounded-lg bg-bg-secondary/60 border border-border/60 text-center">
          <div className="text-[9px] text-text-muted uppercase">Model</div>
          <div className="text-xs font-bold text-text-primary mt-0.5">CLIP-ViT</div>
        </div>
      </div>
    </div>
  );
}

// ── 4. IndoorNav BLE: GPS-Free Radar & Kalman Filter Triangulation ────
export function BleRadarWidget() {
  const [activeBeacon, setActiveBeacon] = useState<number>(0);

  const beacons = [
    { id: "B1", x: 25, y: 28, rssi: "-54 dBm", dist: "2.4m" },
    { id: "B2", x: 75, y: 32, rssi: "-62 dBm", dist: "3.8m" },
    { id: "B3", x: 50, y: 78, rssi: "-58 dBm", dist: "2.9m" }
  ];

  return (
    <div className="flex flex-col h-full justify-between gap-3 font-mono text-xs">
      {/* Telemetry Header */}
      <div className="flex items-center justify-between pb-2 border-b border-border/50">
        <div className="flex items-center gap-1.5 text-accent font-semibold">
          <Radio size={13} className="text-accent animate-pulse" />
          <span>BLE Trilateration Matrix</span>
        </div>
        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 font-semibold">
          Kalman Filter: 0.18m Err
        </span>
      </div>

      {/* Mini Radar Canvas View */}
      <div className="relative h-28 w-full bg-bg-secondary/90 rounded-xl border border-border/80 overflow-hidden flex items-center justify-center">
        {/* Radar concentric rings */}
        <div className="absolute w-24 h-24 rounded-full border border-border/40" />
        <div className="absolute w-16 h-16 rounded-full border border-border/30" />
        <div className="absolute w-8 h-8 rounded-full border border-accent/20" />

        {/* Beacons on the floor map */}
        {beacons.map((b, idx) => (
          <div
            key={b.id}
            onClick={() => setActiveBeacon(idx)}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ left: `${b.x}%`, top: `${b.y}%` }}
          >
            {/* Beacon Pulse Ring */}
            <div className="absolute -inset-2 rounded-full bg-accent/20 animate-ping opacity-75 pointer-events-none" />
            <div
              className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold ${
                activeBeacon === idx
                  ? "bg-accent text-white shadow-lg shadow-accent/50 scale-110"
                  : "bg-bg-card border border-accent/40 text-accent"
              } transition-transform`}
            >
              {b.id}
            </div>
          </div>
        ))}

        {/* User Location Waypoint Pin */}
        <div className="absolute left-[48%] top-[45%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-white shadow-md shadow-emerald-400/80 animate-pulse" />
          <span className="text-[8px] bg-bg-primary/90 px-1 rounded text-emerald-400 font-bold mt-0.5 border border-emerald-500/30">
            User [X:14.2, Y:8.7]
          </span>
        </div>
      </div>

      {/* Active Beacon Telemetry readout */}
      <div className="flex items-center justify-between p-2 rounded-lg bg-bg-secondary/60 border border-border/60 text-[10px]">
        <div className="flex items-center gap-1.5 text-text-muted">
          <span>Beacon {beacons[activeBeacon].id}:</span>
          <span className="text-text-primary font-bold">{beacons[activeBeacon].rssi}</span>
        </div>
        <div className="flex items-center gap-1.5 text-text-muted">
          <span>Est. Distance:</span>
          <span className="text-accent font-bold">{beacons[activeBeacon].dist}</span>
        </div>
      </div>
    </div>
  );
}
