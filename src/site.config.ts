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
      "8+ years of shipping fintech and e-commerce products. Currently working for Indodana, #1 Financial service & BNPL app in Indonesia."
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

  // ---- Projects stack ------------------------------------------
  // Each project card pins at the same spot near the top while the next
  // one slides up over it: the incoming card starts tilted back and
  // flattens as it arrives; the card underneath shrinks and darkens.
  // Sizes in svh (a share of the screen height).
  projectsStack: {
    top: 15, // where the cards pin, from the top of the screen (svh)
    height: 70, // card height (svh)
    topPhone: 10, // the same two on screens under 900px wide
    heightPhone: 80,
    gap: 18, // scroll between one card pinning and the next (svh)
    tilt: 28, // how far an incoming card leans back (degrees)
    shrink: 0.92, // size of the card underneath once covered
    dim: 0.55, // how dark the card underneath gets (0..1)
  },

  // ---- Projects -----------------------------------------------
  // Shown as a stack of large landscape cards, in this order: each one pins near the top and the next slides up over it. Each card is split: the thumbnail on the left half (the top on phones), the text on a grey panel beside it.
  // thumbnail: an image or .mp4 in /public/images/, cropped to fill its
  //   half of the card: about 4:5 on computers, 4:5 on phones too, so
  //   keep the subject in the middle (around 1200 x 1500 px).
  //   Leave empty ("") to show a plain card until you add one.
  // poster: for a video thumbnail, a still of its first frame (WebP),shown until the video plays. Optional.
  // summary: a line under the title. Leave empty ("") to hide it.
  // result: the outcome in green under the summary; a list (["+18% conversion", "-5% bounce"]) is shown with dots between. Optional.
  // background: the text panel's colour (e.g. "#1f5f3a"). Optional: left out, it's matched to the thumbnail's edge so the two run together.
  // href: where the card links. A case study page is a Markdown file in
  //   src/case-studies/ (one per project), shown at /work/<file name>/.
  projects: [
    {
      year: "2024",
      title: "Convert Tenure",
      company: "Indodana",
      thumbnail: "/images/convert-tenure/hero.webp",
      summary: "Letting PayLater users stretch a bill into smaller installments.",
      result: ["[Result]", "[Result]"], // mock, as in the Figma wireframe: replace with real outcomes
      href: "#",
    },
    {
      year: "2026",
      title: "Gamifying Blibli Tiket PayLater Registration",
      company: "Indodana",
      thumbnail: "/images/btpl-gamification/hero-loop.mp4",
      poster: "/images/btpl-gamification/hero-loop-poster.webp",
      summary: "Increase registration rate through time-bound rewards.",
      result: ["+36% completed applications", "+29% submission rate"],
      href: "/work/btpl-gamification/",
    },
    {
      year: "2025",
      title: "Pricing & Urgency Experiment",
      company: "Indodana",
      thumbnail: "/images/pricing-urgency/hero-loop.mp4",
      poster: "/images/pricing-urgency/hero-loop-poster.webp",
      summary: "How far can e-commerce urgency tactics go in lending?",
      result: ["[Result]", "[Result]"], // mock, as in the Figma wireframe: replace with real outcomes
      href: "#",
    },
    {
      year: "2024",
      title: "B2B Employee Benefit (EB) Portal",
      company: "Cermati Protect",
      thumbnail: "/images/EB Portal/hero.webp",
      poster: "/images/EB Portal/hero.webp",
      summary: "Letting HR teams manage staff insurance themselves.",
      result: ["[Result]", "[Result]"], // mock, as in the Figma wireframe: replace with real outcomes
      href: "#",
    },
  ] as {
    year: string;
    title: string;
    company: string;
    thumbnail: string;
    poster?: string;
    background?: string;
    summary: string;
    result?: string | string[];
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

