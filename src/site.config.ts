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
    "Product designer with 8+ years shipping fintech and e-commerce products.",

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
    rolePrefix: "I’m a",
    // Click the role (or the object above it) to see the next one; left
    // alone, it shuffles to another (see autoShuffle).
    // shape: what the object turns into for that role. Ready: "cube",
    // "book", "cards", "joystick", "bulb", "browser". Any other name shows
    // the cube for now.
    roles: [
      { label: "Product Designer", shape: "cube" },
      { label: "Storyteller", shape: "book" },
      { label: "Product Builder", shape: "cards" },
      { label: "UI Engineer", shape: "browser" },
      { label: "Game-Maker", shape: "joystick" },
      { label: "Holistic Thinker", shape: "bulb" },
    ],
    // Seconds of no interaction before the hero shows a random other role
    // on its own. 0 turns it off. Always off for reduced motion.
    autoShuffle: 3,
    // Each item is one line.
    intro: [
      "8+ years of shipping fintech and e-commerce products.",
      "Currently working for Indodana, #1 financial service & BNPL app in Indonesia.",
    ],
    cta: { label: "See My Projects", href: "#projects" },
    object: true, // the rotating wireframe object; false to hide
  },

  // ---- Projects -----------------------------------------------
  // Shown as a grid of tall cards, two per row, in this order.
  // thumbnail: one image in /public/images/, portrait 4:5 (1600 x 2000 px).
  //   Keep the bottom third calm: the title sits on top of it.
  //   Leave empty ("") to show a plain card until you add one.
  // summary + result: revealed when someone hovers the card
  //   (always shown on phones). Leave either empty ("") to hide it.
  // href: where the card links (the case study page, once we build it).
  projects: [
    {
      year: "2024",
      title: "Convert Tenure",
      company: "Indodana",
      thumbnail: "/images/convert-tenure/hero.png",
      summary: "Letting PayLater users stretch a bill into smaller installments.",
      result: "~IDR 145M added revenue · ~2% shift to longer tenures",
      href: "#",
    },
    {
      year: "2025",
      title: "Pricing & Urgency Experiment",
      company: "Indodana",
      thumbnail: "/images/proj-2/hero-loop.mp4",
      summary: "How far can e-commerce urgency tactics go in lending?",
      result: "~1% higher disbursement · ~IDR 4.0B more disbursed",
      href: "#",
    },
    {
      year: "2023",
      title: "Employee Benefit Portal",
      company: "Cermati",
      thumbnail: "/images/convert-tenure/indodana_tilt_loop.mp4",
      summary: "Letting HR teams manage staff insurance themselves.",
      result: "35% of clients adopted it in 3 months",
      href: "#",
    },
    {
      year: "2020",
      title: "Product Card Revamp",
      company: "Dekoruma",
      thumbnail: "/images/convert-tenure/indodana_tilt_loop.mp4",
      summary: "Bringing in-store merchandising online.",
      result: "5% lower bounce · 12% more private-label sales",
      href: "#",
    },
  ] as {
    year: string;
    title: string;
    company: string;
    thumbnail: string;
    summary: string;
    result: string;
    href: string;
  }[],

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
    accent: "#1effb8", // green: wireframe cube, stars, braces, results
    // Soft grainy glow behind the hero. Kept faint so text stays readable.
    glowA: "#1effb8", 
    glowB: "#97d9ff", 
  },
};

export type Site = typeof site;
