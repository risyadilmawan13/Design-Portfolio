// Uploads must reuse a file that is already in public/images/, not copy it.
import assert from "node:assert/strict";
import { mkdir, mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import editor from "./integration.mjs";

let root, server, handler;
const image = (background) => sharp({ create: { width: 20, height: 20, channels: 3, background } }).png().toBuffer();
const files = async (dir) => (await readdir(join(root, "public/images", dir))).sort();
const upload = async (dir, name, body) => {
  const res = await fetch(`http://localhost:${server.address().port}/upload?${new URLSearchParams({ dir, name })}`, {
    method: "POST", headers: { "x-editor": "1" }, body,
  });
  return (await res.json()).src;
};

before(async () => {
  root = await mkdtemp(join(tmpdir(), "editor-"));
  const { hooks } = editor();
  hooks["astro:config:setup"]({ command: "dev", config: { root: pathToFileURL(root + "/") }, injectScript() {} });
  hooks["astro:server:setup"]({ server: { middlewares: { use: (_, h) => (handler = h) } } });
  server = createServer((req, res) => handler(req, res));
  await new Promise((r) => server.listen(0, "localhost", r));
  for (const dir of ["page", "Other Page"]) await mkdir(join(root, "public/images", dir), { recursive: true });
});
after(async () => {
  server.close();
  await rm(root, { recursive: true });
});

test("a file already in the folder is used as it is", async () => {
  await writeFile(join(root, "public/images/page/finalMock.mp4"), "video");
  await writeFile(join(root, "public/images/page/Shot.png"), await image("red"));
  assert.equal(await upload("page", "finalMock.mp4", "video"), "/images/page/finalMock.mp4");
  assert.equal(await upload("page", "Shot.png", await image("red")), "/images/page/Shot.png");
  assert.deepEqual(await files("page"), ["Shot.png", "finalMock.mp4"]);
});

test("a file in another page's folder is used from there", async () => {
  await writeFile(join(root, "public/images/Other Page/loop.mp4"), "loop");
  assert.equal(await upload("page", "loop.mp4", "loop"), "/images/Other Page/loop.mp4");
});

test("adding the same original twice converts it once", async () => {
  assert.equal(await upload("fresh", "photo.png", await image("blue")), "/images/fresh/photo.webp");
  assert.equal(await upload("fresh", "photo.png", await image("blue")), "/images/fresh/photo.webp");
  assert.deepEqual(await files("fresh"), ["photo.webp"]);
});

test("a different file with the same name doesn't overwrite", async () => {
  assert.equal(await upload("fresh", "photo.png", await image("green")), "/images/fresh/photo-2.webp");
});
