export const featuredProject = {
  title: "Government Digital Platform",
  tagline: "A centralized portal replacing five disconnected internal tools.",
  tags: ["Laravel", "React", "MySQL", "REST API"],
  problem:
    "Government staff logged into five separate systems to check attendance, request documents, get notifications, and authenticate — each with its own login, its own quirks, and no shared data. IT fielded constant support tickets just to reset access.",
  solution:
    "Built a single Laravel + React portal with unified authentication, so attendance, document requests, and notifications all live behind one login. Role-based access controls what each department can see and do.",
  role:
    "Sole developer — architecture, backend APIs, frontend, deployment, and ongoing server maintenance.",
  impact: [
    { stat: "700+", label: "employees onboarded" },
    { stat: "5", label: "legacy systems replaced" },
    { stat: "12", label: "internal API endpoints" },
    { stat: "~40%", label: "fewer access support tickets" },
  ],
  gradient: "linear-gradient(135deg, #FDC3A1 0%, #F57799 100%)",
};

export const otherProjects = [
  {
    id: "gis-platform",
    title: "GIS Field Mapping Platform",
    tags: ["Next.js", "PostGIS", "Leaflet"],
    description:
      "Interactive mapping platform for tracking public infrastructure assets across the city, with spatial search and live status layers.",
    gradient: "linear-gradient(135deg, #FB9B8F 0%, #FDC3A1 100%)",
  },
  {
    id: "attendance-system",
    title: "Attendance & Workforce System",
    tags: ["Laravel", "React", "PostgreSQL"],
    description:
      "Biometric-integrated attendance tracking with shift scheduling, leave approvals, and payroll-ready exports for government staff.",
    gradient: "linear-gradient(135deg, #F57799 0%, #FB9B8F 100%)",
  },
  {
    id: "incident-response",
    title: "Server Security & Incident Response",
    tags: ["Linux", "Nginx", "Cloudflare"],
    description:
      "Hardened production infrastructure and led response to DDoS and webshell intrusion attempts, with documented incident reporting.",
    gradient: "linear-gradient(135deg, #FDC3A1 0%, #FB9B8F 100%)",
  },
];
