// npm test: opening and saving must never change or lose content.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { parse, serialize } from "./markdown.mjs";

const dir = new URL("../src/case-studies/", import.meta.url);
const pages = readdirSync(dir).filter((f) => f.endsWith(".md"));
const body = (f) => readFileSync(new URL(f, dir), "utf8").replace(/^---\n[\s\S]*?\n---/, "");
// Drops every block's original text, so each one is written from scratch.
const forget = (page) => {
  const copy = structuredClone(page);
  copy.doc.content.forEach((n) => delete n.attrs.origin);
  return copy;
};
const strip = (page) => forget(page).doc;

for (const f of pages) {
  test(`${f}: open and save changes nothing`, () => {
    const { md, problems } = serialize(parse(body(f)));
    assert.equal(md, body(f));
    assert.deepEqual(problems, []);
  });
  test(`${f}: every block survives being rewritten`, () => {
    const { md, problems } = serialize(forget(parse(body(f))));
    assert.deepEqual(problems, []);
    assert.equal(serialize(parse(md)).md, md);
    assert.equal(strip(parse(md)).content.length, strip(parse(body(f))).content.length);
  });
}

test("editing one block leaves the others byte for byte", () => {
  const page = parse(body("btpl-gamification.md"));
  const i = page.doc.content.findIndex((n) => n.type === "heading");
  page.doc.content[i].content = [{ type: "text", text: "New heading" }];
  const lines = (md) => md.split("\n").filter(Boolean);
  const before = lines(body("btpl-gamification.md"));
  const after = lines(serialize(page).md);
  assert.equal(after.length, before.length);
  assert.deepEqual(after.filter((l, k) => l !== before[k]), ["## New heading"]);
});

test("empty attributes added by the editor don't count as an edit", () => {
  const page = parse(body("btpl-gamification.md"));
  const fill = (n) => {
    if (n.type !== "text") n.attrs = { align: null, origin: null, colspan: 1, rowspan: 1, colwidth: null, ...n.attrs };
    n.content?.forEach(fill);
  };
  fill(page.doc);
  assert.equal(serialize(page).md, body("btpl-gamification.md"));
});

const p = (...content) => ({ type: "paragraph", content });
const t = (text, ...marks) => ({ type: "text", text, ...(marks.length && { marks }) });
const bold = { type: "bold", attrs: { color: null } };
const cases = {
  "special characters": p(t("# 1. *not* _em_ [x](y) <b> a|b \\ `c` &amp; ~~no~~")),
  "looks like a list": p(t("- not a list")),
  "looks like a number": p(t("1. not a list")),
  "bold up against a letter": p(t("Done.", bold), t("then")),
  "bold with a space at its edge": p(t("Done ", bold), t("then")),
  "bold and italic overlapping": p(t("a", { type: "italic" }), t("b", { type: "italic" }, bold), t("c", bold)),
  "colour": p(t("22%", { type: "bold", attrs: { color: "#FF5A5F" } }), t(" rate")),
  "accent colour": p(t("22%", { type: "bold", attrs: { color: "var(--accent)" } }), t(" rate")),
  "tildes": p(t("~1% to ~2%, ~IDR 4.0B")),
  "one titled point": { type: "bulletList", content: [{ type: "listItem", content: [p(t("Lead.", bold), t(" text"))] }] },
  "one number card": { type: "tightList", attrs: { ordered: false, start: 1 }, content: [{ type: "tightItem", content: [t("35%", bold), t(" of")] }] },
  "pipe in a table": { type: "table", content: [
    { type: "tableRow", content: [{ type: "tableHeader", content: [p(t("a|b"))] }, { type: "tableHeader", content: [p()] }] },
    { type: "tableRow", content: [{ type: "tableCell", content: [p(t("1"))] }, { type: "tableCell", content: [p(t("x", bold))] }] },
  ] },
  "image path with a space": { type: "figure", attrs: { src: "/images/EB Portal/a.webp", alt: "A [b]" }, content: [t("Cap "), t("bold", bold)] },
};
Object.assign(cases, {
  "a space left after bold": p(t("Exploration 1", bold), t(" ")),
  "a web address": p(t("see https://example.com/a and me@example.com")),
  "an italic caption": { type: "figure", attrs: { src: "/a.webp", alt: "" }, content: [t("cap", { type: "italic" })] },
  "code with a backtick": p(t("a`b", { type: "code" })),
  "two paragraphs in a table cell": { type: "table", content: [
    { type: "tableRow", content: [{ type: "tableHeader", content: [p(t("a"))] }] },
    { type: "tableRow", content: [{ type: "tableCell", content: [p(t("x")), p(t("y"))] }] },
  ] },
});
for (const [name, n] of Object.entries(cases)) {
  test(`writes and reads back: ${name}`, () => {
    const { md, problems } = serialize({ lead: "", doc: { type: "doc", content: [p(t("before")), n, p(t("after"))] } });
    assert.deepEqual(problems, [], md);
    const back = parse(md).doc.content;
    assert.equal(back.length, 3, md);
    assert.equal(back[1].type, n.type, md);
  });
}

test("a list or line with nothing in it yet isn't saved", () => {
  const empty = [p({ type: "hardBreak" }), { type: "bulletList", content: [{ type: "listItem", content: [p()] }] }, { type: "tightList", attrs: { ordered: false, start: 1 }, content: [{ type: "tightItem" }] }];
  const { md, problems } = serialize({ lead: "", doc: { type: "doc", content: [p(t("before")), ...empty] } });
  assert.deepEqual([md, problems], ["before", []]);
});

test("a real difference is still reported", () => {
  const odd = { type: "tightList", attrs: { ordered: false, start: 1 }, content: [{ type: "tightItem", content: [t("- a")] }] };
  odd.content[0].content[0].marks = [{ type: "bold", attrs: { color: 'red"x' } }];
  assert.equal(serialize({ lead: "", doc: { type: "doc", content: [odd] } }).problems.length, 1);
});

test("what the editor can't show is kept as source", () => {
  const md = '<div style="--card: #1f5f3a">\n\n- **1** a\n\n</div>\n\n- a\n  - nested\n\n![a](b.png) and text\n';
  const page = parse(md);
  assert.deepEqual(page.doc.content.map((n) => n.type), ["raw", "tightList", "raw", "raw", "raw"]);
  assert.equal(serialize(page).md, md);
});
