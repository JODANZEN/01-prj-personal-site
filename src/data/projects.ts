export type Project = {
  name: string;
  blurb: string;
  tag: string;
  stack?: string;
  status: string;
  statusTone: 'live' | 'active' | 'won' | 'idle';
  motif: 'grid' | 'spiral' | 'blueprint' | 'signal' | 'cyrillic';
  href?: string;
};

export const projects: Project[] = [
  {
    name: 'Nexo',
    blurb:
      'Resident-first property management SaaS for Colombian Propiedad Horizontal. Like AppFolio, rebuilt for the Colombian market with residents — not just administrators — as the primary user.',
    tag: 'PropTech · SaaS',
    stack: 'NestJS · Next.js 14 · Prisma · PostgreSQL (Neon) · Clerk · Wompi · BullMQ · Groq',
    status: 'Launching',
    statusTone: 'live',
    motif: 'grid',
  },
  {
    name: 'RabbitHole AI',
    blurb:
      'A Chrome extension that filters and ranks content by depth, so people who want to genuinely understand a topic can go as deep as they want — surfacing serious sources over shallow ones.',
    tag: 'Chrome Extension · AI',
    stack: 'Personal flagship · in active development',
    status: 'In development',
    statusTone: 'active',
    motif: 'spiral',
  },
  {
    name: 'O.P.T.I.M.A',
    blurb:
      'Optimization of Part Tolerance via Intelligent Manufacturing Analysis. Engineers upload engineering drawings (PDF/DWG/DXF); the platform flags over-tight tolerances against ASME Y14.5 and quantifies cost and time savings.',
    tag: 'Hackathon Winner · AI · Aerospace',
    stack: 'Built solo as technical lead in a 47-hour sprint · 1st of 22 teams · Honeywell Devils Invent · $10,000',
    status: '1st Place',
    statusTone: 'won',
    motif: 'blueprint',
  },
  {
    name: 'Unreleased',
    blurb:
      'An automated media pipeline that surfaces and writes about scrappy, pre-company builder projects before they become companies — scraper to LLM scoring to content generation, on a daily schedule.',
    tag: 'Automation · Python',
    stack: 'Scraper → LLM scoring → generation · daily cron',
    status: 'Active',
    statusTone: 'active',
    motif: 'signal',
  },
  {
    name: 'Sputnik',
    blurb:
      'A personal language-learning web app for Russian, combining spaced-repetition scheduling with AI-driven speech pronunciation scoring — built local-first and provider-agnostic across LLM backends.',
    tag: 'EdTech · Personal Project',
    stack: 'Spaced repetition · speech scoring · local-first',
    status: 'Personal',
    statusTone: 'idle',
    motif: 'cyrillic',
  },
];
