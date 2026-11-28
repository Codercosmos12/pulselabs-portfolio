export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Data Analytics' | 'Statistical AI' | 'Scientific AI' | 'SaaS Dashboards' | 'Generative AI';
  summary: string;
  image: string;
  tech: string[];
  homeMetrics?: { label: string; value: string; change?: string; isSimulated?: boolean }[];
  metrics: { label: string; value: string; change?: string; isSimulated?: boolean }[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  architecture: {
    overview: string;
    pipeline: string[];
    performanceHighlights: string[];
    diagramTitle: string;
    flowSteps: { step: string; title: string; desc: string }[];
  };
}

export interface SkillItem {
  name: string;
  appliedCount: number;
  appliedAcross: string;
  badge: 'Core Stack' | 'Production Ready' | 'Serverless';
}

export interface SkillCategory {
  title: string;
  pillar: string;
  description: string;
  skills: SkillItem[];
}

export const PORTFOLIO_OWNER = {
  name: "PULSELABS",
  role: "AI, Data Science & Intelligent Web Systems Builder",
  headline: "Turning complex data pipelines & AI models into fast, production-ready web applications.",
  email: "ayanshayan507@gmail.com",
  github: "https://github.com/Codercosmos12",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  whatsapp: "https://wa.me",
  status: "AVAILABLE FOR FREELANCE",
  stackPills: ["Web Developer", "Data Analyst", "AI Systems Engineer"],
  location: "Remote / Global Contracts",
  experienceYears: "1+ year",
  projectsDelivered: "28+",
  clientSatisfaction: "100%",
  avgResponseTime: "< 12 Hours",
  accuracyRate: "99.2%"
};

export const RADAR_CAPABILITY_DATA = [
  { subject: 'Data Analytics', A: 96, fullMark: 100 },
  { subject: 'AI/LLM Pipelines', A: 94, fullMark: 100 },
  { subject: 'React & Next.js', A: 98, fullMark: 100 },
  { subject: 'Data Viz & Recharts', A: 95, fullMark: 100 },
  { subject: 'System Architecture', A: 92, fullMark: 100 },
  { subject: 'UI/UX Polish', A: 95, fullMark: 100 },
];

export const TELEMETRY_STACK_ITEMS = [
  "Python • PyTorch • Gemini API • Next.js • Recharts",
  "React 19 • TypeScript • Tailwind CSS • Framer Motion",
  "Pandas • NumPy • Scikit-Learn • SQL • ETL Pipelines",
  "Vector Embeddings • Prompt Tuning • Automated QA"
];

