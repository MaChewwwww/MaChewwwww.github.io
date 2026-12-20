import { assetUrl } from '../lib/utils';

export interface TechLogoMeta {
  slug: string;
  invertInDark?: boolean;
}

/**
 * Maps canonical technology names and common project-level aliases to self-hosted SVG logos
 * stored under public/icons/tech/.
 */
const TECH_LOGO_REGISTRY: Record<string, TechLogoMeta> = {
  // Backend
  python: { slug: 'python' },
  'c++': { slug: 'cplusplus' },
  'c#': { slug: 'csharp' },
  php: { slug: 'php' },
  javascript: { slug: 'javascript' },
  typescript: { slug: 'typescript' },
  'restful apis': { slug: 'restful-apis' },
  blockchain: { slug: 'blockchain' },
  web3: { slug: 'blockchain' },
  rabbitmq: { slug: 'rabbitmq' },
  'node.js': { slug: 'nodejs' },
  nodejs: { slug: 'nodejs' },
  express: { slug: 'express', invertInDark: true },
  solidity: { slug: 'solidity', invertInDark: true },
  cobol: { slug: 'cobol' },
  sqlalchemy: { slug: 'sqlalchemy' },
  'sqlalchemy orm': { slug: 'sqlalchemy' },
  customtkinter: { slug: 'python' },
  tkinter: { slug: 'python' },

  // Frontend
  html5: { slug: 'html5' },
  css3: { slug: 'css3' },
  bootstrap: { slug: 'bootstrap' },
  'tailwind css': { slug: 'tailwindcss' },
  tailwindcss: { slug: 'tailwindcss' },
  'shadcn ui': { slug: 'shadcn', invertInDark: true },
  shadcn: { slug: 'shadcn', invertInDark: true },
  react: { slug: 'react' },
  'react 19': { slug: 'react' },
  'framer motion': { slug: 'framer-motion' },
  'alpine.js': { slug: 'alpinejs' },
  vite: { slug: 'vite' },
  'leaflet.js': { slug: 'leaflet' },
  leaflet: { slug: 'leaflet' },
  recharts: { slug: 'recharts' },
  'recharts data viz': { slug: 'recharts' },
  'three.js': { slug: 'threejs', invertInDark: true },
  dart: { slug: 'dart' },
  flutterflow: { slug: 'flutter' },
  flutter: { slug: 'flutter' },

  // Database
  mysql: { slug: 'mysql' },
  postgresql: { slug: 'postgresql' },
  'postgresql / mariadb': { slug: 'postgresql' },
  pgvector: { slug: 'postgresql' },
  postgis: { slug: 'postgresql' },
  sqlite: { slug: 'sqlite' },
  redis: { slug: 'redis' },
  'google cloud sql': { slug: 'gcp-sql' },
  'google cloud storage': { slug: 'gcp-storage' },
  minio: { slug: 'minio' },
  rustfs: { slug: 'rustfs' },
  'supabase storage': { slug: 'supabase' },
  'firebase storage': { slug: 'firebase' },
  mongodb: { slug: 'mongodb' },
  supabase: { slug: 'supabase' },
  'supabase auth': { slug: 'supabase' },
  prisma: { slug: 'prisma', invertInDark: true },
  'prisma orm': { slug: 'prisma', invertInDark: true },
  clickhouse: { slug: 'clickhouse' },
  mariadb: { slug: 'mariadb' },
  firebase: { slug: 'firebase' },
  meilisearch: { slug: 'meilisearch' },

  // Frameworks
  django: { slug: 'django' },
  laravel: { slug: 'laravel' },
  'asp.net': { slug: 'dotnet' },
  fastapi: { slug: 'fastapi' },
  'next.js': { slug: 'nextjs', invertInDark: true },
  'next.js 16': { slug: 'nextjs', invertInDark: true },
  expo: { slug: 'expo', invertInDark: true },
  'react native': { slug: 'react' },
  'react native (expo)': { slug: 'expo', invertInDark: true },

  // DevOps & Cloud
  docker: { slug: 'docker' },
  'docker compose': { slug: 'docker' },
  'docker & nginx': { slug: 'docker' },
  github: { slug: 'github', invertInDark: true },
  'github actions': { slug: 'github-actions' },
  'google cloud': { slug: 'googlecloud' },
  'google cloud vision': { slug: 'googlecloud' },
  'digital ocean': { slug: 'digitalocean' },
  contabo: { slug: 'contabo' },
  azure: { slug: 'azure' },
  'azure vm': { slug: 'azure' },
  vercel: { slug: 'vercel', invertInDark: true },
  'redis upstash': { slug: 'upstash' },
  railway: { slug: 'railway', invertInDark: true },
  grafana: { slug: 'grafana' },
  loki: { slug: 'loki' },
  prometheus: { slug: 'prometheus' },
  nginx: { slug: 'nginx' },
  caddy: { slug: 'caddy' },
  hostinger: { slug: 'hostinger' },

  // AI & Machine Learning
  opencv: { slug: 'opencv' },
  ultralytics: { slug: 'ultralytics' },
  roboflow: { slug: 'roboflow' },
  pandas: { slug: 'pandas' },
  numpy: { slug: 'numpy' },
  'insightface.ai': { slug: 'insightface' },
  'gemini ai': { slug: 'gemini' },
  'gemini ai api': { slug: 'gemini' },
  'google gemini ai': { slug: 'gemini' },
  'gemini 2.5 flash': { slug: 'gemini' },
  gemini: { slug: 'gemini' },
  prophet: { slug: 'prophet' },
  xgboost: { slug: 'xgboost' },
  ollama: { slug: 'ollama', invertInDark: true },
  openclaw: { slug: 'openclaw' },
  'tensorflow.js': { slug: 'tensorflow' },
  'face-api.js': { slug: 'tensorflow' },

  // AI-Assisted Programming
  'github copilot': { slug: 'github-copilot', invertInDark: true },
  'google antigravity': { slug: 'antigravity' },
  chatgpt: { slug: 'chatgpt' },
  openai: { slug: 'chatgpt' },
  claude: { slug: 'claude' },
  deepseek: { slug: 'deepseek' },
  featherless: { slug: 'featherless' },
  codex: { slug: 'codex', invertInDark: true },

  // Trading, Testing & Verification
  'alpaca api': { slug: 'alpaca' },
  pytest: { slug: 'pytest' },
  vitest: { slug: 'vitest' },
  playwright: { slug: 'playwright' },

  // Security & Validation
  jwt: { slug: 'jwt' },
  pyjwt: { slug: 'jwt' },
  'jwt authentication': { slug: 'jwt' },
  zod: { slug: 'zod' },
  'auth.js': { slug: 'authjs' },
  'auth.js (nextauth)': { slug: 'authjs' },
  'better auth': { slug: 'betterauth', invertInDark: true },

  // Media, Geospatial, Search & Algorithms
  sharp: { slug: 'sharp' },
  'brevo smtp': { slug: 'brevo' },
  'challonge api': { slug: 'challonge' },
  'osrm api': { slug: 'osrm' },
  'nominatim geocoding': { slug: 'nominatim' },
  'holt-winters algorithm': { slug: 'timeseries' },
  'arima (optional)': { slug: 'timeseries' },
  'vector embeddings': { slug: 'vector-embeddings' },
  'cosine similarity': { slug: 'cosine-similarity' },
  'fuzzy algorithm': { slug: 'fuzzy' },
};

export interface ResolvedTechLogo {
  src: string;
  invertInDark: boolean;
}

export function getTechLogo(techName: string): ResolvedTechLogo | null {
  const key = techName.trim().toLowerCase();
  const entry = TECH_LOGO_REGISTRY[key];
  if (!entry) return null;
  return {
    src: assetUrl(`icons/tech/${entry.slug}.svg`),
    invertInDark: Boolean(entry.invertInDark),
  };
}
