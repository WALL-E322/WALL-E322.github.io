// Language-independent facts. Translated text lives in src/i18n/{en,fa}.ts, keyed by the same slugs.

export const contact = {
  email: "omidomidian6113@gmail.com",
  phone: "+989367618687",
  phoneDisplay: "+98 936 761 8687",
  telegram: "WALL_E322",
  github: "https://github.com/WALL-E322",
  linkedin: "https://www.linkedin.com/in/omid-omidian/",
  cv: "/cv/Omid-Omidian-AI-Engineer.pdf",
};

export type ProjectMeta = {
  slug: string;
  cover: string;
  accent: string; // one of the seven-khan accents in style.md
  stack: string[];
  links: { href: string; label: string }[];
  privateCode?: boolean;
  demo?: string; // playable demo embedded in the modal
};

// Order matters: the playable game first, then the biggest system.
export const projects: ProjectMeta[] = [
  {
    slug: "pol-vazhe",
    cover: "/art/covers/pol-vazhe.webp",
    accent: "var(--color-k1)",
    stack: ["Flutter", "Dart", "Riverpod", "HTML/CSS/JS", "SEO"],
    links: [
      { href: "https://polvazhe.ir/", label: "polvazhe.ir" },
      { href: "https://cafebazaar.ir/app/ir.omidomidian.polvazhe", label: "Cafe Bazaar" },
      { href: "https://myket.ir/app/ir.omidomidian.polvazhe", label: "Myket" },
    ],
    demo: "/pol-vazhe/demo/index.html",
  },
  {
    slug: "connection-management",
    cover: "/art/covers/connection-management.webp",
    accent: "var(--color-k5)",
    stack: ["React", "TypeScript", "Vite", "FastAPI", "PostgreSQL", "Docker", "Nginx"],
    links: [],
    privateCode: true,
  },
  {
    slug: "ai-support-agents",
    cover: "/art/covers/ai-support-agents.webp",
    accent: "var(--color-k3)",
    stack: ["Python", "Flask", "OpenRouter", "PostgreSQL", "Telegram Bot API", "Vanilla JS"],
    links: [],
    privateCode: true,
  },
  {
    slug: "price-tracker",
    cover: "/art/covers/price-tracker.webp",
    accent: "var(--color-k3)",
    stack: ["Python", "FastAPI", "PostgreSQL", "OpenRouter", "Docker"],
    links: [],
    privateCode: true,
  },
  {
    slug: "storefront",
    cover: "/art/covers/storefront.webp",
    accent: "var(--color-k2)",
    stack: ["WordPress", "WooCommerce", "PHP", "JavaScript / Canvas", "Python"],
    links: [{ href: "https://connection-holding.com", label: "connection-holding.com" }],
    privateCode: true,
  },
  {
    slug: "filament-warehouse",
    cover: "/art/covers/filament-warehouse.webp",
    accent: "var(--color-k5)",
    stack: ["FastAPI", "PostgreSQL", "Vanilla JS", "Canvas", "Docker"],
    links: [],
    privateCode: true,
  },
  {
    slug: "knowledge-retrieval",
    cover: "/art/covers/knowledge-retrieval.webp",
    accent: "var(--color-k3)",
    stack: ["Python", "Ollama", "Qdrant", "MongoDB", "Neo4j", "Dash"],
    links: [],
    privateCode: true,
  },
  {
    slug: "resume-and-pipelines",
    cover: "/art/covers/resume-and-pipelines.webp",
    accent: "var(--color-k6)",
    stack: ["Python", "LLM APIs", "Streamlit", "PySpark", "Delta Lake", "ClickHouse", "Metabase"],
    links: [],
    privateCode: true,
  },
];

export const skillIcons: Record<string, string> = {
  ai: "/art/icons/ai.webp",
  backend: "/art/icons/backend.webp",
  frontend: "/art/icons/frontend.webp",
  data: "/art/icons/data.webp",
  integrations: "/art/icons/integrations.webp",
  devops: "/art/icons/devops.webp",
};
