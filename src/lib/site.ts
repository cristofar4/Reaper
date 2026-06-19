export const SITE = {
  name: "REAPER",
  fullName: "Reaper Systems",
  tagline: "Autonomous Aerospace & Defense",
  description:
    "Engineering the autonomous aerospace, orbital, and defense systems that secure the next century.",
  founded: 2019,
  hq: "Mojave Aerospace Port, California",
  email: "command@reaper.systems",
  phone: "+1 (760) 555-0142",
  social: {
    x: "https://x.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    youtube: "https://youtube.com",
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
  index: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", index: "01" },
  { label: "About", href: "/about", index: "02" },
  { label: "Technologies", href: "/technologies", index: "03" },
  { label: "Research", href: "/research", index: "04" },
  { label: "Projects", href: "/projects", index: "05" },
  { label: "Gallery", href: "/gallery", index: "06" },
  { label: "Careers", href: "/careers", index: "07" },
  { label: "Contact", href: "/contact", index: "08" },
];
