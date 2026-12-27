export interface ProjectData {
  title: string;
  subtitle: string;
  category: "fullstack" | "systems";
  whatItDoes: string;
  problemItSolves: string;
  description: string[];
  tech: string[];
  metrics: string[];
  github?: string;
  live?: string;
  period: string;
  featured?: boolean;
}

export const projects: ProjectData[] = [
  {
    title: "Marquee",
    subtitle: "Cinematic media tracker",
    category: "fullstack",
    featured: true,
    whatItDoes:
      "A multi-user web app that tracks anime, films, series, games, and custom shelves in one unified library.",
    problemItSolves:
      "Replaces scattered notes and Word documents with a single searchable, organized media library.",
    description: [
      "Built a recommendation system that ranks titles from ratings, tags, and user actions, with mood-based search across TMDB, AniList, and IGDB",
      "Imports lists from .docx, .xlsx, .csv, MyAnimeList XML, and more, with deduplication, fuzzy cover matching, and franchise detection",
      "Secured user data with Postgres row level security, Zod-validated Server Actions, and a per-request Content Security Policy",
    ],
    tech: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    metrics: [],
    github: "https://github.com/KarthikAkshaj/Marquee",
    live: "https://getmarquee.vercel.app",
    period: "Sep 2026 – Present",
  },
  {
    title: "OwnChef",
    subtitle: "Smart Recipe Discovery & Pantry Sharing Platform",
    category: "fullstack",
    featured: true,
    whatItDoes:
      "Helps you cook great meals with whatever ingredients you already have at home. Enter your pantry items, and it instantly suggests ranked recipes matching what you have.",
    problemItSolves:
      "Saves time, reduces food waste, and takes the daily guesswork out of cooking by finding delicious recipes based on your existing ingredients.",
    description: [
      "Instant recipe matching based on available pantry ingredients",
      "Cross-filter by cuisine, dietary preferences, and cooking time",
      "Clean recipe creator and community sharing experience",
    ],
    tech: ["SvelteKit 5", "TypeScript", "PostgreSQL", "Drizzle ORM", "Supabase", "Tailwind CSS"],
    metrics: ["⚡ Instant Recipe Match", "🥗 60% Pantry Match Engine", "🔒 Secure Auth"],
    github: "https://github.com/KarthikAkshaj",
    period: "Jun 2025 – Present",
  },
  {
    title: "Easy-Clicks",
    subtitle: "Visual Node-Based Workflow Automation Tool",
    category: "fullstack",
    featured: true,
    whatItDoes:
      "A drag-and-drop visual canvas to connect web scrapers, APIs, and AI tools into automated workflows without writing custom scripts every time.",
    problemItSolves:
      "Automates tedious repetitive data extraction and online tasks into visual pipelines that anyone can configure and run in seconds.",
    description: [
      "Drag-and-drop node canvas for custom automated workflows",
      "Built-in executors for web scraping, APIs, and AI text extraction",
      "Integrated billing and access control for monetized pipelines",
    ],
    tech: ["Next.js", "TypeScript", "Prisma ORM", "Stripe", "Tailwind CSS"],
    metrics: ["🔄 Drag-and-Drop Canvas", "⚡ Automated Web Scrapers", "💳 Built-in Stripe Billing"],
    github: "https://github.com/KarthikAkshaj",
    period: "Jan 2025 – Feb 2025",
  },
  {
    title: "Strobe",
    subtitle: "Smart Video Captioning & Scene Change Detection",
    category: "systems",
    featured: true,
    whatItDoes:
      "An intelligent video analyzer that automatically detects when scenes change and generates accurate semantic captions in real time.",
    problemItSolves:
      "Analyzes long videos efficiently by skipping identical frames and only processing key scene moments, drastically reducing compute time.",
    description: [
      "Real-time scene change detection across diverse video formats",
      "Skips >90% of redundant frames to process video in seconds",
      "Automated semantic video indexing and caption search",
    ],
    tech: ["Python", "OpenCV", "CLIP AI", "C++17", "ONNX Runtime"],
    metrics: ["⏩ 90%+ Faster Processing", "🎬 Real-time Scene Detection", "🔍 Semantic Video Search"],
    github: "https://github.com/KarthikAkshaj",
    period: "Jan 2026 – Present",
  },
  {
    title: "IndoorNav BLE",
    subtitle: "GPS-Free Indoor Positioning & Navigation System",
    category: "systems",
    featured: true,
    whatItDoes:
      "Provides accurate turn-by-turn indoor directions inside large buildings where regular GPS cannot reach, using Bluetooth beacons and smart floor plans.",
    problemItSolves:
      "Makes navigating large buildings like airports, malls, and campus complexes easy and reliable by filtering out signal noise for smooth navigation.",
    description: [
      "Real-time indoor position tracking using Bluetooth beacons",
      "Smart floor map routing for optimal walking paths",
      "Reliable signal filtering for steady navigation indoors",
    ],
    tech: ["Python", "Bluetooth Beacons", "Kalman Filters", "GeoJSON", "Graph Algorithms"],
    metrics: ["📍 GPS-Free Indoor Tracking", "🗺️ Interactive Floor Maps", "📈 50%+ Signal Stability"],
    github: "https://github.com/KarthikAkshaj",
    period: "Jan 2025 – Jun 2025",
  },
];
