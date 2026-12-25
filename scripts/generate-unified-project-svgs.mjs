import { writeFileSync } from "node:fs";
import path from "node:path";

const outDir = path.resolve("public/assets/projects/unified");

const projects = [
  {
    slug: "waynah",
    code: "PRJ-01",
    title: "WAYNAH | وَيْنَه؟",
    sub: "Yemen Geographic Discovery Platform",
    tag: "GEO-DISCOVERY · POSTGIS",
    stack: ["Next.js", "Hono", "PostGIS"],
    bg1: "#031D1A", bg2: "#0B3B36", bg3: "#115E59", accent: "#2DD4BF", textSoft: "#CCFBF1",
    icon: `<circle cx="0" cy="-6" r="46" fill="none" stroke="ACCENT" stroke-width="4"/><circle cx="0" cy="-6" r="24" fill="ACCENT" fill-opacity="0.18" stroke="ACCENT" stroke-width="3"/><path d="M0 -62 C26 -62 46 -42 46 -16 C46 18 0 64 0 64 C0 64 -46 18 -46 -16 C-46 -42 -26 -62 0 -62 Z" fill="none" stroke="ACCENT" stroke-width="4.5"/><circle cx="0" cy="-16" r="10" fill="ACCENT"/>`,
  },
  {
    slug: "debwan-live",
    code: "PRJ-02",
    title: "DEBWAN LIVE",
    sub: "Self-Hosted Live TV & VOD Streaming",
    tag: "LIVE STREAMING · VOD",
    stack: ["Go", "FFmpeg", "Next.js"],
    bg1: "#1D0711", bg2: "#4C0519", bg3: "#881337", accent: "#FB7185", textSoft: "#FFE4E6",
    icon: `<polygon points="-22,-34 38,0 -22,34" fill="ACCENT" fill-opacity="0.24" stroke="ACCENT" stroke-width="4.5" stroke-linejoin="round"/><path d="M-52,-42 A64,64 0 0,0 -52,42 M52,-42 A64,64 0 0,1 52,42" fill="none" stroke="ACCENT" stroke-width="3.5" stroke-linecap="round"/><circle cx="0" cy="0" r="76" fill="none" stroke="ACCENT" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="8 8"/>`,
  },
  {
    slug: "yemen-ai",
    code: "PRJ-03",
    title: "Yemen AI",
    sub: "Bilingual Knowledge & RAG Intelligence",
    tag: "AI · RAG · ARABIC/EN",
    stack: ["Python", "FastAPI", "RAG"],
    bg1: "#0E0724", bg2: "#2E1065", bg3: "#4C1D95", accent: "#38BDF8", textSoft: "#E0F2FE",
    icon: `<circle cx="0" cy="0" r="16" fill="ACCENT"/><circle cx="-46" cy="-34" r="10" fill="ACCENT" fill-opacity="0.85"/><circle cx="46" cy="-34" r="10" fill="ACCENT" fill-opacity="0.85"/><circle cx="-46" cy="34" r="10" fill="ACCENT" fill-opacity="0.85"/><circle cx="46" cy="34" r="10" fill="ACCENT" fill-opacity="0.85"/><path d="M-38,-28 L-12,-9 M38,-28 L12,-9 M-38,28 L-12,9 M38,28 L12,9 M-46,-24 L-46,24 M46,-24 L46,24" stroke="ACCENT" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  {
    slug: "mghal-content-os",
    code: "PRJ-04",
    title: "M.GH.AL Content Studio",
    sub: "Arabic-First AI Content & Design Studio",
    tag: "CREATIVE AI · STUDIO",
    stack: ["Next.js", "Gemini", "Sharp"],
    bg1: "#1C1104", bg2: "#451A03", bg3: "#78350F", accent: "#FBBF24", textSoft: "#FEF3C7",
    icon: `<path d="M-36,36 L18,-38 L38,-18 L-16,56 L-44,44 Z" fill="ACCENT" fill-opacity="0.2" stroke="ACCENT" stroke-width="4" stroke-linejoin="round"/><path d="M24,-48 L29,-34 L43,-29 L29,-24 L24,-10 L19,-24 L5,-29 L19,-34 Z" fill="ACCENT"/><circle cx="-38" cy="-24" r="14" fill="none" stroke="ACCENT" stroke-width="3.5"/>`,
  },
  {
    slug: "humanity-system",
    code: "PRJ-05",
    title: "Humanity System",
    sub: "Humanitarian Operations & Privacy Core",
    tag: "INSTITUTIONAL · PRIVACY",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    bg1: "#041B1E", bg2: "#083344", bg3: "#155E75", accent: "#5EEAD4", textSoft: "#CCFBF1",
    icon: `<path d="M0,-58 L46,-38 V6 C46,36 22,56 0,66 C-22,56 -46,36 -46,6 V-38 Z" fill="ACCENT" fill-opacity="0.16" stroke="ACCENT" stroke-width="4.5" stroke-linejoin="round"/><path d="M-18,0 H18 M0,-18 V18" stroke="ACCENT" stroke-width="6" stroke-linecap="round"/>`,
  },
  {
    slug: "mghal-digital-os",
    code: "PRJ-06",
    title: "M.GH.AL Digital OS",
    sub: "Unified Digital Operations Workspace",
    tag: "DIGITAL WORKSPACE · OS",
    stack: ["Next.js", "TypeScript", "Redis"],
    bg1: "#070D24", bg2: "#172554", bg3: "#1E3A8A", accent: "#FACC15", textSoft: "#FEF9C3",
    icon: `<polygon points="0,-54 48,-27 48,27 0,54 -48,27 -48,-27" fill="ACCENT" fill-opacity="0.15" stroke="ACCENT" stroke-width="4"/><path d="M0,-54 V0 M0,0 L48,-27 M0,0 L-48,-27 M0,0 V54" stroke="ACCENT" stroke-width="3.5"/><circle cx="0" cy="0" r="10" fill="ACCENT"/>`,
  },
  {
    slug: "nasr-market-pro",
    code: "PRJ-07",
    title: "NASR MARKET PRO",
    sub: "Offline-First Supermarket & LAN ERP",
    tag: "RETAIL ERP · OFFLINE-FIRST",
    stack: ["Flutter", "SQLite", "Shelf"],
    bg1: "#08142B", bg2: "#1E3A8A", bg3: "#1D4ED8", accent: "#FB923C", textSoft: "#FFEDD5",
    icon: `<rect x="-46" y="-38" width="92" height="76" rx="10" fill="ACCENT" fill-opacity="0.15" stroke="ACCENT" stroke-width="4"/><path d="M-28,-18 V18 M-14,-18 V18 M0,-18 V18 M16,-18 V18 M28,-18 V18" stroke="ACCENT" stroke-width="4.5" stroke-linecap="round"/><path d="M-36,28 H36" stroke="ACCENT" stroke-width="3"/>`,
  },
  {
    slug: "focusflow",
    code: "PRJ-08",
    title: "FocusFlow",
    sub: "Planned Productivity & Deep Focus App",
    tag: "PRODUCTIVITY · 2027",
    stack: ["Flutter", "Dart", "Analytics"],
    bg1: "#1B0920", bg2: "#500724", bg3: "#831843", accent: "#F472B6", textSoft: "#FCE7F3",
    icon: `<circle cx="0" cy="0" r="48" fill="none" stroke="ACCENT" stroke-width="4.5"/><path d="M0,-32 V0 L22,16" stroke="ACCENT" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="0" r="6" fill="ACCENT"/><path d="M-58,0 H-48 M48,0 H58 M0,-58 V-48 M0,48 V58" stroke="ACCENT" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  {
    slug: "mghal-digital-automation",
    code: "PRJ-09",
    title: "M.GH.AL Digital Automation",
    sub: "Social Scheduling & Workflow Engine",
    tag: "AUTOMATION · AGPL-3.0",
    stack: ["Next.js", "NestJS", "Temporal"],
    bg1: "#071810", bg2: "#064E3B", bg3: "#14532D", accent: "#4ADE80", textSoft: "#DCFCE7",
    icon: `<rect x="-48" y="-36" width="34" height="28" rx="6" fill="ACCENT" fill-opacity="0.22" stroke="ACCENT" stroke-width="3.5"/><rect x="14" y="-36" width="34" height="28" rx="6" fill="ACCENT" fill-opacity="0.22" stroke="ACCENT" stroke-width="3.5"/><rect x="-17" y="16" width="34" height="28" rx="6" fill="ACCENT" fill-opacity="0.3" stroke="ACCENT" stroke-width="3.5"/><path d="M-14,-22 H14 M-31,-8 V30 H-17 M31,-8 V30 H17" fill="none" stroke="ACCENT" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  {
    slug: "fixtrack",
    code: "PRJ-10",
    title: "FixTrack",
    sub: "Maintenance & Technical Ticketing Ops",
    tag: "OPERATIONS · TICKETING",
    stack: ["Business Systems", "Workflow", "Ops"],
    bg1: "#111827", bg2: "#1F2937", bg3: "#374151", accent: "#F59E0B", textSoft: "#FEF3C7",
    icon: `<circle cx="0" cy="0" r="42" fill="none" stroke="ACCENT" stroke-width="4" stroke-dasharray="14 10"/><path d="M-24,24 L18,-18 M12,-28 L28,-12" stroke="ACCENT" stroke-width="6" stroke-linecap="round"/><circle cx="-24" cy="24" r="9" fill="ACCENT"/>`,
  },
  {
    slug: "abdulmalik-store-pro",
    code: "PRJ-11",
    title: "ABDULMALIK ERP",
    sub: "Retail POS, Inventory & Accounting Suite",
    tag: "COMMERCIAL ERP · POS",
    stack: ["Next.js", "PostgreSQL", "Docker"],
    bg1: "#1E0912", bg2: "#4C0519", bg3: "#881337", accent: "#FCD34D", textSoft: "#FEF3C7",
    icon: `<path d="M-44,-22 H44 L36,42 H-36 Z" fill="ACCENT" fill-opacity="0.18" stroke="ACCENT" stroke-width="4" stroke-linejoin="round"/><path d="M-24,-22 V-36 A24,18 0 0,1 24,-36 V-22" fill="none" stroke="ACCENT" stroke-width="4"/><path d="M-18,4 H18 M-12,18 H12" stroke="ACCENT" stroke-width="4" stroke-linecap="round"/>`,
  },
  {
    slug: "abdulmalik-store-management",
    code: "PRJ-12",
    title: "Abdulmalik Store Mgmt",
    sub: "Experimental Store Management Foundation",
    tag: "STORE FOUNDATION · LAB",
    stack: ["ERP Foundation", "POS", "Inventory"],
    bg1: "#061A2B", bg2: "#0C4A6E", bg3: "#0369A1", accent: "#7DD3FC", textSoft: "#E0F2FE",
    icon: `<polygon points="0,-48 46,-26 0,-4 -46,-26" fill="ACCENT" fill-opacity="0.28" stroke="ACCENT" stroke-width="3.5"/><path d="M-46,0 L0,22 L46,0 M-46,24 L0,46 L46,24" fill="none" stroke="ACCENT" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    slug: "alnasr-supermarket-erp",
    code: "PRJ-13",
    title: "AL-NASR ERP",
    sub: "Supermarket & Wholesale ERPNext Platform",
    tag: "ERPNEXT · FRAPPE V16",
    stack: ["ERPNext", "Frappe v16", "X POS"],
    bg1: "#041C11", bg2: "#064E3B", bg3: "#047857", accent: "#34D399", textSoft: "#D1FAE5",
    icon: `<polygon points="0,-52 45,-26 45,26 0,52 -45,26 -45,-26" fill="ACCENT" fill-opacity="0.16" stroke="ACCENT" stroke-width="4"/><rect x="-20" y="-20" width="40" height="40" rx="6" fill="none" stroke="ACCENT" stroke-width="4"/><circle cx="0" cy="0" r="8" fill="ACCENT"/>`,
  },
  {
    slug: "procurax-enterprise",
    code: "PRJ-14",
    title: "Procurax Enterprise",
    sub: "Enterprise Source-to-Pay Procurement",
    tag: "SOURCE-TO-PAY · APACHE 2.0",
    stack: ["FastAPI", "React 19", "PostgreSQL"],
    bg1: "#171007", bg2: "#451A03", bg3: "#78350F", accent: "#F59E0B", textSoft: "#FEF3C7",
    icon: `<circle cx="-34" cy="0" r="18" fill="ACCENT" fill-opacity="0.2" stroke="ACCENT" stroke-width="4"/><circle cx="34" cy="0" r="18" fill="ACCENT" fill-opacity="0.2" stroke="ACCENT" stroke-width="4"/><path d="M-14,-8 H14 L6,-16 M14,8 H-14 L-6,16" fill="none" stroke="ACCENT" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    slug: "almanar-college-portal",
    code: "PRJ-15",
    title: "Al-Manar College Portal",
    sub: "Academic Schedule & RBAC College Portal",
    tag: "ACADEMIC PORTAL · RBAC",
    stack: ["React", "Express", "Prisma"],
    bg1: "#07122B", bg2: "#172554", bg3: "#1E40AF", accent: "#EAB308", textSoft: "#FEF9C3",
    icon: `<path d="M-44,34 V-12 L0,-44 L44,-12 V34 Z" fill="ACCENT" fill-opacity="0.16" stroke="ACCENT" stroke-width="4" stroke-linejoin="round"/><path d="M-22,34 V4 H22 V34 M0,-26 V-12" stroke="ACCENT" stroke-width="4" stroke-linecap="round"/>`,
  },
  {
    slug: "yemen-universities-student-system",
    code: "PRJ-16",
    title: "Yemen Universities System",
    sub: "Multi-University Student & Ops Platform",
    tag: "HIGHER ED · PLATFORM",
    stack: ["React", "PostgreSQL", "JWT"],
    bg1: "#081430", bg2: "#1E3A8A", bg3: "#2563EB", accent: "#60A5FA", textSoft: "#DBEAFE",
    icon: `<polygon points="0,-42 52,-16 0,10 -52,-16" fill="ACCENT" fill-opacity="0.24" stroke="ACCENT" stroke-width="4" stroke-linejoin="round"/><path d="M-32,-4 V24 C-32,36 32,36 32,24 V-4 M44,-12 V26" fill="none" stroke="ACCENT" stroke-width="4" stroke-linecap="round"/>`,
  },
  {
    slug: "campusos",
    code: "PRJ-17",
    title: "CampusOS | Academic OS",
    sub: "Shared Flutter Academic Companion",
    tag: "COLLABORATIVE · FLUTTER",
    stack: ["Flutter", "Dart", "SQLite"],
    bg1: "#051E24", bg2: "#164E63", bg3: "#0E7490", accent: "#22D3EE", textSoft: "#CFFAFE",
    icon: `<circle cx="0" cy="0" r="46" fill="none" stroke="ACCENT" stroke-width="4"/><polygon points="0,-34 12,-4 34,0 12,4 0,34 -12,4 -34,0 -12,-4" fill="ACCENT" fill-opacity="0.28" stroke="ACCENT" stroke-width="3"/>`,
  },
  {
    slug: "ciphersphere",
    code: "PRJ-18",
    title: "CipherSphere",
    sub: "Interactive Desktop Cryptography Lab",
    tag: "CYBERSECURITY · CRYPTO",
    stack: ["Python", "PyQt6", "Cryptography"],
    bg1: "#03140D", bg2: "#064E3B", bg3: "#065F46", accent: "#10B981", textSoft: "#D1FAE5",
    icon: `<rect x="-34" y="-6" width="68" height="48" rx="10" fill="ACCENT" fill-opacity="0.2" stroke="ACCENT" stroke-width="4"/><path d="M-20,-6 V-24 A20,20 0 0,1 20,-24 V-6" fill="none" stroke="ACCENT" stroke-width="4.5"/><circle cx="0" cy="18" r="7" fill="ACCENT"/>`,
  },
  {
    slug: "academicos",
    code: "PRJ-19",
    title: "AcademicOS",
    sub: "Standalone Manar Schedule Repository",
    tag: "ACADEMIC SCHEDULE · API",
    stack: ["React", "Express", "PostgreSQL"],
    bg1: "#140A26", bg2: "#3B0764", bg3: "#581C87", accent: "#C084FC", textSoft: "#F3E8FF",
    icon: `<rect x="-44" y="-36" width="88" height="76" rx="10" fill="ACCENT" fill-opacity="0.16" stroke="ACCENT" stroke-width="4"/><path d="M-44,-12 H44 M-20,-46 V-26 M20,-46 V-26 M-20,10 H20 M-20,26 H8" stroke="ACCENT" stroke-width="4" stroke-linecap="round"/>`,
  },
];

const escXml = (v) => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

for (const p of projects) {
  const iconSvg = p.icon.replaceAll("ACCENT", p.accent);
  const pills = p.stack
    .map((s, idx) => {
      const x = 76 + idx * 172;
      return `<g transform="translate(${x}, 526)">
      <rect width="156" height="40" rx="10" fill="${p.accent}" fill-opacity="0.12" stroke="${p.accent}" stroke-opacity="0.45"/>
      <text x="78" y="25" text-anchor="middle" fill="${p.textSoft}" font-family="ui-monospace,SFMono-Regular,monospace" font-size="14" font-weight="700">${escXml(s)}</text>
    </g>`;
    })
    .join("\n    ");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" role="img" aria-label="${escXml(p.title)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="55%" stop-color="${p.bg2}"/>
      <stop offset="100%" stop-color="${p.bg3}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.42" r="0.52">
      <stop offset="0%" stop-color="${p.accent}" stop-opacity="0.32"/>
      <stop offset="55%" stop-color="${p.bg3}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${p.bg1}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#FFFFFF" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <rect width="1200" height="675" fill="url(#grid)"/>
  <rect width="1200" height="675" fill="url(#glow)"/>
  <rect x="28" y="28" width="1144" height="619" rx="22" fill="none" stroke="${p.accent}" stroke-opacity="0.36" stroke-width="1.5"/>
  <path d="M28 68 V46 A18 18 0 0 1 46 28 H68 M1132 28 H1154 A18 18 0 0 1 1172 46 V68 M28 607 V629 A18 18 0 0 0 46 647 H68 M1132 647 H1154 A18 18 0 0 0 1172 629 V607" fill="none" stroke="${p.accent}" stroke-width="3.5" stroke-linecap="round"/>

  <rect x="76" y="74" width="330" height="36" rx="18" fill="${p.accent}" fill-opacity="0.14" stroke="${p.accent}" stroke-opacity="0.5"/>
  <text x="98" y="97" fill="${p.textSoft}" font-family="ui-monospace,SFMono-Regular,monospace" font-size="13" font-weight="700" letter-spacing="1.4">${escXml(p.tag)}</text>
  <text x="1124" y="97" text-anchor="end" fill="${p.accent}" font-family="ui-monospace,SFMono-Regular,monospace" font-size="16" font-weight="800" letter-spacing="2">${escXml(p.code)}</text>

  <g transform="translate(945, 325)">
    <circle r="154" fill="${p.bg1}" fill-opacity="0.55" stroke="${p.accent}" stroke-opacity="0.28" stroke-width="1.5"/>
    <circle r="122" fill="none" stroke="${p.accent}" stroke-opacity="0.48" stroke-width="2" stroke-dasharray="10 8"/>
    <circle r="92" fill="${p.accent}" fill-opacity="0.08" stroke="${p.accent}" stroke-opacity="0.7" stroke-width="2"/>
    ${iconSvg}
  </g>

  <text x="76" y="250" fill="#FFFFFF" font-family="system-ui,-apple-system,Segoe UI,Arial,sans-serif" font-size="54" font-weight="800">${escXml(p.title)}</text>
  <text x="76" y="305" fill="${p.textSoft}" font-family="system-ui,-apple-system,Segoe UI,Arial,sans-serif" font-size="24" font-weight="500" opacity="0.92">${escXml(p.sub)}</text>
  <line x1="76" y1="346" x2="640" y2="346" stroke="${p.accent}" stroke-opacity="0.45" stroke-width="2"/>
  <text x="76" y="392" fill="${p.accent}" font-family="ui-monospace,SFMono-Regular,monospace" font-size="15" font-weight="700" letter-spacing="1.8">M.GH.AL · VERIFIED ENGINEERING RECORD</text>

  ${pills}
</svg>
`;
  writeFileSync(path.join(outDir, `${p.slug}.svg`), svg, "utf8");
}

console.log(`Generated ${projects.length} distinct project logo/brand SVG covers in ${outDir}`);
