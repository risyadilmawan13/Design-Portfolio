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
    // alone, it moves on to the next one in this order (see autoShuffle).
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

  // ---- Hero to Projects transition ----------------------------
  // Scrolling down past the hero, the hero fades while the object keeps
  // turning, its points pour down onto the outline of the first project
  // card, then the cards fade in. Scrolling back up, the points fly back
  // into the hero object. Times in seconds.
  projectsTransition: {
    enabled: true, // false: no particle flight, the cards are always shown
    trigger: 0.15, // starts once you scroll this share of the screen height
    fade: 0.45, // hero text and backdrop fade out; points start leaving part way in
    assemble: 1.3, // points pour onto the card outline
    reveal: 0.6, // cards fade in while the points fade out
    back: 1.1, // scrolling back up: points fly back into the hero object
    content: 0.9, // then the hero's text fades back in
  },

  // ---- Projects deck motion ------------------------------------
  // The cards follow the scroll: the front card lifts away while the next
  // one comes forward. Offsets in svh (a share of the screen height).
  projectsDeck: {
    step: 0.7, // scroll per card, in screen heights
    nextOffset: 17, // how far below the front card the next one waits (svh)
    nextScale: 0.94, // the next card's size
    pastOffset: -115, // where the front card lifts to (svh)
    dim: 0.65, // how dark the cards waiting behind are (0..1)
  },

  // ---- Projects -----------------------------------------------
  // Shown as a stacked deck of large landscape cards, one per screen, in
  // this order: scrolling lifts the front card away to show the next.
  // thumbnail: an image or .mp4 in /public/images/, landscape about 16:9
  //   (2400 x 1400 px), cropped to fill the card. Keep the top and bottom
  //   calm: the year, number and title sit on top of them.
  //   Leave empty ("") to show a plain card until you add one.
  // poster: for a video thumbnail, a still of its first frame (WebP),
  //   shown until the video plays. Optional.
  // summary + result: revealed under the title when someone hovers the
  //   card (always shown on phones). Leave either empty ("") to hide it.
  // href: where the card links (the case study page, once we build it).
  projects: [
    {
      year: "2024",
      title: "Convert Tenure",
      company: "Indodana",
      thumbnail: "/images/convert-tenure/hero.webp",
      summary: "Letting PayLater users stretch a bill into smaller installments.",
      result: "~IDR 145M added revenue · ~2% shift to longer tenures",
      href: "#",
    },
    {
      year: "2025",
      title: "Pricing & Urgency Experiment",
      company: "Indodana",
      thumbnail: "/images/proj-2/hero-loop.mp4",
      poster: "/images/proj-2/hero-loop-poster.webp",
      summary: "How far can e-commerce urgency tactics go in lending?",
      result: "~1% higher disbursement · ~IDR 4.0B more disbursed",
      href: "#",
    },
    {
      year: "2023",
      title: "Employee Benefit Portal",
      company: "Cermati",
      thumbnail: "/images/convert-tenure/indodana_tilt_loop.mp4",
      poster: "/images/convert-tenure/indodana_tilt_loop-poster.webp",
      summary: "Letting HR teams manage staff insurance themselves.",
      result: "35% of clients adopted it in 3 months",
      href: "#",
    },
    {
      year: "2020",
      title: "Product Card Revamp",
      company: "Dekoruma",
      thumbnail: "/images/convert-tenure/indodana_tilt_loop.mp4",
      poster: "/images/convert-tenure/indodana_tilt_loop-poster.webp",
      summary: "Bringing in-store merchandising online.",
      result: "5% lower bounce · 12% more private-label sales",
      href: "#",
    },
  ] as {
    year: string;
    title: string;
    company: string;
    thumbnail: string;
    poster?: string;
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
    background: "#0f0f0f", // page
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
