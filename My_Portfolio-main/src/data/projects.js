// Single source of truth for projects.
//
// Every claim below is traceable to the project's own repository (README,
// package.json, source tree) or to the owner's résumé. Do not add features,
// metrics or test counts that are not in those sources.
//
// links.live  -> only set when the owner has confirmed the URL works.
// image.src   -> null means "use the typographic cover artwork". Put a real
//                screenshot path here (e.g. '/projects/audit-chat.png') to replace it.
// hidden      -> true keeps a project in this file but off the page.

export const TECH = {
  nextjs: 'Next.js',
  react: 'React',
  typescript: 'TypeScript',
  node: 'Node.js',
  express: 'Express.js',
  nestjs: 'NestJS',
  postgres: 'PostgreSQL',
  prisma: 'Prisma',
  jwt: 'JWT',
  openai: 'OpenAI API',
  gemini: 'Gemini API',
  'ai-sdk': 'Vercel AI SDK',
  inngest: 'Inngest',
  playwright: 'Playwright',
  pdfkit: 'PDFKit',
  vitest: 'Vitest',
  jest: 'Jest',
  axe: 'axe-core',
  webgl: 'WebGL / GLSL',
  zod: 'Zod',
  reactflow: 'React Flow',
  zustand: 'Zustand',
  tailwind: 'Tailwind CSS',
  vite: 'Vite',
  recharts: 'Recharts',
  stripe: 'Stripe',
  socketio: 'Socket.IO',
  cheerio: 'Cheerio',
  rest: 'REST API',
  validation: 'Input validation',
  redis: 'Redis',
  docker: 'Docker',
  bullmq: 'BullMQ',
  cloudinary: 'Cloudinary',
  pgvector: 'pgvector',
}

const gh = (repo) => `https://github.com/Ibrahim2372003/${repo}`

