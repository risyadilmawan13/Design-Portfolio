// =============================================================
//  SITE CONFIG — edit this one file to change the whole website.
//  Text, links, projects, colors all live here.
//  After editing: save, commit, push. GitHub deploys it for you.
// =============================================================

export const site = {
  // ---- Deployment -------------------------------------------
  // Your live URL. For a repo named "<username>.github.io", use
  // "https://<username>.github.io" and base "/".
  // For any other repo name (e.g. "portfolio"), use base "/portfolio".
  // With a custom domain, use "https://yourdomain.com" and base "/".
  url: "https://risyadilmawan13.github.io",
  base: "/Design-Portfolio",

  // ---- SEO / browser tab -------------------------------------
  title: "Muhamad Risyad Ilmawan — Product Designer",
  description:
    "Product designer with 8+ years shipping fintech and e-commerce products in Indonesia.",

  // ---- Header -------------------------------------------------
  name: "Muhamad Risyad Ilmawan",
  nav: [
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  // ---- Hero ---------------------------------------------------
  hero: {
    greeting: "Hi, I’m Risyad",
    // The words inside { } take turns, one at a time.
    rolePrefix: "I’m a",
    roles: ["Product Designer", "Storyteller", "Product Builder", "Pattern-Seeker", "Holistic Thinker"],
    roleSuffix: "from 🇮🇩",
    // Each item is one line.
    intro: [
      "8+ years of shipping fintech and e-commerce products in Indonesia.",
      "Currently working for Indodana, the #1 financial service & BNPL app in Indonesia.",
    ],
    cta: { label: "See My Projects", href: "#projects" },
    object: true, // the rotating wireframe object; false to hide
  },

  // ---- Projects -----------------------------------------------
  // Each project gets its own full-screen panel, in this order.
  // images: up to 3 paths in /public/images/ — the first is the big one.
  //   Leave empty ([]) to show plain tiles until you add screenshots.
  // href: the "Details" link (the case study page, once we build it).
  projects: [
    {
      year: "2024",
      title: "Convert Tenure",
      company: "Indodana",
      images: [
        "/images/convert-tenure/hero.png",
        "/images/convert-tenure/hero.png",
        "/images/convert-tenure/hero.png"
      ],
      href: "#",
    },
    {
      year: "2025",
      title: "Pricing & Urgency Experiment",
      company: "Indodana",
      images: [],
      href: "#",
    },
    {
      year: "2023",
      title: "Employee Benefit Portal",
      company: "Cermati",
      images: [],
      href: "#",
    },
    {
      year: "2020",
      title: "Product Card Revamp",
      company: "Dekoruma",
      images: [],
      href: "#",
    },
  ] as { year: string; title: string; company: string; images: string[]; href: string }[],

  // ---- About --------------------------------------------------
  about: {
    heading: "About",
    // Each item is one paragraph.
    paragraphs: [
      "I design the moments where people make money decisions: picking a loan tenure, accepting a cash loan, managing their team’s insurance.",
      "I work closely with PMs and engineers, and I judge my work by what it moves: revenue, conversion, adoption.",
    ],
    photo: "/images/me.webp", // leave empty ("") to hide
    resume: "", // e.g. "/resume.pdf" — leave empty to hide the button
  },

  // ---- Contact ------------------------------------------------
  contact: {
    heading: "Let’s talk",
    text: "Open to Product Designer roles. If your team designs for money decisions, I’d love to hear about it.",
    email: "risyadilmawan13@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/risyadilmawan/" },
      { label: "Dribbble", href: "https://dribbble.com/risyadilmawan" }, 
      { label: "Behance", href: "https://be.net/miwon" },
    ],
  },

  // ---- Theme --------------------------------------------------
  // Minimal black with a retro magenta accent. Font: Plus Jakarta Sans
  // (bundled with the site; see "Change fonts" in README.md).
  theme: {
    background: "#000000", // page
    text: "#ffffff", // main text
    muted: "#a3a3a3", // secondary text
    border: "rgba(255, 255, 255, 0.16)", // thin lines
    accent: "#00ff99", // magenta: wireframe object, stars, braces
    panel: "#000000", // left (text) side of each project panel
    panelText: "#ffffff", // text on the project panel
  },
};

export type Site = typeof site;
