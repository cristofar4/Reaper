import type { IconName } from "@/components/common/Icon";

/* ----------------------------------------------------------------------------
 * Core capability domains (Home + About)
 * ------------------------------------------------------------------------- */
export type Domain = {
  id: string;
  index: string;
  icon: IconName;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
};

export const DOMAINS: Domain[] = [
  {
    id: "aerospace",
    index: "01",
    icon: "plane",
    title: "Aerospace Engineering",
    subtitle: "Hypersonic & Aerostructures",
    description:
      "Airframes, propulsion, and aerostructures engineered for the full envelope — from low-altitude loiter to hypersonic transit. We design vehicles that survive where others can't fly.",
    tags: ["Hypersonics", "Propulsion", "Aerostructures", "Thermal"],
  },
  {
    id: "robotics",
    index: "02",
    icon: "bot",
    title: "Robotics",
    subtitle: "Field & Aerial Robotics",
    description:
      "Resilient robotic platforms — aerial, ground, and maritime — that perceive, decide, and act in contested, GPS-denied, and degraded environments without a human in the loop.",
    tags: ["Manipulation", "Locomotion", "Swarms", "Field Autonomy"],
  },
  {
    id: "autonomy",
    index: "03",
    icon: "waypoints",
    title: "Autonomous Systems",
    subtitle: "Mission Autonomy",
    description:
      "REAPER OS — a mission autonomy stack that fuses perception, planning, and control to run multi-agent operations at machine speed, with verifiable, auditable decision logic.",
    tags: ["Planning", "Multi-Agent", "Verifiable AI", "Edge Control"],
  },
  {
    id: "sensors",
    index: "04",
    icon: "radar",
    title: "Advanced Sensors",
    subtitle: "Multispectral Sensing",
    description:
      "Multispectral, SAR, LiDAR, RF, and quantum-grade sensing fused into a single coherent picture of the battlespace — seeing further, faster, and through the things that hide.",
    tags: ["SAR", "LiDAR", "RF/SIGINT", "Quantum Sensing"],
  },
  {
    id: "satellites",
    index: "05",
    icon: "satellite",
    title: "Satellite Technologies",
    subtitle: "Orbital Constellations",
    description:
      "Software-defined satellites and resilient LEO constellations delivering persistent ISR, secure comms, and space domain awareness with on-orbit edge compute.",
    tags: ["LEO Constellations", "On-Orbit Compute", "Optical Links", "SDA"],
  },
  {
    id: "ai",
    index: "06",
    icon: "brain",
    title: "Artificial Intelligence",
    subtitle: "Edge & Mission AI",
    description:
      "Neuromorphic and foundation models compressed to the tactical edge — perception, fusion, and decision support that operates within milliseconds, offline, under jamming.",
    tags: ["Edge Inference", "Sensor Fusion", "Foundation Models", "Trust"],
  },
  {
    id: "security",
    index: "07",
    icon: "shield",
    title: "Future Security",
    subtitle: "Integrated Defense",
    description:
      "Layered, networked defense systems — from counter-UAS to space domain awareness — orchestrated into a single resilient mesh that adapts faster than the threat.",
    tags: ["Counter-UAS", "C2 Mesh", "Resilience", "Zero Trust"],
  },
];

/* ----------------------------------------------------------------------------
 * Company stats
 * ------------------------------------------------------------------------- */
export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
};

export const STATS: Stat[] = [
  { value: 47, label: "Patents Filed" },
  { value: 12, label: "Active Programs" },
  { value: 6, label: "Orbital Assets" },
  { value: 99.99, suffix: "%", decimals: 2, label: "System Uptime" },
  { value: 1400, suffix: "+", label: "Engineers" },
  { value: 23, label: "Nations Served" },
];

/* ----------------------------------------------------------------------------
 * Featured programs / projects
 * ------------------------------------------------------------------------- */
export type Project = {
  id: string;
  codename: string;
  name: string;
  category: string;
  year: string;
  status: "Operational" | "In Trials" | "Classified" | "Development";
  summary: string;
  description: string;
  stats: { label: string; value: string }[];
  image: string;
  accent: string;
};