export const projects = [
  {
    slug: 'ai-seo-audit-chat',
    name: 'AI SEO Audit Chat',
    kind: 'flagship',
    year: 'FlyRank capstone',
    summary:
      'A streaming AI chat that audits a page’s SEO fundamentals and returns structured, scored findings.',
    description:
      'Describe a page or paste its meta content and the app calls a tool that extracts and scores SEO signals against a fixed checklist, then explains the findings in plain language. Results render as real components, a score badge and a pass/fail table, instead of raw JSON.',
    features: [
      'Scores title, meta description, canonical, Open Graph, Twitter card and robots signals from 0 to 100.',
      'Streams the model’s explanation alongside a structured results table.',
      'Optional AI metadata suggestions with copy buttons; it never edits or publishes the audited site.',
      'Asks for explicit confirmation before re-scanning a URL that was already audited.',
    ],
    highlights: [
      'Tool calling with schema-validated output (Zod) rather than parsing free text.',
      'IP-based rate limiting, input validation, streaming timeouts and error handling.',
      'Accessible AI interaction: aria-live announcements, keyboard-operable controls, visible focus; checked with WAVE and axe.',
      'Custom WebGL/GLSL hero that responds to time, resolution and pointer, with a reduced-motion fallback.',
      'Automated tests (Vitest, Playwright) and production-build validation.',
    ],
    tech: ['nextjs', 'typescript', 'ai-sdk', 'gemini', 'zod', 'webgl', 'vitest', 'playwright', 'axe', 'validation'],
    status: { label: 'Live demo', tone: 'live' },
    image: { src: '/projects/ai-seo-audit-chat.png', alt: 'AI SEO Audit Chat: audit assistant asking for a page URL to audit' },
    cover: { variant: 'grid', tone: 'ink', word: 'Audit' },
    links: { github: gh('AI-Audit-Chat'), live: 'https://ai-audit-chat.vercel.app' },
  },
  {
    slug: 'job-hunt-command-center',
    name: 'Job Hunt Command Center',
    kind: 'flagship',
    year: 'FlyRank capstone',
    summary:
      'A full-stack job-search tracker with AI-assisted resume tailoring and background PDF reports.',
    description:
      'A dashboard for organising job applications, tracking status changes and follow-ups. An Express and Prisma API with JWT authentication keeps each user’s data private, and an AI step tailors a resume to a given application.',
    features: [
      'Sign-up and login with JWT; every application is scoped to its owner.',
      'Track applications, status changes and follow-ups.',
      'AI-assisted resume tailoring through the Gemini API.',
      'Asynchronous PDF report: the API replies 202 immediately, an in-process background job renders the PDF with pdfkit, and the client polls pending, done or failed.',
    ],
    highlights: [
      'REST API with input validation, structured error handling and PostgreSQL persistence via Prisma.',
      'Idempotent report requests: a repeated request does not enqueue a second job, and a failed job can be retried.',
      'Ownership checks return 404 for other users’ records.',
    ],
    tech: ['react', 'vite', 'node', 'express', 'postgres', 'prisma', 'jwt', 'gemini', 'pdfkit', 'rest', 'validation'],
    status: { label: 'Live demo', tone: 'live' },
    image: { src: '/projects/job-hunt-command-center.png', alt: 'Job Hunt Command Center: login page of the live demo' },
    cover: { variant: 'rows', tone: 'paper', word: 'Track' },
    links: {
      github: gh('Job-Hunt-Command-Center'),
      live: 'https://job-hunt-command-center-64jw.vercel.app',
    },
  },
  {
    slug: 'social-media-studio',
    name: 'Social Media Studio',
    kind: 'flagship',
    year: 'Personal project',
    summary:
      'Write, review, schedule and publish posts to LinkedIn and Telegram in one workspace, with an AI assistant that understands Arabic and Egyptian dialect.',
    description:
      'A social media workspace covering a post from first draft to published: campaigns, versioned drafts, an AI assistant that only suggests, an approval round before anything goes out, scheduling through a separate worker, and publishing with idempotency and retries. LinkedIn and Telegram are real destinations; the other platforms run against a deterministic mock adapter. The interface is RTL-first and handles mixed Arabic and English text.',
    features: [
      'One draft, per-platform character limits, and an adapt step that reshapes the text for X, LinkedIn or Instagram.',
      'Seven AI operations (correct, improve, review, explain, alternatives, adapt, hashtags). A post changes only when the user accepts a suggestion.',
      'Every save is a version, and an AI suggestion is built on the saved version it will replace.',
      'Approval before publishing: draft, ready, pending approval, approved, scheduled.',
      'Media goes from the browser straight to Cloudinary: images to 10 MB (PNG, JPEG, WebP, GIF), MP4 video to 100 MB and 15 minutes.',
      'Scheduled posts are published by a separate BullMQ worker. PostgreSQL is the source of truth, so losing Redis loses nothing a sweep cannot rebuild.',
    ],
    highlights: [
      'One delivery per destination, each with its own state machine, idempotency keys, Retry-After handling, bounded backoff and a reconciliation-required state instead of a silent duplicate post.',
      'Built and run on free tiers end to end: Render for the API, Neon for PostgreSQL, Cloudflare Pages for the dashboard, with a render.yaml blueprint as the whole API configuration.',
      'Arabic first: RTL layout, Arabic punctuation, mixed-direction text, and an assistant that keeps the dialect you wrote in.',
      'The AI assistant sits behind a provider interface: the public demo runs a rule-based provider, and the docs cover plugging in a model.',
      'The public demo runs without the worker and without platform credentials, so scheduling and publishing are shown but not executed.',
      'GitHub Actions CI runs lint, format check, typecheck, build and the full test suite against PostgreSQL and Redis.',
    ],
    tech: ['nestjs', 'typescript', 'prisma', 'postgres', 'redis', 'bullmq', 'cloudinary', 'react', 'vite', 'tailwind', 'docker'],
    status: { label: 'Live demo', tone: 'live' },
    image: {
      src: '/projects/social-media-studio-composer.png',
      fit: 'contain',
      alt: 'Social Media Studio: the writing workspace with the AI assistant, version history and target platforms',
      extra: [
        {
          src: '/projects/social-media-studio-posts.png',
          alt: 'Social Media Studio: the posts list showing draft, ready, scheduled and approved posts',
        },
      ],
    },
    cover: { variant: 'bars', tone: 'paper', word: 'Publish' },
    links: { github: gh('social-media-studio'), live: 'https://social-media-studio-oclt.onrender.com' },
  },
  {
    slug: 'shopping-app',
    name: 'Shopping App',
    kind: 'compact',
    year: 'Personal project',
    summary: 'A NestJS marketplace API with JWT auth, product listings and Stripe Checkout.',
    description:
      'A NestJS backend with Prisma and PostgreSQL where users sign in and list products, with a React frontend folder alongside it. Its README is a single line, so this description is limited to what the code shows.',
    features: [
      'Authentication with Passport and JWT.',
      'Product endpoints, image upload and a real-time Socket.IO gateway.',
      'Stripe Checkout session creation and a webhook endpoint.',
    ],
    highlights: ['Unit tests (Jest) across the auth, users, products and checkout modules.'],
    tech: ['nestjs', 'typescript', 'prisma', 'postgres', 'jwt', 'stripe', 'socketio', 'jest', 'react', 'rest'],
    status: { label: 'Source on GitHub', tone: 'code' },
    image: { src: null, alt: '' },
    cover: { variant: 'bars', tone: 'ink', word: 'Checkout' },
    links: { github: gh('Shopping-App'), live: null },
  },
  {
    slug: 'image-article-matcher',
    name: 'Image-Article Matcher',
    kind: 'compact',
    year: 'Personal project',
    summary:
      'An AI content-mismatch guard that decides whether an image fits an article: accept, reject or review.',
    description:
      'Takes an article and an image and returns accept, reject or review. A deterministic, configurable policy layer decides the final outcome, kept separate from the model output so an AI failure never counts as acceptance.',
    features: [
      'Asynchronous job pipeline with an authenticated HTTP API and a Redis-backed queue.',
      'PostgreSQL persistence; every evaluation is stored.',
      'A matching service ranks articles for an image using pgvector embeddings.',
    ],
    highlights: [
      'The policy layer, not the model, owns the final accept/reject decision.',
    ],
    tech: ['node', 'express', 'typescript', 'react', 'postgres', 'pgvector', 'redis', 'docker', 'gemini'],
    status: { label: 'In progress', tone: 'progress' },
    image: { src: null, alt: '' },
    cover: { variant: 'grid', tone: 'tint', word: 'Match' },
    links: { github: gh('image-article-matcher'), live: null },
  },
  {
    slug: 'ai-workflow-builder',
    name: 'AI Workflow Builder',
    kind: 'compact',
    year: 'FlyRank program',
    summary:
      'A visual editor where every node is an AI yes/no decision, executed as durable background steps.',
    description:
      'Build a decision graph on a React Flow canvas, run it, and watch the path light up as each node is evaluated. Every visited node runs as its own Inngest step, and each node asks the model for exactly YES or NO.',
    features: [
      'Node-based decision graph with decision and outcome nodes.',
      'Execution through Inngest, with the run traced live on the canvas.',
      'Workflow validation before a run, plus save, load, export and import.',
      'Run history and logs panels.',
    ],
    highlights: [
      'Pure, dependency-free modules for graph traversal, validation, storage and run-state display, covered by unit tests (node --test).',
      'The model call validates its answer as YES or NO and makes one repair attempt before failing.',
    ],
    tech: ['nextjs', 'react', 'reactflow', 'inngest', 'openai', 'zod', 'zustand', 'tailwind'],
    status: { label: 'Source on GitHub', tone: 'code' },
    image: { src: null, alt: '' },
    cover: { variant: 'graph', tone: 'tint', word: 'Decide' },
    links: { github: gh('AI-Workflow-Builder'), live: null },
  },
  {
    slug: 'polite-scraper',
    name: 'Polite Scraper',
    kind: 'compact',
    year: 'FlyRank program',
    summary: 'A Node.js scraping pipeline that is careful with the site it visits and honest in its report.',
    description:
      'Downloads the first three catalogue pages of a practice site built for scraping, visits every book page, turns the HTML into schema-checked JSON, survives a broken page, and ends each run with a report.',
    features: [
      'Pipeline stages: fetch, extract, normalize, validate, store, report.',
      'Identifying User-Agent, request timeouts, a delay between requests and retries.',
      'Output validated with Zod; a deliberately broken URL is handled without crashing the run.',
    ],
    highlights: ['Unit tests for page discovery and extraction.'],
    tech: ['node', 'cheerio', 'zod'],
    status: { label: 'Source on GitHub', tone: 'code' },
    image: { src: null, alt: '' },
    cover: { variant: 'lines', tone: 'paper', word: 'Collect' },
    links: { github: gh('Polite--Scraper'), live: null },
  },
  {
    slug: 'crypto-dashboard',
    name: 'Crypto Dashboard',
    kind: 'compact',
    year: 'Course assignment',
    summary: 'A responsive React dashboard for live top-40 market data with search, sorting and charts.',
    description:
      'Pulls the top 40 cryptocurrencies from the public CoinGecko API and presents them as a searchable, sortable table with a ticker, per-coin sparklines and a detail drawer with a 7-day chart. Built with AI assistance, as its README documents.',
    features: [
      'Debounced search and sorting by rank, price, 24h change or market cap.',
      'Auto-refresh every 60 seconds with a pause toggle and manual refresh.',
      'Loading skeletons, empty state and an error state with retry.',
      'Keyboard-navigable, labelled controls, and a ticker that respects reduced motion.',
    ],
    highlights: ['Custom hooks for data fetching with abort handling and for debouncing.'],
    tech: ['react', 'vite', 'tailwind', 'recharts'],
    status: { label: 'Source on GitHub', tone: 'code' },
    image: { src: null, alt: '' },
    cover: { variant: 'spark', tone: 'tint', word: 'Chart' },
    links: { github: gh('crypto-dashboard'), live: null },
  },

  // Kept but hidden: the owner has confirmed this project exists but its
  // repository could not be found. Do not show or describe it until a verified
  // repo URL is provided. (The old "55 passing tests" claim is unverified.)
  {
    slug: 'lead-capture-platform',
    name: 'Lead Capture Platform',
    hidden: true,
    kind: 'compact',
    summary: '',
    description: '',
    features: [],
    highlights: [],
    tech: ['node'],
    status: null,
    image: { src: null, alt: '' },
    cover: { variant: 'lines', tone: 'ink', word: 'Capture' },
    links: { github: null, live: null },
  },
]

export const visibleProjects = projects.filter((p) => !p.hidden)

// Filter chips: only technologies that appear on at least one visible project,
// limited to the ones worth filtering by.
export const FILTERS = [
  'nextjs',
  'react',
  'typescript',
  'node',
  'postgres',
  'gemini',
  'prisma',
]
export const filterOptions = FILTERS.filter((id) =>
  visibleProjects.some((p) => p.tech.includes(id)),
)
