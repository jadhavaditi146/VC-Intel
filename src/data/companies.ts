export type Company = {
  id: string;
  name: string;
  website: string;
  logo?: string;
  description: string;
  stage: "Pre-Seed" | "Seed" | "Series A" | "Series B" | "Series C+";
  sector: string;
  subSector: string;
  hq: string;
  founded: number;
  headcount: number;
  headcountGrowth: number; // % last 6mo
  fundingTotal: number; // in $M
  lastRound?: string;
  lastRoundDate?: string;
  signalScore: number; // 0-100
  signals: Signal[];
  tags: string[];
  investors?: string[];
  founders?: Founder[];
  enriched?: EnrichmentResult;
};

export type Signal = {
  id: string;
  type: "hiring" | "blog" | "changelog" | "press" | "funding" | "partnership" | "product";
  title: string;
  date: string;
  description: string;
  strength: "hot" | "warm" | "cool";
};

export type Founder = {
  name: string;
  title: string;
  linkedin?: string;
  twitter?: string;
};

export type EnrichmentResult = {
  summary: string;
  bullets: string[];
  keywords: string[];
  signals: string[];
  sources: { url: string; scrapedAt: string }[];
  enrichedAt: string;
};

export const SECTORS = [
  "AI / ML",
  "Developer Tools",
  "Fintech",
  "Healthcare",
  "Climate",
  "Enterprise SaaS",
  "Consumer",
  "Web3",
  "Security",
  "Data Infrastructure",
];

export const STAGES = ["Pre-Seed", "Seed", "Series A", "Series B", "Series C+"];