export const PROJECTS: Project[] = [
  {
    id: "vanta",
    codename: "VANTA",
    name: "Autonomous Stealth UCAV",
    category: "Aerospace · Autonomy",
    year: "2024",
    status: "In Trials",
    summary:
      "A low-observable uncrewed combat aircraft that flies, fights, and returns with no operator in the loop.",
    description:
      "VANTA pairs a tailless flying-wing airframe with REAPER OS to execute deep-penetration ISR and strike missions autonomously. Its distributed sensor skin and onboard mission AI let it re-task mid-flight against emergent threats.",
    stats: [
      { label: "Endurance", value: "36 hrs" },
      { label: "Ceiling", value: "58,000 ft" },
      { label: "RCS", value: "Class V" },
    ],
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1400&q=80",
    accent: "#3DF0E4",
  },
  {
    id: "echelon",
    codename: "ECHELON",
    name: "ISR Satellite Constellation",
    category: "Orbital · Sensing",
    year: "2025",
    status: "Operational",
    summary:
      "A 120-satellite LEO mesh delivering persistent, sub-meter intelligence over any point on Earth.",
    description:
      "ECHELON fuses optical, SAR, and RF payloads with on-orbit edge compute, collapsing the sensor-to-decision timeline from hours to seconds. Optical inter-satellite links keep data inside an encrypted mesh from capture to ground.",
    stats: [
      { label: "Satellites", value: "120" },
      { label: "Revisit", value: "9 min" },
      { label: "Resolution", value: "0.4 m" },
    ],
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1400&q=80",
    accent: "#15D6C8",
  },
  {
    id: "oracle",
    codename: "ORACLE",
    name: "AI Command & Control Mesh",
    category: "AI · Command",
    year: "2023",
    status: "Operational",
    summary:
      "A decision-support fabric that turns thousands of sensor feeds into a single, actionable picture.",
    description:
      "ORACLE ingests multi-domain sensor data and presents commanders with ranked courses of action in real time. Every recommendation is explainable, traceable, and bounded by human-defined rules of engagement.",
    stats: [
      { label: "Feeds", value: "12,000+" },
      { label: "Latency", value: "<40 ms" },
      { label: "Domains", value: "5" },
    ],
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    accent: "#3DF0E4",
  },
  {
    id: "aegis",
    codename: "AEGIS LINE",
    name: "Counter-UAS Defense Grid",
    category: "Defense · Sensing",
    year: "2024",
    status: "Operational",
    summary:
      "An adaptive, layered shield that detects, tracks, and neutralizes hostile drones at scale.",
    description:
      "AEGIS LINE meshes radar, RF, and electro-optical sensors with autonomous effectors to defeat single drones and saturating swarms alike — defending fixed sites, fleets, and forces on the move.",
    stats: [
      { label: "Coverage", value: "360°" },
      { label: "Range", value: "12 km" },
      { label: "Swarm", value: "200+ trk" },
    ],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    accent: "#FF4D4D",
  },
  {
    id: "helios",
    codename: "HELIOS",
    name: "Solar Pseudo-Satellite",
    category: "Aerospace · Endurance",
    year: "2025",
    status: "Development",
    summary:
      "A solar-electric aircraft that loiters in the stratosphere for months as a persistent eye.",
    description:
      "HELIOS bridges the gap between drones and satellites — flying above weather and air traffic at 65,000 ft, providing satellite-class persistence at a fraction of the cost, repositionable on demand.",
    stats: [
      { label: "Endurance", value: "90 days" },
      { label: "Altitude", value: "65,000 ft" },
      { label: "Wingspan", value: "78 m" },
    ],
    image:
      "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1400&q=80",
    accent: "#FFB627",
  },
  {
    id: "atlas",
    codename: "ATLAS",
    name: "Autonomous Logistics Robot",
    category: "Robotics · Logistics",
    year: "2023",
    status: "Operational",
    summary:
      "A rugged ground robot that resupplies forward forces across terrain no vehicle should cross.",
    description:
      "ATLAS carries 400 kg over broken ground, navigating autonomously in GPS-denied environments. It convoys, scouts, and casualty-evacuates — keeping people out of the most dangerous last mile.",
    stats: [
      { label: "Payload", value: "400 kg" },
      { label: "Range", value: "320 km" },
      { label: "Grade", value: "45°" },
    ],
    image:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1400&q=80",
    accent: "#15D6C8",
  },
];

/* ----------------------------------------------------------------------------
 * Technologies (deep dives)
 * ------------------------------------------------------------------------- */
export type Technology = {
  id: string;
  icon: IconName;
  name: string;
  category: string;
  description: string;
  capabilities: string[];
  metric: { value: string; label: string };
};

