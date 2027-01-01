// =============================================================
//  SITE CONFIG — edit this one file to change the whole website.
//  Text, links, projects, colors all live here.
//  After editing: save, commit, push. GitHub deploys it for you.
// =============================================================

import projects from "./projects.json" with { type: "json" };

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
    // The small line above the headline: greeting, prefix, then the role.
    greeting: "Hi, I’m Risyad,",
    rolePrefix: "a",
    // Click the role (or the object above it) to see the next one; left
    // alone, it moves on to the next one in this order (see autoShuffle).
    // shape: what the object turns into for that role. Ready: "cube",
    // "book", "cards", "joystick", "bulb", "browser". Any other name shows
    // the cube for now.
    roles: [
      { label: "Product Designer", shape: "cards" },
      { label: "Storyteller", shape: "book" },
      { label: "Product Builder", shape: "cube" },
      { label: "Visual Designer", shape: "browser" },
      { label: "Game-Maker", shape: "joystick" },
      { label: "Holistic Thinker", shape: "bulb" },
    ],
    // Seconds of no interaction before the hero shows a random other role
    // on its own. 0 turns it off. Always off for reduced motion.
    autoShuffle: 6,
    // The headline. Each item starts on a new line.
    intro: [
      "Shipping fintech and e-commerce products used by millions",
    ],
    // Logos under the intro, drifting slowly in a loop: white SVGs in /public/images/logos/, trimmed to
    // the artwork. height: px on computers (tablets and phones show them at 80%); wide
    // logos get less, compact ones more, so they all look the same size.
    // Leave items empty ([]) to hide the row.
    companies: {
      label: "Worked with",
      loop: 40, // seconds for one full round; higher is slower
      items: [
        { name: "Indodana", logo: "/images/logos/indodana.svg", height: 20 },
        { name: "Bukalapak", logo: "/images/logos/bukalapak.svg", height: 20 },
        { name: "IBM", logo: "/images/logos/ibm.svg", height: 22 },
        { name: "Cermati", logo: "/images/logos/cermati.svg", height: 20 },
        { name: "Dekoruma", logo: "/images/logos/dekoruma.svg", height: 20 },
        { name: "Kata.ai", logo: "/images/logos/kata.svg", height: 24 },
        { name: "Lumina", logo: "/images/logos/lumina.svg", height: 20 },
        { name: "Advotics", logo: "/images/logos/advotics.svg", height: 20 },
      ],
    },
    cta: { label: "Featured Projects", href: "#projects", scroll: 1.4 }, // scroll: seconds to glide there
    // Second button. Its link is about.resume below; while that is empty
    // the button shows only in npm run dev, never on the live site.
    resumeLabel: "View Resume",
    object: true, // the rotating wireframe object; false to hide
  },

  // ---- Projects slides -----------------------------------------
  // One full-screen slide per project. Each sticks while the next slides
  // over it; the one underneath blurs and fades to black.
  projectsStack: {
    blur: 10, // blur of a covered slide, px
  },

  // ---- Projects -----------------------------------------------
  projectsHeading: "Featured Projects", // giant title above the slides
  projectsDetails: "Details", // link text on each slide
  // The cards are in src/projects.json: edit them there, or in the browser
  // (npm run dev, then "Edit cards" on the home page). The fields:
  // Shown as full-screen slides, in this order: each one sticks and the next slides over it. Text top left, thumbnail on the right (at the bottom on phones).
  // thumbnail: an image or .mp4 in /public/images/, about 4:5 (around
  //   1200 x 1500 px), subject in the middle.
  //   Leave empty ("") to show a plain slide until you add one.
  // poster: for a video thumbnail, a still of its first frame (WebP),shown until the video plays. Optional.
  // summary: a line under the title. Leave empty ("") to hide it.
  // tags: outlined labels under the summary (["Fintech", "0 to 1"]). Optional.
  // href: where the slide links. A case study page is a Markdown file in
  //   src/case-studies/ (one per project), shown at /work/<file name>/.
  projects: projects as {
    year: string;
    title: string;
    company: string;
    thumbnail: string;
    poster?: string;
    summary: string;
    tags?: string[];
    href: string;
  }[],

  // ---- About --------------------------------------------------
  about: {
    heading: "About",
    // Each item is one paragraph.
    paragraphs: [
      "I design the moments where people make money decisions: picking a loan tenure, accepting a cash loan, managing their team’s insurance.",
      "Currently at Indodana, the #1 financial service and BNPL app in Indonesia. I work closely with PMs and engineers, and I judge my work by what it moves: revenue, conversion, adoption.",
    ],
    photo: "/images/me.webp", // leave empty ("") to hide
    resume: "https://drive.google.com/file/d/1px6fELjwddO7lP_SRYs6bQxFD_8qdBis/view?usp=sharing", // e.g. "/resume.pdf" — also the hero's "View Resume"; leave empty to hide both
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
    accent: "#1effb8", // green: wireframe cube, stars, braces
    // Soft grainy glow behind the hero. Kept faint so text stays readable.
    glowA: "#1effb8", 
    glowB: "#97d9ff", 
  },
};

export type Site = typeof site;

