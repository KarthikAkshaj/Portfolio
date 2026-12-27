export interface TimelineEntryData {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  tags?: string[];
}

export const timelineEntries: TimelineEntryData[] = [
  {
    year: "2022 – Present",
    title: "B.Tech in Computer Science",
    subtitle: "IIIT Lucknow",
    description:
      "Pursuing B.Tech CS at Indian Institute of Information Technology Lucknow. Built rigorous foundations in data structures, algorithms, operating systems, and computer architecture. Reached Codeforces Expert and CodeChef 5-Star with top-100 global ranks.",
    tags: ["C++", "Algorithms", "Data Structures", "System Design"],
  },
  {
    year: "Oct 2023",
    title: "Open Source Contributor",
    subtitle: "Hacktoberfest",
    description:
      "Contributed to global open-source software, successfully merging 8+ pull requests into production codebases serving 1,000+ active users.",
    tags: ["Open Source", "Git", "TypeScript", "Code Review"],
  },
  {
    year: "Aug 2024 – Dec 2024",
    title: "Software Developer Intern",
    subtitle: "reMedi (Remote)",
    description:
      "Built production RAG (Retrieval-Augmented Generation) pipelines grounding LLM responses in proprietary corpora to eliminate hallucinations. Designed document ingestion workflows (parsing, chunking, vector indexing) and engineered prompt strategies that cut inference token costs at scale.",
    tags: ["RAG", "Vector DBs", "LLMs", "Prompt Engineering", "Python"],
  },
  {
    year: "Jan 2025 – Jun 2025",
    title: "Research Intern – Indoor Navigation",
    subtitle: "IIIT Lucknow",
    description:
      "Conducted applied ML research on GPS-free indoor localization. Improved BLE tracking accuracy by 45–60% using Unscented Kalman Filters (UKF) and Random Forest ensembles for signal denoising. Built GeoJSON floor map pipelines with A* graph routing for smart accessibility guidance.",
    tags: ["Unscented Kalman Filters", "Random Forests", "BLE", "A* Routing", "GeoJSON"],
  },
  {
    year: "Jul 2025 – Jul 2026",
    title: "Shipping Products & Placement Grind",
    subtitle: "Full-Stack & Placements",
    description:
      "Survived the campus placement grind while architecting full-stack products (Easy-Clicks & OwnChef), solving DSA problems by day and shipping production systems by night.",
    tags: ["Full-Stack", "DSA & Placements", "SvelteKit 5", "Next.js", "PostgreSQL"],
  },
  {
    year: "Jul 2026 – Jan 2027",
    title: "The Loading Screen Before Amazon",
    subtitle: "Exploring the Open World",
    description:
      "Took some time between college and work to learn new things, explore life beyond the code editor and build Marquee, a home for everything I watch and play.",
    tags: ["Marquee", "Exploring", "Learning", "Next.js", "Supabase"],
  },
  {
    year: "Jan 2027",
    title: "Incoming Software Development Engineer",
    subtitle: "Amazon",
    description: "Starting at Amazon in January 2027.",
  },
];