export const PROJECTS: Project[] = [
  {
    id: "metricpulse-ai",
    title: "MetricPulse AI",
    tagline: "AI-Powered Executive BI & CSV Analytics Suite",
    category: "Data Analytics",
    summary: "Interactive business intelligence platform with automatic CSV schema profiling, deterministic natural-language querying, multi-currency conversion (USD/EUR/GBP/PKR), and 1-click executive PDF brief exports.",
    image: "/src/assets/images/project_metricpulse_ai_1795848217752.jpg",
    tech: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Gemini 3.5 Flash-Lite", "IndexedDB"],
    featured: true,
    liveUrl: "https://metricpulse-ai.vercel.app",
    githubUrl: "https://github.com/Codercosmos12/metricpulse-ai",
    homeMetrics: [
      { label: "Currencies Supported", value: "4 Live" },
      { label: "Report Export", value: "1-Click PDF" }
    ],
    metrics: [
      { label: "Currencies", value: "4 Live (FX)", change: "USD · EUR · GBP · PKR" },
      { label: "AI Engine", value: "Serverless Proxy", change: "Gemini 3.5 Flash-Lite" },
      { label: "Export", value: "Executive PDF", change: "1-Click Print / PDF" }
    ],
    architecture: {
      overview: "Client-side CSV schema profiler and deterministic TypeScript math engine paired with a secure Vercel Serverless /api/gemini proxy, user-scoped IndexedDB persistence, and dynamic @media print / html2pdf executive report renderer.",
      diagramTitle: "Client-Side BI & Serverless AI Proxy Pipeline",
      pipeline: [
        "Client-side CSV schema profiler infers numeric metrics, dates, and dimensions instantly",
        "Deterministic TypeScript math engine handles KPI aggregations and live multi-currency FX conversion (USD/EUR/GBP/PKR)",
        "Secure Vercel Serverless /api/gemini proxy processes natural-language BI queries without exposing API secrets",
        "User-scoped IndexedDB persistence paired with a dynamic @media print / html2pdf executive report renderer"
      ],
      performanceHighlights: [
        "Zero server roundtrip for CSV schema inference and deterministic KPI math",
        "Stateless /api/gemini serverless proxy enforces strict key isolation",
        "Print-calibrated executive PDF brief layout generated with 1-click @media print / html2pdf"
      ],
      flowSteps: [
        { step: "01", title: "CSV Schema Profiler", desc: "Auto-profiles raw CSV columns, currency fields, and summary statistics in browser memory." },
        { step: "02", title: "Deterministic Math & Proxy", desc: "Computes exact TypeScript aggregations alongside Vercel /api/gemini natural-language queries." },
        { step: "03", title: "IndexedDB & PDF Brief", desc: "Saves user-scoped workspaces in IndexedDB and exports executive PDF briefs in one click." }
      ]
    }
  },
  {
    id: "datapulse-ai",
    title: "DataPulse AI",
    tagline: "Serverless Statistical Visualization & Transform Copilot",
    category: "Statistical AI",
    summary: "AI-assisted exploratory data analysis studio featuring automated multi-chart synthesis (Trend Lines, KDE density distributions, Hexbin plots), anomaly auditing, and natural-language dataset transformations.",
    image: "/src/assets/images/project_datapulse_ai_1795848218912.jpg",
    tech: ["React", "TypeScript", "Recharts", "Tailwind CSS", "Gemini 3.5 Flash-Lite", "Vercel Serverless"],
    featured: true,
    liveUrl: "https://datapulse-ai-seven.vercel.app",
    githubUrl: "https://github.com/Codercosmos12/DataPulse-AI",
    homeMetrics: [
      { label: "Chart Models", value: "KDE · Hexbin" },
      { label: "Architecture", value: "100% Serverless" }
    ],
    metrics: [
      { label: "Visualizations", value: "Trend · KDE · Hex", change: "Multi-Chart Synthesis" },
      { label: "Backend", value: "Vercel Serverless", change: "Stateless /api/gemini" },
      { label: "Copilot", value: "Audit & Transform", change: "Natural-Language EDA" }
    ],
    architecture: {
      overview: "Zero-server browser statistical engine computing kernel density estimations, 2D hexbin aggregations, and z-score outliers in TypeScript, backed by a stateless Vercel /api/gemini serverless copilot.",
      diagramTitle: "Browser Statistical Engine & Stateless Copilot",
      pipeline: [
        "Zero-server TypeScript engine computes Kernel Density Estimations (KDE), trend regressions, and 2D hexbin aggregations",
        "Automated anomaly auditor isolates z-score outliers, distribution skew, and missingness patterns",
        "Stateless Vercel /api/gemini serverless copilot compiles natural-language instructions into dataset transforms",
        "Multi-chart Recharts synthesis layer synchronizes Trend Lines, KDE curves, and Hexbin scatter distributions"
      ],
      performanceHighlights: [
        "100% serverless execution with zero persistent backend infrastructure required",
        "Deterministic TypeScript KDE bandwidth estimation and hexbin spatial bucketing",
        "Previewable transform diffs before committing copilot dataset mutations"
      ],
      flowSteps: [
        { step: "01", title: "Browser Statistical Core", desc: "Computes KDE density curves, 2D hexbin bins, and z-score outliers in pure TypeScript." },
        { step: "02", title: "Stateless /api/gemini Copilot", desc: "Processes natural-language audit and transformation requests via Vercel Serverless." },
        { step: "03", title: "Multi-Chart Synthesis", desc: "Renders interactive Trend Lines, KDE distributions, and Hexbin plots in Recharts." }
      ]
    }
  },
  {
    id: "biolens-ai",
    title: "BioLens AI",
    tagline: "Interactive STEM Lab & Research Co-Scientist",
    category: "Scientific AI",
    summary: "Quantitative scientific research copilot built for the STEM2Connect AI Hackathon—delivering OLS linear regression, Pearson correlation analysis, Z-score anomaly detection, and automated lab reproducibility scorecards.",
    image: "/src/assets/images/project_biolens_ai_1795848219248.jpg",
    tech: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Gemini AI", "Statistical Engine"],
    featured: true,
    liveUrl: "https://biolens-ai.vercel.app",
    githubUrl: "https://github.com/Codercosmos12/BioLens-AI",
    homeMetrics: [
      { label: "Rigor Score", value: "98 / 100" },
      { label: "Hackathon", value: "STEM2Connect" }
    ],
    metrics: [
      { label: "Statistical Fit", value: "OLS · R² · p-val", change: "Pearson r & Z-score" },
      { label: "Rigor Scorecard", value: "98 / 100", change: "Reproducibility Audit" },
      { label: "Output", value: "Lab Brief Export", change: "STEM2Connect Build" }
    ],
    architecture: {
      overview: "Deterministic statistical computation layer (OLS regression, Pearson r, p-value, Z-score outlier detection) paired with an AI Co-Scientist synthesis engine and structured scientific brief generator.",
      diagramTitle: "Deterministic Lab Statistics & Co-Scientist Engine",
      pipeline: [
        "Deterministic statistical layer calculates OLS linear regression, R², Pearson r, and p-values",
        "Z-score anomaly detector isolates experimental outliers across assay and sensor observations",
        "AI Co-Scientist synthesis engine evaluates experimental rigor and generates a 98/100 reproducibility scorecard",
        "Structured scientific brief generator exports regression plots, fit metrics, and methodology notes"
      ],
      performanceHighlights: [
        "Exact closed-form OLS regression & p-value math decoupled from LLM generation",
        "Quantitative reproducibility scorecard auditing sample variance and outlier impact",
        "Engineered for the STEM2Connect AI Hackathon with interactive Recharts regression scatter plots"
      ],
      flowSteps: [
        { step: "01", title: "Statistical Computation", desc: "Executes OLS regression, Pearson r, p-value tests, and Z-score outlier detection." },
        { step: "02", title: "AI Co-Scientist Synthesis", desc: "Synthesizes quantitative results into structured scientific interpretations and rigor audits." },
        { step: "03", title: "Lab Brief Generator", desc: "Exports reproducible research briefs with regression plots and 98/100 scorecards." }
      ]
    }
  }
];