export const TECHNOLOGIES: Technology[] = [
  {
    id: "reaper-os",
    icon: "cpu",
    name: "REAPER OS",
    category: "Autonomy Platform",
    description:
      "The operating system for autonomous machines. A real-time, safety-certified stack that unifies perception, planning, and control across every Reaper platform.",
    capabilities: [
      "Deterministic real-time core",
      "Behavior trees + planning",
      "Hardware-in-the-loop sim",
      "Over-the-air mission update",
    ],
    metric: { value: "<10 ms", label: "Control loop" },
  },
  {
    id: "sensor-fusion",
    icon: "layers",
    name: "Coherent Fusion Engine",
    category: "Sensing",
    description:
      "Fuses optical, SAR, LiDAR, RF, and acoustic streams into one probabilistic world model — resolving targets that any single sensor would miss.",
    capabilities: [
      "Multi-modal fusion",
      "All-weather tracking",
      "Anti-spoof / anti-jam",
      "Sub-meter geolocation",
    ],
    metric: { value: "12k", label: "Tracks / sec" },
  },
  {
    id: "edge-ai",
    icon: "brain",
    name: "Neuromorphic Edge AI",
    category: "Artificial Intelligence",
    description:
      "Foundation and spiking neural models compressed onto radiation-hardened silicon, delivering datacenter inference at the tactical edge — offline and under jamming.",
    capabilities: [
      "On-device foundation models",
      "Spiking neural compute",
      "Rad-hardened silicon",
      "Explainable decisions",
    ],
    metric: { value: "80 TOPS", label: "Per watt" },
  },
  {
    id: "propulsion",
    icon: "rocket",
    name: "Hybrid-Electric Propulsion",
    category: "Aerospace",
    description:
      "Distributed hybrid-electric and scramjet propulsion that extends range, slashes thermal signature, and unlocks the high-supersonic envelope.",
    capabilities: [
      "Distributed electric fans",
      "Scramjet integration",
      "Thermal signature control",
      "Regenerative energy",
    ],
    metric: { value: "Mach 6", label: "Demonstrated" },
  },
  {
    id: "mesh-comms",
    icon: "network",
    name: "Resilient Mesh Comms",
    category: "Connectivity",
    description:
      "A self-healing, zero-trust communications mesh spanning ground, air, and orbit — encrypted end-to-end and resistant to jamming and interception.",
    capabilities: [
      "Self-healing routing",
      "Optical inter-sat links",
      "Post-quantum crypto",
      "Low-probability intercept",
    ],
    metric: { value: "100 Gb/s", label: "Optical link" },
  },
  {
    id: "materials",
    icon: "atom",
    name: "Adaptive Metamaterials",
    category: "Materials Science",
    description:
      "Programmable metamaterials and additive aerostructures that tune their radar, thermal, and structural properties in flight.",
    capabilities: [
      "Tunable RCS surfaces",
      "Additive aerostructures",
      "Self-healing composites",
      "Thermal protection",
    ],
    metric: { value: "−40 dB", label: "RCS reduction" },
  },
];

/* ----------------------------------------------------------------------------
 * Research areas + publications
 * ------------------------------------------------------------------------- */
export type ResearchArea = {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  progress: number;
  horizon: string;
};

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: "swarm",
    icon: "boxes",
    title: "Swarm Intelligence",
    description:
      "Decentralized control theory enabling thousands of agents to behave as a single adaptive organism with no single point of failure.",
    progress: 78,
    horizon: "Near-term",
  },
  {
    id: "hypersonics",
    icon: "wind",
    title: "Hypersonic Flight",
    description:
      "Air-breathing propulsion, thermal protection, and guidance for sustained, maneuverable flight above Mach 5.",
    progress: 64,
    horizon: "Mid-term",
  },
  {
    id: "quantum",
    icon: "atom",
    title: "Quantum Sensing",
    description:
      "Quantum magnetometry and inertial sensing for navigation and detection in fully GPS-denied environments.",
    progress: 41,
    horizon: "Long-term",
  },
  {
    id: "neuromorphic",
    icon: "binary",
    title: "Neuromorphic Compute",
    description:
      "Brain-inspired silicon that delivers orders-of-magnitude efficiency for always-on perception at the edge.",
    progress: 57,
    horizon: "Mid-term",
  },
  {
    id: "trust",
    icon: "lock",
    title: "Trustworthy Autonomy",
    description:
      "Formal verification, runtime assurance, and explainability that make autonomous decisions auditable and safe.",
    progress: 69,
    horizon: "Near-term",
  },
  {
    id: "sda",
    icon: "orbit",
    title: "Space Domain Awareness",
    description:
      "Cataloguing, tracking, and predicting the behavior of every object in orbit to keep critical space assets safe.",
    progress: 52,
    horizon: "Mid-term",
  },
];