export const mockCompanies: Company[] = [
  {
    id: "1",
    name: "Arcane AI",
    website: "https://arcane.ai",
    description: "AI-native code review and security scanning for enterprise engineering teams.",
    stage: "Series A",
    sector: "AI / ML",
    subSector: "DevSecOps",
    hq: "San Francisco, CA",
    founded: 2022,
    headcount: 48,
    headcountGrowth: 32,
    fundingTotal: 14.5,
    lastRound: "Series A",
    lastRoundDate: "2024-09",
    signalScore: 87,
    tags: ["AI", "Security", "Developer Tools", "Enterprise"],
    investors: ["Andreessen Horowitz", "Sequoia"],
    founders: [
      { name: "Priya Mehta", title: "CEO & Co-founder", linkedin: "https://linkedin.com/in/priya-mehta" },
      { name: "James Liu", title: "CTO & Co-founder" },
    ],
    signals: [
      { id: "s1", type: "hiring", title: "12 open roles", date: "2025-01-15", description: "Hiring across ML, security, and GTM — strong growth signal.", strength: "hot" },
      { id: "s2", type: "blog", title: "Published: 'Why code review is broken'", date: "2025-01-08", description: "High-traffic blog post on dev productivity.", strength: "warm" },
      { id: "s3", type: "product", title: "v2.0 changelog released", date: "2024-12-20", description: "Major product update: GitHub Copilot integration.", strength: "hot" },
    ],
  },
  {
    id: "2",
    name: "Veridian",
    website: "https://veridian.io",
    description: "Real-time supply chain visibility and carbon tracking for mid-market manufacturers.",
    stage: "Seed",
    sector: "Climate",
    subSector: "Supply Chain",
    hq: "Boston, MA",
    founded: 2023,
    headcount: 18,
    headcountGrowth: 80,
    fundingTotal: 4.2,
    lastRound: "Seed",
    lastRoundDate: "2024-06",
    signalScore: 74,
    tags: ["Climate", "Supply Chain", "B2B", "SaaS"],
    investors: ["Breakthrough Energy Ventures"],
    founders: [
      { name: "Amara Osei", title: "CEO", linkedin: "https://linkedin.com/in/amara-osei" },
      { name: "Tom Eriksson", title: "CTO" },
    ],
    signals: [
      { id: "s4", type: "hiring", title: "5 engineering roles", date: "2025-01-10", description: "Backend and data engineers for platform scaling.", strength: "warm" },
      { id: "s5", type: "press", title: "Featured in GreenBiz", date: "2024-12-15", description: "Recognized as a top climate tech startup to watch.", strength: "warm" },
      { id: "s6", type: "partnership", title: "Partnership with Schneider Electric", date: "2024-11-20", description: "Strategic partnership for enterprise distribution.", strength: "hot" },
    ],
  },
  {
    id: "3",
    name: "Fieldstone",
    website: "https://fieldstone.com",
    description: "Modern ERP for construction companies, replacing legacy systems with AI-powered project intelligence.",
    stage: "Series A",
    sector: "Enterprise SaaS",
    subSector: "Construction Tech",
    hq: "Austin, TX",
    founded: 2021,
    headcount: 72,
    headcountGrowth: 18,
    fundingTotal: 22,
    lastRound: "Series A",
    lastRoundDate: "2024-03",
    signalScore: 68,
    tags: ["Construction", "ERP", "Enterprise", "AI"],
    investors: ["Tiger Global", "Founders Fund"],
    founders: [
      { name: "Rachel Kim", title: "CEO", linkedin: "https://linkedin.com/in/rachelkim-fieldstone" },
    ],
    signals: [
      { id: "s7", type: "hiring", title: "8 open roles", date: "2025-01-05", description: "Sales and CS expansion across Southeast US.", strength: "warm" },
      { id: "s8", type: "changelog", title: "AI Forecasting module shipped", date: "2024-12-01", description: "New predictive cost overrun feature.", strength: "warm" },
    ],
  },
  {
    id: "4",
    name: "Luminary Health",
    website: "https://luminaryhealth.com",
    description: "AI diagnostic platform for rare disease identification, partnered with major hospital networks.",
    stage: "Series B",
    sector: "Healthcare",
    subSector: "Diagnostics",
    hq: "New York, NY",
    founded: 2020,
    headcount: 120,
    headcountGrowth: 25,
    fundingTotal: 58,
    lastRound: "Series B",
    lastRoundDate: "2024-07",
    signalScore: 91,
    tags: ["HealthTech", "AI", "Diagnostics", "Rare Disease"],
    investors: ["General Catalyst", "ARCH Venture Partners", "Mayo Clinic Ventures"],
    founders: [
      { name: "Dr. Sarah Okonkwo", title: "CEO", linkedin: "https://linkedin.com/in/sarah-okonkwo-md" },
      { name: "Dr. Kevin Park", title: "Chief Medical Officer" },
    ],
    signals: [
      { id: "s9", type: "press", title: "FDA breakthrough designation", date: "2025-01-12", description: "FDA Breakthrough Device designation for rare disease classifier.", strength: "hot" },
      { id: "s10", type: "hiring", title: "20+ clinical roles", date: "2025-01-08", description: "Rapid expansion of clinical partnerships team.", strength: "hot" },
      { id: "s11", type: "funding", title: "Series B — $58M closed", date: "2024-07-01", description: "Led by General Catalyst with Mayo Clinic Ventures participating.", strength: "hot" },
      { id: "s12", type: "partnership", title: "Johns Hopkins partnership", date: "2024-11-15", description: "Multi-year research collaboration agreement.", strength: "warm" },
    ],
  },
  {
    id: "5",
    name: "Quorum Labs",
    website: "https://quorumlabs.io",
    description: "Decentralized governance infrastructure for DAOs and institutional crypto funds.",
    stage: "Seed",
    sector: "Web3",
    subSector: "Governance",
    hq: "Remote",
    founded: 2023,
    headcount: 12,
    headcountGrowth: 50,
    fundingTotal: 3.5,
    lastRound: "Seed",
    lastRoundDate: "2024-10",
    signalScore: 55,
    tags: ["Web3", "DAO", "Governance", "DeFi"],
    investors: ["Paradigm", "Multicoin Capital"],
    founders: [
      { name: "Marcus Webb", title: "CEO" },
      { name: "Aiko Tanaka", title: "CTO" },
    ],
    signals: [
      { id: "s13", type: "product", title: "Protocol v1 launched", date: "2024-12-10", description: "Public mainnet launch of governance protocol.", strength: "warm" },
      { id: "s14", type: "hiring", title: "Protocol engineers wanted", date: "2025-01-02", description: "Solidity and Rust engineers for L2 expansion.", strength: "cool" },
    ],
  },
  {
    id: "6",
    name: "Datavault",
    website: "https://datavault.com",
    description: "Zero-knowledge data warehouse for regulated industries — HIPAA, SOC2, GDPR compliant by design.",
    stage: "Series A",
    sector: "Data Infrastructure",
    subSector: "Data Privacy",
    hq: "Seattle, WA",
    founded: 2021,
    headcount: 55,
    headcountGrowth: 40,
    fundingTotal: 18,
    lastRound: "Series A",
    lastRoundDate: "2024-05",
    signalScore: 82,
    tags: ["Data", "Privacy", "Zero Knowledge", "Enterprise", "Security"],
    investors: ["Index Ventures", "Bessemer Venture Partners"],
    founders: [
      { name: "Nadia Volkov", title: "CEO", linkedin: "https://linkedin.com/in/nadia-volkov" },
      { name: "Ben Okafor", title: "CTO" },
    ],
    signals: [
      { id: "s15", type: "hiring", title: "9 roles in enterprise sales", date: "2025-01-14", description: "Building out strategic accounts team.", strength: "hot" },
      { id: "s16", type: "blog", title: "SOC2 Type II audit published", date: "2024-12-20", description: "Transparency report published publicly.", strength: "warm" },
      { id: "s17", type: "product", title: "AWS Marketplace listing", date: "2024-11-30", description: "Now available on AWS Marketplace.", strength: "warm" },
    ],
  },
  {
    id: "7",
    name: "Flint",
    website: "https://useflint.co",
    description: "Expense management and corporate cards for fast-growing startups, with AI-powered policy enforcement.",
    stage: "Seed",
    sector: "Fintech",
    subSector: "Spend Management",
    hq: "New York, NY",
    founded: 2023,
    headcount: 22,
    headcountGrowth: 120,
    fundingTotal: 6.8,
    lastRound: "Seed",
    lastRoundDate: "2024-08",
    signalScore: 78,
    tags: ["Fintech", "Expense Management", "Corporate Cards", "AI", "Startup Tools"],
    investors: ["Ribbit Capital", "YC"],
    founders: [
      { name: "Chloe Park", title: "CEO", linkedin: "https://linkedin.com/in/chloe-park-flint" },
      { name: "David Reyes", title: "CTO" },
    ],
    signals: [
      { id: "s18", type: "press", title: "YC W24 batch featured", date: "2024-04-15", description: "Featured in TechCrunch YC demo day coverage.", strength: "warm" },
      { id: "s19", type: "hiring", title: "10 new hires in Q4", date: "2025-01-10", description: "Significant headcount growth QoQ.", strength: "hot" },
      { id: "s20", type: "product", title: "Plaid integration shipped", date: "2024-12-15", description: "Real-time bank sync via Plaid partnership.", strength: "warm" },
    ],
  },
  {
    id: "8",
    name: "Relay Systems",
    website: "https://relaysystems.com",
    description: "Fleet intelligence platform for last-mile logistics — real-time route optimization and predictive maintenance.",
    stage: "Series B",
    sector: "Enterprise SaaS",
    subSector: "Logistics",
    hq: "Chicago, IL",
    founded: 2019,
    headcount: 180,
    headcountGrowth: 12,
    fundingTotal: 95,
    lastRound: "Series B",
    lastRoundDate: "2023-11",
    signalScore: 62,
    tags: ["Logistics", "Fleet", "AI", "Enterprise", "Last-Mile"],
    investors: ["Insight Partners", "Scale Venture Partners"],
    founders: [
      { name: "Omar Hassan", title: "CEO", linkedin: "https://linkedin.com/in/omar-hassan-relay" },
    ],
    signals: [
      { id: "s21", type: "hiring", title: "15 open roles", date: "2025-01-10", description: "Expanding operations and GTM teams.", strength: "warm" },
      { id: "s22", type: "press", title: "Named to Forbes AI 50", date: "2024-10-01", description: "Recognized on Forbes AI 50 list.", strength: "warm" },
    ],
  },
  {
    id: "9",
    name: "Phosphor",
    website: "https://phosphor.dev",
    description: "AI coding assistant built for security-conscious enterprises — runs 100% on-prem with no data egress.",
    stage: "Pre-Seed",
    sector: "Developer Tools",
    subSector: "AI Coding",
    hq: "Remote",
    founded: 2024,
    headcount: 6,
    headcountGrowth: 200,
    fundingTotal: 1.2,
    lastRound: "Pre-Seed",
    lastRoundDate: "2024-11",
    signalScore: 70,
    tags: ["Developer Tools", "AI", "On-Prem", "Security", "LLM"],
    investors: ["Hustle Fund"],
    founders: [
      { name: "Alex Sato", title: "CEO" },
      { name: "Mei Lin", title: "CTO" },
    ],
    signals: [
      { id: "s23", type: "product", title: "Public beta launched", date: "2025-01-03", description: "500 signups in first week of beta.", strength: "hot" },
      { id: "s24", type: "hiring", title: "First GTM hire", date: "2025-01-12", description: "Head of Sales role open.", strength: "warm" },
    ],
  },
  {
    id: "10",
    name: "Sage Analytics",
    website: "https://sageanalytics.com",
    description: "Revenue intelligence for B2B SaaS companies — churn prediction, expansion scoring, and NRR forecasting.",
    stage: "Series A",
    sector: "AI / ML",
    subSector: "Revenue Intelligence",
    hq: "San Francisco, CA",
    founded: 2022,
    headcount: 40,
    headcountGrowth: 35,
    fundingTotal: 11,
    lastRound: "Series A",
    lastRoundDate: "2024-04",
    signalScore: 80,
    tags: ["Revenue Intelligence", "AI", "B2B SaaS", "Analytics"],
    investors: ["Accel", "Operator Collective"],
    founders: [
      { name: "Nina Rossi", title: "CEO", linkedin: "https://linkedin.com/in/nina-rossi-sage" },
      { name: "Marcus Thompson", title: "CTO" },
    ],
    signals: [
      { id: "s25", type: "hiring", title: "7 ML engineer roles", date: "2025-01-11", description: "Deep investment in model infrastructure.", strength: "hot" },
      { id: "s26", type: "changelog", title: "Churn prediction v3 released", date: "2024-12-10", description: "New ensemble model improves accuracy by 28%.", strength: "warm" },
      { id: "s27", type: "press", title: "Case study: 40% NRR improvement", date: "2024-11-20", description: "Customer case study published on Salesforce AppExchange.", strength: "warm" },
    ],
  },
];