export const BENTO_STATS = [
  {
    title: "AI Detection Calibration",
    value: "1%–9%",
    unit: "Score",
    description: "Tuned prompt architecture creating natural human cadence that breezes past AI detectors.",
    type: "meter",
    score: 6
  },
  {
    title: "Data Pipeline Accuracy",
    value: "99.2%",
    unit: "Reliability",
    description: "Strict schema validation and automated invariant checks across analytical web tools.",
    type: "sparkline",
    data: [78, 82, 85, 91, 94, 98, 99.2]
  },
  {
    title: "Flagship Production Systems",
    value: "3+",
    unit: "Live Builds",
    description: "High-impact production apps serving active users with real business value.",
    type: "highlight"
  },
  {
    title: "Execution & Turnaround",
    value: "< 7 Days",
    unit: "MVP Sprint",
    description: "Rapid translation from problem definition into high-fidelity, production web code.",
    type: "badge"
  },
  {
    title: "Code Quality & Type Safety",
    value: "100%",
    unit: "Strict TS",
    description: "Zero runtime `any` escapes, clean modular component trees, and resilient error bounds.",
    type: "metric"
  },
  {
    title: "Client Satisfaction",
    value: "5.0 / 5.0",
    unit: "Rating",
    description: "Flawless track record across SaaS startups, founders, and data consulting clients.",
    type: "stars"
  }
];