export type Publication = {
  title: string;
  venue: string;
  year: string;
  field: string;
};

export const PUBLICATIONS: Publication[] = [
  {
    title:
      "Runtime Assurance for Multi-Agent Mission Autonomy in Contested Airspace",
    venue: "Journal of Field Robotics",
    year: "2025",
    field: "Autonomy",
  },
  {
    title:
      "Coherent Multi-Sensor Fusion Under Adversarial Jamming Conditions",
    venue: "IEEE Trans. Aerospace & Electronic Systems",
    year: "2025",
    field: "Sensing",
  },
  {
    title:
      "Energy-Proportional Spiking Inference for Always-On Edge Perception",
    venue: "NeurIPS",
    year: "2024",
    field: "Artificial Intelligence",
  },
  {
    title:
      "Optical Inter-Satellite Links for Resilient LEO Constellation Meshes",
    venue: "AIAA SciTech Forum",
    year: "2024",
    field: "Orbital",
  },
  {
    title: "Tunable Metamaterial Skins for In-Flight Radar Signature Control",
    venue: "Nature Materials",
    year: "2023",
    field: "Materials",
  },
];

/* ----------------------------------------------------------------------------
 * About — timeline, values, leadership
 * ------------------------------------------------------------------------- */
export type Milestone = {
  year: string;
  title: string;
  description: string;
};

export const TIMELINE: Milestone[] = [
  {
    year: "2019",
    title: "Reaper Founded",
    description:
      "Established in the Mojave with a single thesis: autonomy will define the next century of aerospace and defense.",
  },
  {
    year: "2020",
    title: "First Autonomous Flight",
    description:
      "Our prototype completed a 14-hour fully autonomous ISR mission with zero operator intervention.",
  },
  {
    year: "2021",
    title: "REAPER OS 1.0",
    description:
      "Shipped the first safety-certified autonomy stack, now the backbone of every platform we build.",
  },
  {
    year: "2023",
    title: "ORACLE Goes Operational",
    description:
      "Our AI command mesh entered service, fusing thousands of feeds into real-time decision support.",
  },
  {
    year: "2024",
    title: "Mach 6 Demonstrated",
    description:
      "Sustained, maneuverable hypersonic flight validated our air-breathing propulsion program.",
  },
  {
    year: "2025",
    title: "ECHELON Constellation",
    description:
      "Deployed a 120-satellite LEO constellation delivering persistent global intelligence.",
  },
  {
    year: "2026",
    title: "1,400 Engineers Strong",
    description:
      "Operating across four continents, serving 23 allied nations with frontier autonomy.",
  },
];

export type Value = {
  icon: IconName;
  title: string;
  description: string;
};

export const VALUES: Value[] = [
  {
    icon: "target",
    title: "Mission First",
    description:
      "We exist to protect people and freedom. Every line of code and every weld serves that end.",
  },
  {
    icon: "lock",
    title: "Earned Trust",
    description:
      "Autonomy without accountability is unacceptable. Our systems are auditable, explainable, and safe by design.",
  },
  {
    icon: "zap",
    title: "Machine Speed",
    description:
      "We compress the distance between sensing and deciding until the advantage is decisive.",
  },
  {
    icon: "shield",
    title: "Resilience",
    description:
      "We assume the network will break, the signal will jam, and the plan will fail — and we engineer to win anyway.",
  },
];

export type Leader = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export const LEADERSHIP: Leader[] = [
  {
    name: "Dr. Elara Voss",
    role: "Founder & Chief Executive",
    bio: "Former DARPA program director. Pioneered runtime assurance for autonomous systems.",
    initials: "EV",
  },
  {
    name: "Marcus Chen",
    role: "Chief Technology Officer",
    bio: "Built flight software at three space programs. Architect of REAPER OS.",
    initials: "MC",
  },
  {
    name: "Dr. Amara Okafor",
    role: "Head of Research",
    bio: "Quantum sensing physicist. 40+ publications on resilient navigation.",
    initials: "AO",
  },
  {
    name: "Jonas Reyes",
    role: "VP, Aerospace Engineering",
    bio: "Led airframe design for two hypersonic demonstrators before joining Reaper.",
    initials: "JR",
  },
];

/* ----------------------------------------------------------------------------
 * Gallery
 * ------------------------------------------------------------------------- */
