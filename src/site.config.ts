// =============================================================
//  SITE CONFIG — edit this one file to change the whole website.
//  Text, links, projects, colors and fonts all live here.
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
    greeting: "Hi, I’m Risyad!",
    role: "a Product Designer based in 🇮🇩",
    // Each item is one line.
    intro: [
      "8+ years of shipping fintech and e-commerce products in Indonesia.",
      "Currently working for Indodana, the #1 BNPL & financial service in Indonesia.",
    ],
    cta: { label: "See My Projects", href: "#projects" },
  },

  // ---- Projects -----------------------------------------------
  // Order here = order on the page. Put images in /public/images/.
  // Leave "image" empty ("") to show a plain placeholder.
  // "href" will point to the case study page once we build it.
  projects: [
    {
      number: "01",
      title: "Convert Tenure",
      company: "Indodana",
      year: "2024",
      summary: "Letting PayLater users stretch a bill into smaller installments.",
      outcome: "~IDR 145M added revenue · ~2% shift to longer tenures",
      image: "",
      href: "#",
    },
    {
      number: "02",
      title: "Pricing & Urgency Experiment",
      company: "Indodana",
      year: "2025",
      summary: "How far can e-commerce urgency tactics go in lending?",
      outcome: "~1% higher disbursement · ~IDR 4.0B more disbursed",
      image: "",
      href: "#",
    },
    {
      number: "03",
      title: "Employee Benefit Portal",
      company: "Cermati",
      year: "2023",
      summary: "Letting HR teams manage staff insurance themselves.",
      outcome: "35% of clients adopted it in 3 months",
      image: "",
      href: "#",
    },
    {
      number: "04",
      title: "Product Card Revamp",
      company: "Dekoruma",
      year: "2020",
      summary: "Bringing in-store merchandising online.",
      outcome: "5% lower bounce · 12% more private-label sales",
      image: "",
      href: "#",
    },
  ],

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
      { label: "LinkedIn", href: "https://www.linkedin.com/in/" }, // TODO: your profile URL
      { label: "Dribbble", href: "https://dribbble.com/" }, // TODO: your profile URL
      { label: "Behance", href: "https://be.net/miwon" },
    ],
  },

  // ---- Theme --------------------------------------------------
  // Black Y2K theme. Fonts are bundled with the site (Unbounded for
  // headings, Inter for text, Space Mono for small labels); to swap a
  // font, see "Change fonts" in README.md.
  theme: {
    background: "#0a0a0a", // page
    surface: "#141414", // cards and windows
    text: "#f2f2f2", // main text
    muted: "#9a9a9a", // secondary text
    border: "rgba(255, 255, 255, 0.14)", // thin lines
    accent: "#d4ff3a", // acid lime: links, outcomes, hover
    accentText: "#0a0a0a", // text on top of the accent colour
  },
};

export type Site = typeof site;