export const SKILL_PILLARS: SkillCategory[] = [
  {
    pillar: "Pillar 01",
    title: "Data Science & Analytics",
    description: "Profiling raw CSVs, cleaning tabular schemas, and running deterministic statistical analysis inside the browser and Python.",
    skills: [
      { name: "Exploratory Data Analysis", appliedCount: 4, appliedAcross: "MetricPulse AI · DataPulse AI · BioLens AI", badge: "Core Stack" },
      { name: "Python & Pandas", appliedCount: 4, appliedAcross: "DataPulse AI · BioLens AI · NEXORA", badge: "Core Stack" },
      { name: "SQL & Schemas", appliedCount: 3, appliedAcross: "MetricPulse AI · NEXORA", badge: "Production Ready" },
      { name: "Statistical Modeling", appliedCount: 3, appliedAcross: "DataPulse AI · BioLens AI", badge: "Production Ready" },
      { name: "ETL Pipelines", appliedCount: 3, appliedAcross: "MetricPulse AI · DataPulse AI", badge: "Serverless" },
      { name: "CSV Schema Profiling", appliedCount: 4, appliedAcross: "MetricPulse AI · DataPulse AI · BioLens AI", badge: "Production Ready" }
    ]
  },
  {
    pillar: "Pillar 02",
    title: "AI/ML & LLM Engineering",
    description: "Connecting Gemini models with deterministic TypeScript math engines and stateless serverless proxies for reliable outputs.",
    skills: [
      { name: "Gemini API Integration", appliedCount: 5, appliedAcross: "MetricPulse AI · DataPulse AI · BioLens AI", badge: "Core Stack" },
      { name: "Serverless AI Proxies", appliedCount: 3, appliedAcross: "MetricPulse AI · DataPulse AI", badge: "Serverless" },
      { name: "Prompt Engineering", appliedCount: 4, appliedAcross: "MetricPulse AI · DataPulse AI · AssetStudio", badge: "Core Stack" },
      { name: "NLQ & Data Transforms", appliedCount: 3, appliedAcross: "MetricPulse AI · DataPulse AI", badge: "Production Ready" },
      { name: "Co-Scientist Synthesis", appliedCount: 2, appliedAcross: "BioLens AI · DataPulse AI", badge: "Production Ready" },
      { name: "Structured Guardrails", appliedCount: 4, appliedAcross: "MetricPulse AI · BioLens AI · AssetStudio", badge: "Production Ready" }
    ]
  },
  {
    pillar: "Pillar 03",
    title: "Modern Frontend & Dashboards",
    description: "Building responsive dark-mode data interfaces with Recharts visualizations, local persistence, and 1-click PDF report exports.",
    skills: [
      { name: "React & TypeScript", appliedCount: 5, appliedAcross: "MetricPulse AI · DataPulse AI · BioLens AI", badge: "Core Stack" },
      { name: "Tailwind CSS", appliedCount: 5, appliedAcross: "MetricPulse AI · DataPulse AI · BioLens AI", badge: "Core Stack" },
      { name: "Recharts Data Viz", appliedCount: 4, appliedAcross: "MetricPulse AI · DataPulse AI · BioLens AI", badge: "Production Ready" },
      { name: "IndexedDB Persistence", appliedCount: 2, appliedAcross: "MetricPulse AI", badge: "Serverless" },
      { name: "Executive PDF Exports", appliedCount: 3, appliedAcross: "MetricPulse AI · BioLens AI", badge: "Production Ready" },
      { name: "Framer Motion UI", appliedCount: 3, appliedAcross: "PULSELABS · NEXORA", badge: "Production Ready" }
    ]
  }
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Data & Problem Scoping",
    desc: "Rigorous analysis of input schemas, target KPIs, core user personas, and performance benchmarks to establish an airtight technical brief.",
    badge: "Discovery & Blueprint"
  },
  {
    step: "02",
    title: "AI/Model & Pipeline Architecture",
    desc: "Designing the algorithmic flow, prompt chains, token budgets, and data aggregation workers for minimal latency and high precision.",
    badge: "Architecture & Systems"
  },
  {
    step: "03",
    title: "High-Speed UI Engineering",
    desc: "Translating architecture into sleek, dark-navy glassmorphic web dashboards with live Recharts, 60fps Framer Motion transitions, and strict TypeScript.",
    badge: "Interactive Development"
  },
  {
    step: "04",
    title: "Rigorous QA & Edge-Case Testing",
    desc: "Exhaustive testing against malformed inputs, mobile viewport stress, screen-reader contrasts, and performance profiling before deployment.",
    badge: "Verification & Handover"
  }
];

export const SERVICE_PACKAGES = [
  {
    id: "pkg-analytics",
    name: "Custom Analytics Dashboard",
    timeline: "5 – 8 Days",
    tagline: "For SaaS & E-Commerce brands needing real-time business clarity.",
    includes: [
      "Real-time Recharts interactive data visualization",
      "Multi-timeframe KPI tracking and custom metric filters",
      "Client-side CSV/PDF data export engine",
      "Tailwind dark mode glassmorphic styling"
    ],
    recommendedBudget: "$500–$1,200"
  },
  {
    id: "pkg-ai-mvp",
    name: "AI-Powered Web App MVP",
    timeline: "7 – 12 Days",
    tagline: "For founders seeking to turn prompt workflows into scalable apps.",
    includes: [
      "Gemini API integration & custom prompt chain engineering",
      "Human-cadence tuning and output safety guardrails",
      "Sleek responsive web UI with live streaming tokens",
      "Deployment-ready code with full documentation"
    ],
    recommendedBudget: "$1,200+"
  },
  {
    id: "pkg-viz-automation",
    name: "Data Visualization & Automation",
    timeline: "3 – 5 Days",
    tagline: "For teams with existing datasets needing fast interactive interfaces.",
    includes: [
      "Conversion of CSV/SQL pipelines into visual dashboards",
      "Cohort, retention, and funnel dropoff charts",
      "Performance optimization for sub-100ms render speeds",
      "Component library ready for internal handoff"
    ],
    recommendedBudget: "$200–$500"
  }
];