export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  span: "tall" | "wide" | "normal";
  gradient: string;
};

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Orbital Mesh — ECHELON",
    category: "Orbital",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    span: "tall",
    gradient: "from-plasma-700/30 to-ink",
  },
  {
    id: "g2",
    title: "Autonomous Flight Test",
    category: "Aerospace",
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1200&q=80",
    span: "normal",
    gradient: "from-plasma/20 to-ink",
  },
  {
    id: "g3",
    title: "Deep Space Tracking",
    category: "SDA",
    image:
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1200&q=80",
    span: "wide",
    gradient: "from-plasma-700/20 to-ink",
  },
  {
    id: "g4",
    title: "Sensor Fusion Lab",
    category: "Sensing",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    span: "normal",
    gradient: "from-signal/20 to-ink",
  },
  {
    id: "g5",
    title: "Earth Observation",
    category: "Orbital",
    image:
      "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1200&q=80",
    span: "tall",
    gradient: "from-plasma/20 to-ink",
  },
  {
    id: "g6",
    title: "Autonomy Stack",
    category: "AI",
    image:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=80",
    span: "normal",
    gradient: "from-plasma-700/25 to-ink",
  },
  {
    id: "g7",
    title: "Constellation Assembly",
    category: "Orbital",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80",
    span: "wide",
    gradient: "from-plasma/15 to-ink",
  },
  {
    id: "g8",
    title: "Edge Compute Core",
    category: "AI",
    image:
      "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1200&q=80",
    span: "normal",
    gradient: "from-plasma-700/25 to-ink",
  },
  {
    id: "g9",
    title: "Nebula Field Survey",
    category: "Research",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
    span: "normal",
    gradient: "from-plasma/20 to-ink",
  },
];

/* ----------------------------------------------------------------------------
 * Careers
 * ------------------------------------------------------------------------- */
export type Role = {
  title: string;
  team: string;
  location: string;
  type: string;
};

export const ROLES: Role[] = [
  {
    title: "Senior Autonomy Engineer",
    team: "REAPER OS",
    location: "Mojave, CA",
    type: "Full-time",
  },
  {
    title: "Flight Controls Engineer",
    team: "Aerospace",
    location: "Mojave, CA",
    type: "Full-time",
  },
  {
    title: "Spacecraft Systems Engineer",
    team: "Orbital",
    location: "Long Beach, CA",
    type: "Full-time",
  },
  {
    title: "ML Research Scientist — Edge AI",
    team: "Research",
    location: "Remote / Hybrid",
    type: "Full-time",
  },
  {
    title: "RF & Signals Engineer",
    team: "Sensing",
    location: "Huntsville, AL",
    type: "Full-time",
  },
  {
    title: "Embedded Systems Engineer",
    team: "Robotics",
    location: "Mojave, CA",
    type: "Full-time",
  },
  {
    title: "Mission Operations Lead",
    team: "Operations",
    location: "Colorado Springs, CO",
    type: "Full-time",
  },
  {
    title: "Mechanical Design Engineer",
    team: "Aerospace",
    location: "Mojave, CA",
    type: "Full-time",
  },
];

export const PERKS: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "rocket",
    title: "Frontier Work",
    description:
      "Ship systems that fly, orbit, and operate in the real world — not slideware.",
  },
  {
    icon: "brain",
    title: "World-Class Peers",
    description:
      "Work alongside the engineers who wrote the textbooks on autonomy and aerospace.",
  },
  {
    icon: "gauge",
    title: "Ownership & Equity",
    description:
      "Every team member shares in the upside of what we build together.",
  },
  {
    icon: "shield",
    title: "Purpose",
    description:
      "Defend the people and the freedoms that make this work worth doing.",
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Do I need a security clearance to apply?",
    a: "Most roles do not require an active clearance to start. For positions that do, we sponsor and guide you through the full clearance process.",
  },
  {
    q: "Is remote work available?",
    a: "Research and software roles offer hybrid and remote options. Hardware, flight-test, and operations roles are on-site at one of our facilities.",
  },
  {
    q: "What does the interview process look like?",
    a: "A short intro call, a technical deep-dive with the team, a systems or design exercise, and a final values conversation with leadership — typically two weeks end to end.",
  },
  {
    q: "Do you hire new graduates?",
    a: "Yes. Our Reaper Fellowship places exceptional new graduates directly onto flagship programs with senior mentorship from day one.",
  },
];

/* ----------------------------------------------------------------------------
 * Partners marquee
 * ------------------------------------------------------------------------- */
export const PARTNERS = [
  "DARPA",
  "Space Force",
  "Lockheed",
  "DIU",
  "NATO",
  "JPL",
  "Anduril",
  "In-Q-Tel",
];
