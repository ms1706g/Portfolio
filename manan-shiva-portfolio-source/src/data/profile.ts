import {
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Code2,
  Database,
  FileSpreadsheet,
  Github,
  GraduationCap,
  LineChart,
  Linkedin,
  Mail,
  PieChart,
  ServerCog,
  Sparkles,
} from "lucide-react";

export const profile = {
  name: "Manan Shiva",
  email: "mananshiva1@gmail.com",
  phone: "+91-7417899602",
  location: "India",
  headline: "SQL & Business Analytics | Excel & Data Analysis | Power BI & Dashboards | Python & Automation",
  summary:
    "Computer Science undergraduate at IIIT Kota building analytics products, ETL workflows, dashboards, and automation systems that turn messy business data into recruiter-readable impact.",
  github: "https://github.com/ms1706g",
  linkedin: "https://linkedin.com/in/manan-shiva-483b0227b",
  resume: "/Manan_Resume.pdf",
  credential: "https://www.hackerrank.com/certificates/59d871eb8377",
};

export const roleSignals = [
  {
    icon: Code2,
    title: "Software Engineering",
    text: "Builds deployable Streamlit apps, Python workflows, SQL analytical layers, and documented systems.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    text: "Analyzes KPIs, retention, funnels, pricing experiments, operational cost drivers, and segment performance.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Analytics",
    text: "Translates data into cost-control recommendations, outreach prioritization, and stakeholder-ready reporting.",
  },
  {
    icon: Bot,
    title: "Machine Learning",
    text: "Evaluates AI/ML model features and debugs workflow issues during product testing and iterative development.",
  },
];

export const stats = [
  { label: "Orders analyzed", value: "60K+" },
  { label: "Riders evaluated", value: "600" },
  { label: "High-cost outliers surfaced", value: "2.4K" },
  { label: "Visitor sessions analyzed", value: "40K" },
];

export const education = [
  {
    school: "Indian Institute of Information Technology (IIIT), Kota",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2023 - 2027",
    icon: GraduationCap,
  },
];

export const experiences = [
  {
    title: "AI Engineer Intern",
    organization: "Floin AI",
    type: "Internship",
    period: "May 2026 - Present",
    location: "Remote",
    bullets: [
      "Prepared Python-based data cleaning and preparation workflows for Terminus and Sentinel, streamlining data for downstream analysis and reporting.",
      "Evaluated AI/ML model features and debugged workflow issues surfaced during testing to identify root causes.",
      "Maintained technical and project documentation for feature implementation and iterative development across both projects.",
    ],
  },
  {
    title: "Senior PR Secretary",
    organization: "IIIT Kota",
    type: "Leadership",
    period: "2023 - 2024",
    location: "Kota",
    bullets: [
      "Analyzed sponsorship outreach, participation, and conversion data across 15+ institutional partners.",
      "Built tracking workflows to monitor pipeline status and follow-ups.",
      "Generated sponsorship value exceeding INR 2 Lakhs and contributed to 40%+ growth in event participation through data-backed outreach prioritization.",
    ],
  },
];

export const projects = [
  {
    title: "Delivery Cost Intelligence Platform",
    category: "Business Analytics",
    icon: PieChart,
    live: "https://delivery-operations-analytics-dashboard-hc2k.onrender.com/delivery_operations_dashboard.html",
    github: "https://github.com/ms1706g/Delivery-Operations-Analytics-Dashboard-",
    tech: ["Python", "SQL", "SQLite", "Power BI", "ETL", "JSON"],
    metrics: ["60K+ orders", "600 riders", "2.4K outliers", "INR 57.16 avg CPD"],
    description:
      "Operational analytics platform for diagnosing delivery cost drivers, rider productivity, fleet comparison, payout reconciliation, and city-level performance trends.",
    achievements: [
      "Built Python and SQL-based ETL workflows for data validation, deduplication, JSON ingestion, transformation, and operational KPI computation.",
      "Surfaced 2.4K high-cost delivery outliers through threshold-based anomaly detection.",
      "Designed a four-page Power BI dashboard for executive, rider, fleet, and cost-control analysis.",
    ],
  },
  {
    title: "Pricing Experimentation Engine",
    category: "Data Analytics",
    icon: LineChart,
    github: "https://github.com/ms1706g/Pricing-Experimentation-and-Revenue-Analytics-System",
    tech: ["Python", "SQL", "SQLite", "A/B Testing", "Statistical Inference"],
    metrics: ["40K sessions", "15 SQL queries", "+0.478 pp conversion lift"],
    description:
      "Experiment analytics system for quantifying pricing strategy performance, segment-level revenue impact, and statistical confidence.",
    achievements: [
      "Built a 15-query SQL analytical layer for experiment KPIs and segment-level revenue analysis.",
      "Conducted hypothesis and bootstrap testing on treatment effects across skewed revenue distributions.",
      "Translated an inconclusive result into a data-backed recommendation to continue the experiment.",
    ],
  },
  {
    title: "User Growth Analytics Dashboard",
    category: "Product Analytics",
    icon: FileSpreadsheet,
    live: "https://growth-intelligence-dashboard-bharat-khd3.onrender.com/",
    github: "https://github.com/ms1706g/Growth-Intelligence-Dashboard-Bharat-Engagement",
    tech: ["Python", "SQL", "SQLite", "Streamlit", "Pandas", "Product Analytics"],
    metrics: ["900 users", "DAU", "Retention", "Funnel drop-offs"],
    description:
      "Interactive growth intelligence dashboard for exploring customer engagement, retention, funnel conversion, campaigns, and city/language segments.",
    achievements: [
      "Uncovered customer engagement trends across a 900-user behavioral dataset through SQL-driven analysis.",
      "Built interactive Streamlit dashboards with KPI tracking and cohort/segment analysis.",
      "Integrated an AI-powered summarization layer to generate actionable business insights for stakeholders.",
      "Deployed the application on Render with a live web interface.",
    ],
  },
];

export const skills = [
  { group: "Programming", icon: Code2, items: ["Python", "SQL"] },
  {
    group: "Data Analytics",
    icon: BarChart3,
    items: ["Pandas", "NumPy", "Exploratory Data Analysis", "KPI Analysis", "Root Cause Analysis", "Trend Analysis"],
  },
  { group: "Machine Learning", icon: Bot, items: ["AI/ML feature evaluation", "Model workflow testing", "Hypothesis Testing", "Confidence Intervals"] },
  { group: "Backend & Automation", icon: ServerCog, items: ["Python scripting", "ETL workflows", "Data cleaning", "Workflow automation"] },
  { group: "Databases", icon: Database, items: ["PostgreSQL", "MySQL", "SQLite"] },
  { group: "Visualization", icon: PieChart, items: ["Power BI", "Streamlit", "Dashboards", "KPI marts"] },
  {
    group: "Excel & Tools",
    icon: FileSpreadsheet,
    items: ["Excel", "Pivot Tables", "XLOOKUP", "Power Query", "Formulas", "Git", "GitHub"],
  },
  { group: "Business & Documentation", icon: Sparkles, items: ["Project Documentation", "Technical Reporting", "Stakeholder insights"] },
];

export const socialLinks = [
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
];

export const certifications = [
  {
    title: "SQL (Advanced) Certificate",
    issuer: "HackerRank",
    year: "2026",
    href: profile.credential,
  },
];
