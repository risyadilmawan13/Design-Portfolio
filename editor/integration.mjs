// The in-browser editor: npm run dev only. `astro build` skips all of this,
// so nothing here reaches the live site.
// Adds editor/client.ts to every page, and a small API that reads and writes
// src/case-studies/, src/projects.json and public/images/, and publishes them.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { access, mkdir, readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { dirname, extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";
import YAML from "yaml";

const CONTENT = ["src/case-studies", "src/projects.json", "public/images"]; // all that Publish ever commits
const MAX_UPLOAD = 95 * 1024 * 1024; // GitHub refuses files over 100 MB
const SHOWN = [".png", ".jpg", ".jpeg", ".webp", ".avif", ".svg", ".gif", ".mp4", ".webm"]; // what browsers can show
const FRONT = /^---\n([\s\S]*?)\n---[ \t]*(?=\n|$)/;

const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };
const hash = (s) => createHash("sha256").update(s).digest("hex");
const slugify = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const exists = (path) => access(path).then(() => true, () => false);
// Write next to the file, then swap: a crash can't leave half a page behind.
const replace = async (path, data) => {
  await writeFile(`${path}.tmp`, data);
  await rename(`${path}.tmp`, path);
};

export default function editor() {
  let root;
  const at = (...p) => join(root, ...p);
  const git = async (...args) => {
    // No password prompts: they would hang where nobody can see them.
    const run = promisify(execFile)("git", args, { cwd: root, maxBuffer: 1e8, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } });
    return (await run.catch((e) => fail(500, (e.stderr || e.message).trim()))).stdout;
  };

  const pagePath = (slug) => {
    if (!slug || slug !== slugify(slug)) fail(400, "Unknown page.");
    return at("src/case-studies", `${slug}.md`);
  };
  const readPage = async (slug) => {
    const source = await readFile(pagePath(slug), "utf8").catch(() => fail(404, "Page not found."));
    const front = source.match(FRONT) ?? fail(422, "This page has no --- header at the top.");
    return { source, front, hash: hash(source) };
  };
  const readProjects = async () => {
    const source = await readFile(at("src/projects.json"), "utf8");
    return { projects: JSON.parse(source), hash: hash(source) };
  };
  const saveProjects = (projects) => replace(at("src/projects.json"), JSON.stringify(projects, null, 2) + "\n");
  const sameAsOpened = (now, opened) => {
    if (now !== opened) fail(409, "This file changed outside the editor. Copy anything you need, then reload.");
  };

  // The link to a file in public/images/ with exactly these bytes, if there is
  // one: the picked path first, then the page's own folder, then the rest.
  const findSame = async (data, dir, name) => {
    const images = at("public/images");
    const rank = (path) => (path === join(images, dir, name) ? 0 : dirname(path) === join(images, dir) ? 1 : 2);
    const paths = (await readdir(images, { recursive: true }).catch(() => []))
      .filter((f) => SHOWN.includes(extname(f).toLowerCase()))
      .map((f) => join(images, f))
      .sort((a, b) => rank(a) - rank(b));
    for (const path of paths) {
      const info = await stat(path);
      if (info.isFile() && info.size === data.length && data.equals(await readFile(path))) {
        return "/images/" + relative(images, path).split(sep).join("/");
      }
    }
  };

  const changes = async () => {
    const list = async (...paths) =>
      (await git("status", "--porcelain", "-z", "--no-renames", "--untracked-files=all", "--", ...paths))
        .split("\0").filter(Boolean).map((l) => ({ state: l.slice(0, 2).trim(), path: l.slice(3) }));
    const files = await list(...CONTENT);
    const all = await list(".");
    const branch = (await git("rev-parse", "--abbrev-ref", "HEAD")).trim();
    const remote = `refs/remotes/origin/${branch}`;
    const known = (await git("for-each-ref", "--format=%(refname)", remote)).trim() === remote;
    const unpushed = known
      ? (await git("log", "--format=%h %s", `${remote}..HEAD`)).split("\n").filter(Boolean)
      : [];
    return {
      branch,
      files,
      others: all.filter((a) => !files.some((f) => f.path === a.path)).map((a) => a.path),
      unpushed,
      head: (await git("rev-parse", "HEAD")).trim(),
    };
  };

  const api = {
    "GET /page": async ({ query }) => {
      const { source, front, hash } = await readPage(query.get("slug"));
      return { meta: YAML.parse(front[1]), body: source.slice(front[0].length), hash };
    },
    // meta holds only the header fields that changed; the rest, comments
    // included, stays as it is in the file.
    "POST /page": async ({ json }) => {
      const { slug, hash: opened, meta = {}, body } = await json();
      if (typeof body !== "string") fail(400, "Nothing to save.");
      const page = await readPage(slug);
      sameAsOpened(page.hash, opened);
      let front = page.front[0];
      if (Object.keys(meta).length) {
        const doc = YAML.parseDocument(page.front[1]);
        for (const [key, value] of Object.entries(meta)) doc.set(key, doc.createNode(value));
        front = `---\n${doc.toString({ lineWidth: 0 }).trimEnd()}\n---`;
      }
      const next = front + body;
      await replace(pagePath(slug), next);
      return { hash: hash(next) };
    },
    "GET /projects": readProjects,
    "POST /projects": async ({ json }) => {
      const { projects, hash: opened } = await json();
      if (!Array.isArray(projects) || !projects.length) fail(400, "The home page needs at least one card.");
      if (projects.some((p) => !p.title?.trim() || !p.href?.trim())) fail(400, "Every card needs a title and a link.");
      sameAsOpened((await readProjects()).hash, opened);
      await saveProjects(projects);
      return {};
    },
    "POST /new": async ({ json }) => {
      const { title, company = "", year = "" } = await json();
      const slug = slugify(title ?? "");
      if (!slug) fail(400, "Give the case study a title.");
      const path = pagePath(slug);
      if (await exists(path)) fail(409, `There is already a page at /work/${slug}/.`);
      const front = YAML.stringify({
        kicker: `Case study · ${company || "Company"}`,
        title,
        dek: "One line on what this project is about.",
        date: year,
        facts: ["Role", "Team", "Timeline", "Platform"].map((label) => ({ label, value: "…" })),
      });
      await writeFile(path, `---\n${front}---\n\n*The problem*\n## What was wrong?\n\nStart writing here.\n`, { flag: "wx" });
      const { projects } = await readProjects();
      await saveProjects([...projects, { year, title, company, thumbnail: "", summary: "", href: `/work/${slug}/` }]);
      return { slug };
    },
    // A file that is already in public/images/ is used where it is, as it is.
    // New images are shrunk to at most 2080px wide and saved as WebP.
    "POST /upload": async ({ query, bytes }) => {
      const name = query.get("name") ?? "";
      const dir = slugify(query.get("dir") ?? "");
      if (!dir) fail(400, "Unknown folder.");
      const ext = extname(name).toLowerCase();
      let data = await bytes();
      const picked = await findSame(data, dir, name);
      if (picked) return { src: picked };
      let out = ext;
      if ([".png", ".jpg", ".jpeg", ".webp", ".avif", ".tif", ".tiff"].includes(ext)) {
        data = await sharp(data).rotate().resize({ width: 2080, withoutEnlargement: true }).webp({ quality: 84 }).toBuffer()
          .catch(() => fail(415, `${name} isn't an image this can read.`));
        out = ".webp";
        const converted = await findSame(data, dir, name); // the same original, added before
        if (converted) return { src: converted };
      } else if (![".svg", ".gif", ".mp4", ".webm"].includes(ext)) {
        fail(415, `Can't use ${ext || "this file"}. Use PNG, JPG, WebP, AVIF, SVG, GIF, MP4 or WebM.`);
      }
      const base = slugify(name.slice(0, name.length - ext.length)) || "image";
      await mkdir(at("public/images", dir), { recursive: true });
      // A different file with a taken name never overwrites: photo.webp, photo-2.webp, ...
      for (let i = 1; ; i++) {
        const file = `${base}${i > 1 ? `-${i}` : ""}${out}`;
        try {
          await writeFile(at("public/images", dir, file), data, { flag: "wx" });
          return { src: `/images/${dir}/${file}` };
        } catch (e) {
          if (e.code !== "EEXIST") throw e;
        }
      }
    },
    "GET /changes": changes,
    "POST /publish": async ({ json }) => {
      const { message, files, head } = await json();
      const now = await changes();
      // Publish exactly what the dialog listed, nothing that turned up since.
      const paths = now.files.map((f) => f.path);
      if (head !== now.head || paths.join("\n") !== (files ?? []).join("\n")) fail(409, "Something changed since this list was made. Open Publish again.");
      if (!paths.length && !now.unpushed.length) fail(400, "Nothing to publish.");
      if (now.branch !== "main") fail(409, `You're on the branch "${now.branch}". The live site updates from "main".`);
      if (paths.length) {
        const literal = paths.map((p) => `:(literal)${p}`);
        await git("add", "-A", "--", ...literal);
        await git("commit", "-m", message?.trim() || "Update content", "--only", "--", ...literal);
      }
      await git("push", "origin", "HEAD:main");
      return {};
    },
  };

  const handle = async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    const reply = (status, data) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(data));
    };
    try {
      // This can write files and push to GitHub, so only this computer may use
      // it (also with --host), and only from the site's own pages.
      const local = ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress);
      const host = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host ?? "");
      if (!local || !host || req.headers["x-editor"] !== "1") fail(403, "The editor only works on this computer, at localhost.");
      const route = api[`${req.method} ${url.pathname}`] ?? fail(404, "Unknown request.");
      const bytes = async () => {
        const chunks = [];
        let size = 0;
        for await (const c of req) {
          if ((size += c.length) > MAX_UPLOAD) fail(413, "That file is over 95 MB. GitHub won't take it.");
          chunks.push(c);
        }
        return Buffer.concat(chunks);
      };
      reply(200, await route({ query: url.searchParams, bytes, json: async () => JSON.parse(await bytes()) }));
    } catch (e) {
      reply(e.status ?? 500, { error: e.message });
    }
  };

  return {
    name: "editor",
    hooks: {
      "astro:config:setup": ({ command, config, injectScript }) => {
        if (command !== "dev") return;
        root = fileURLToPath(config.root);
        injectScript("page", 'import "/editor/client.ts";');
      },
      "astro:server:setup": ({ server }) => {
        // One at a time: two saves can't interleave.
        let queue = Promise.resolve();
        server.middlewares.use("/__editor", (req, res) => {
          queue = queue.then(() => handle(req, res));
        });
      },
    },
  };
}
