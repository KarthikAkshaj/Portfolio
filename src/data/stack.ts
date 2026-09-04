export type StackCategory = "Languages" | "Frameworks & Tools" | "Databases & ML";

export interface StackItemData {
  name: string;
  icon: string;
  category: StackCategory;
  level?: "Core" | "Advanced" | "Production";
  usedIn?: string;
}

export const categories: StackCategory[] = [
  "Languages",
  "Frameworks & Tools",
  "Databases & ML",
];

export const stackItems: StackItemData[] = [
  // Languages
  {
    name: "C++",
    icon: "c++",
    category: "Languages",
    level: "Core",
    usedIn: "Codeforces Expert (1600+) & CodeChef 5★",
  },
  {
    name: "Python",
    icon: "python",
    category: "Languages",
    level: "Core",
    usedIn: "Strobe (Video Intelligence) & IndoorNav BLE",
  },
  {
    name: "TypeScript",
    icon: "typescript",
    category: "Languages",
    level: "Production",
    usedIn: "OwnChef & Easy-Clicks Full-Stack Codebases",
  },
  {
    name: "JavaScript",
    icon: "js",
    category: "Languages",
    level: "Production",
    usedIn: "Modern Web Apps & Interactive Motion Systems",
  },
  {
    name: "Java",
    icon: "java",
    category: "Languages",
    level: "Advanced",
    usedIn: "Data Structures, OOP & Spring Boot Backends",
  },
  {
    name: "HTML/CSS",
    icon: "html5",
    category: "Languages",
    level: "Production",
    usedIn: "Custom Design Tokens & Responsive Layouts",
  },

  // Frameworks & Tools
  {
    name: "SvelteKit",
    icon: "sveltejs",
    category: "Frameworks & Tools",
    level: "Production",
    usedIn: "OwnChef (SSR, Drizzle ORM & 60% Pantry Match)",
  },
  {
    name: "Next.js",
    icon: "nextjs",
    category: "Frameworks & Tools",
    level: "Production",
    usedIn: "Easy-Clicks (Visual Workflow Builder & Stripe)",
  },
  {
    name: "React",
    icon: "react",
    category: "Frameworks & Tools",
    level: "Production",
    usedIn: "Interactive Node Canvases & Motion Interfaces",
  },
  {
    name: "FastAPI",
    icon: "fastapi",
    category: "Frameworks & Tools",
    level: "Advanced",
    usedIn: "High-Performance Python Microservices & APIs",
  },
  {
    name: "Spring Boot",
    icon: "spring",
    category: "Frameworks & Tools",
    level: "Advanced",
    usedIn: "Enterprise Java Services & REST Architecture",
  },
  {
    name: "Node.js",
    icon: "nodejs",
    category: "Frameworks & Tools",
    level: "Production",
    usedIn: "Backend APIs & Pluggable Workflow Executors",
  },
  {
    name: "Docker",
    icon: "docker",
    category: "Frameworks & Tools",
    level: "Production",
    usedIn: "Containerized Microservices & Local Dev Pipelines",
  },
  {
    name: "Git",
    icon: "git",
    category: "Frameworks & Tools",
    level: "Core",
    usedIn: "8+ Merged Open Source PRs & Version Control",
  },
  {
    name: "Kafka",
    icon: "apache",
    category: "Frameworks & Tools",
    level: "Advanced",
    usedIn: "Distributed Event Streaming & Async Pipelines",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss",
    category: "Frameworks & Tools",
    level: "Production",
    usedIn: "Modern Porcelain Design Systems & Dark Modes",
  },

  // Databases & ML
  {
    name: "PostgreSQL",
    icon: "postgresql",
    category: "Databases & ML",
    level: "Production",
    usedIn: "OwnChef (13-Table Schema, Indexes & Drizzle)",
  },
  {
    name: "MongoDB",
    icon: "mongodb",
    category: "Databases & ML",
    level: "Advanced",
    usedIn: "Document Stores & Flexible NoSQL Schemas",
  },
  {
    name: "MySQL",
    icon: "mysql",
    category: "Databases & ML",
    level: "Production",
    usedIn: "Relational Schemas & Parameterized SQL Queries",
  },
  {
    name: "LLMs & Prompting",
    icon: "gemini",
    category: "Databases & ML",
    level: "Production",
    usedIn: "Easy-Clicks AI Extraction & Structured Outputs",
  },
  {
    name: "RAG",
    icon: "rag",
    category: "Databases & ML",
    level: "Production",
    usedIn: "reMedi Internship (Document Ingestion & Retrieval)",
  },
  {
    name: "Vector DBs",
    icon: "vectordb",
    category: "Databases & ML",
    level: "Production",
    usedIn: "reMedi Internship (Chunking & Semantic Search)",
  },
  {
    name: "PyTorch",
    icon: "pytorch",
    category: "Databases & ML",
    level: "Advanced",
    usedIn: "Multimodal Embeddings & ML Feature Extraction",
  },
  {
    name: "OpenCV",
    icon: "opencv",
    category: "Databases & ML",
    level: "Advanced",
    usedIn: "Strobe (Real-Time Video Scene Detection)",
  },
];
