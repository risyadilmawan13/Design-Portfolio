// Markdown <-> editor document (ProseMirror JSON), for src/case-studies/*.md.
// Every top-level block keeps its original Markdown (attrs.origin). A block that
// wasn't edited is saved as those exact characters; only edited ones are
// written again. Anything the editor can't represent becomes a "raw" block,
// shown as its source, so opening and saving never loses content.
import { marked } from "marked";

const SKIP = "<!-- -->"; // inside a one-point list: keeps it from turning into a number card
const unsupported = (what) => { throw new Error(`unsupported: ${what}`); };

// ---- Markdown to document ------------------------------------------------
const MARKS = ["link", "italic", "bold", "strike", "code"];
const text = (value, marks) => {
  if (/&(#\d+|#x[\da-f]+|\w+);/i.test(value)) unsupported("entity");
  const node = { type: "text", text: value.replace(/\s*\n\s*/g, " ") };
  if (marks.length) node.marks = [...marks].sort((a, b) => MARKS.indexOf(a.type) - MARKS.indexOf(b.type));
  return node;
};

function inline(tokens = [], marks = []) {
  const out = [];
  const open = []; // <strong ...> tags still waiting for their </strong>
  for (const t of tokens) {
    const active = [...marks, ...open];
    const nested = (mark) => {
      if (active.some((m) => m.type === mark.type)) unsupported("nested mark");
      out.push(...inline(t.tokens, [...active, mark]));
    };
    if (t.type === "text" && t.tokens) out.push(...inline(t.tokens, active));
    else if (t.type === "text" || t.type === "escape") out.push(text(t.text, active));
    else if (t.type === "strong") nested({ type: "bold", attrs: { color: null } });
    else if (t.type === "em") nested({ type: "italic" });
    else if (t.type === "del") nested({ type: "strike" });
    else if (t.type === "codespan") out.push(text(t.text, [...active, { type: "code" }]));
    else if (t.type === "link" && !t.title) nested({ type: "link", attrs: { href: t.href } });
    else if (t.type === "br") out.push({ type: "hardBreak" });
    else if (t.type === "html" && /^<br\s*\/?>$/i.test(t.raw)) out.push({ type: "hardBreak" });
    else if (t.type === "html" && /^<\/strong>$/i.test(t.raw) && open.length) open.pop();
    else if (t.type === "html" && /^<strong( style="color: ?[^";]+;?")?>$/i.test(t.raw)) {
      if (active.some((m) => m.type === "bold")) unsupported("nested mark");
      open.push({ type: "bold", attrs: { color: t.raw.match(/color: ?([^";]+)/i)?.[1].trim() ?? null } });
    } else unsupported(t.type);
  }
  if (open.length) unsupported("unclosed <strong>");
  return joinText(out);
}
// Joins neighbours with the same marks, as the editor does.
function joinText(nodes) {
  const joined = [];
  for (const n of nodes) {
    if (!n.text && n.type === "text") continue;
    const last = joined.at(-1);
    if (last?.text && n.text && same(last.marks, n.marks)) last.text += n.text;
    else joined.push({ ...n });
  }
  return joined;
}
const same = (a, b) => JSON.stringify(a ?? []) === JSON.stringify(b ?? []);
const node = (type, content, attrs) => ({ type, ...(attrs && { attrs }), ...(content?.length && { content }) });

function block(t) {
  switch (t.type) {
    case "heading":
      return node("heading", inline(t.tokens), { level: t.depth });
    case "paragraph": {
      const [first, ...rest] = t.tokens;
      if (first?.type !== "image") return node("paragraph", inline(t.tokens));
      // ![alt](src), then an optional *caption* line
      if (first.title) unsupported("image title");
      const parts = rest.filter((r) => !(r.type === "text" && !r.text.trim()));
      if (parts.length > 1 || (parts.length && parts[0].type !== "em")) unsupported("image in text");
      return node("figure", inline(parts[0]?.tokens), { src: first.href, alt: first.text });
    }
    case "blockquote":
      return node("blockquote", blocks(t.tokens));
    case "hr":
      return node("horizontalRule");
    case "code":
      return node("codeBlock", t.text ? [{ type: "text", text: t.text }] : [], { language: t.lang || null });
    case "list": {
      if (t.items.some((i) => i.task)) unsupported("task list");
      const attrs = { ordered: t.ordered, start: t.ordered ? t.start || 1 : 1 };
      // Tight list = plain lines (number cards when they start in bold);
      // loose list = points with paragraphs. The page styles them differently.
      if (!t.loose) {
        return node("tightList", t.items.map((i) => {
          if (i.tokens.length > 1) unsupported("nested list");
          return node("tightItem", inline(i.tokens));
        }), attrs);
      }
      const items = t.items.map((i) =>
        node("listItem", blocks(i.tokens.map((x) => (x.type === "text" ? { ...x, type: "paragraph" } : x)))));
      return t.ordered ? node("orderedList", items, { start: attrs.start }) : node("bulletList", items);
    }
    case "table": {
      if (t.align.some(Boolean)) unsupported("aligned table");
      const row = (cells, type) =>
        node("tableRow", cells.map((c) => node(type, [node("paragraph", inline(c.tokens))])));
      return node("table", [row(t.header, "tableHeader"), ...t.rows.map((r) => row(r, "tableCell"))]);
    }
    default:
      return unsupported(t.type);
  }
}
const blocks = (tokens) =>
  tokens.filter((t) => t.type !== "space" && t.raw.trim() !== SKIP).map(block);

const lex = (md) => marked.lexer(md);

export function parse(md) {
  const content = [];
  let lead = "";
  for (const t of lex(md)) {
    // Blank lines belong to the block above, so they come back as they were.
    if (t.type === "space") {
      if (content.length) content.at(-1).attrs.origin += t.raw;
      else lead += t.raw;
      continue;
    }
    let n;
    try {
      n = block(t);
      if (print(write(n)) !== print(n)) unsupported("round trip");
    } catch {
      n = node("raw", null, { md: t.raw.trimEnd() });
    }
    n.attrs = { ...n.attrs, origin: t.raw };
    content.push(n);
  }
  return { lead, doc: { type: "doc", content }, order: content.map((n) => n.attrs.origin) };
}

// ---- Document to Markdown ------------------------------------------------
// Ways to write a block, tried in order until reading it back gives the same
// block: as is, with special characters escaped, with <strong> tags (** can't
// close right before a letter, e.g. **Done.**then), with both.
const STYLES = [{}, { escape: true }, { tags: true }, { escape: true, tags: true }];

function writeInline(nodes = [], style, inTable) {
  const run = (list, done) => {
    let out = "";
    for (let i = 0; i < list.length; ) {
      // The mark that covers the most text from here goes on the outside.
      const reach = (m) => {
        let j = i;
        while (j < list.length && list[j].marks?.some((x) => same(x, m))) j++;
        return j;
      };
      const mark = (list[i].marks ?? [])
        .filter((m) => m.type !== "code" && !done.some((d) => same(d, m)))
        .sort((a, b) => reach(b) - reach(a))[0];
      if (!mark) {
        out += leaf(list[i++]);
        continue;
      }
      const end = reach(mark);
      const inner = run(list.slice(i, end), [...done, mark]);
      out += wrap(mark, inner);
      i = end;
    }
    return out;
  };
  const wrap = (m, inner) => {
    if (m.type === "link") return `[${inner}](${m.attrs.href.replace(/ /g, "%20")})`;
    if (m.type === "bold" && m.attrs?.color) return `<strong style="color: ${m.attrs.color}">${inner}</strong>`;
    if (m.type === "bold" && style.tags) return `<strong>${inner}</strong>`;
    const s = { bold: "**", italic: "*", strike: "~~" }[m.type] ?? unsupported(m.type);
    const [, before, middle, after] = inner.match(/^(\s*)([\s\S]*?)(\s*)$/); // "** word **" isn't bold
    return middle ? before + s + middle + s + after : inner;
  };
  const leaf = (n) => {
    if (n.type === "hardBreak") return "<br>";
    if (n.type !== "text") unsupported(n.type);
    let s = n.text.replace(/\s*\n\s*/g, " ");
    if (n.marks?.some((m) => m.type === "code")) s = s.includes("`") ? "`` " + s + " ``" : "`" + s + "`";
    else if (style.escape) s = s.replace(/[\\`*_[\]<>~&#]/g, "\\$&").replace(/^(\d+)([.)])(?=\s|$)/, "$1\\$2").replace(/^([-+])(?=\s|$)/, "\\$1");
    return inTable ? s.replace(/\|/g, "\\|") : s;
  };
  return run(nodes, []);
}

const cleanAlt = (alt) => (alt || "").replace(/[[\]\n]/g, " ").trim();
const indent = (s, by) => s.replace(/\n(?!\n|$)/g, "\n" + " ".repeat(by));

function writeBlock(n, style) {
  const line = (x) => writeInline(visible(x), style).trim();
  const inner = (x) => (x.content ?? []).filter((c) => !isEmpty(c)).map((c) => writeBlock(c, style)).join("\n\n");
  switch (n.type) {
    case "raw":
      return n.attrs.md;
    case "paragraph":
      return line(n);
    case "heading":
      return "#".repeat(n.attrs.level) + " " + line(n);
    case "figure": {
      const image = `![${cleanAlt(n.attrs.alt)}](${n.attrs.src.replace(/ /g, "%20")})`;
      const caption = line(n);
      return caption ? `${image}\n*${caption}*` : image;
    }
    case "blockquote":
      return inner(n).split("\n").map((l) => (l ? "> " + l : ">")).join("\n");
    case "horizontalRule":
      return "---";
    case "codeBlock":
      return "```" + (n.attrs?.language || "") + "\n" + (n.content?.[0]?.text ?? "") + "\n```";
    case "tightList":
      return n.content.map((i, k) => (n.attrs.ordered ? `${n.attrs.start + k}. ` : "- ") + line(i)).join("\n");
    case "bulletList":
    case "orderedList": {
      const items = n.content.map((i, k) => {
        const bullet = n.type === "orderedList" ? `${(n.attrs?.start ?? 1) + k}. ` : "- ";
        return bullet + indent(inner(i), bullet.length);
      });
      if (items.length === 1 && n.content[0].content.length === 1) items[0] += `\n\n  ${SKIP}`;
      return items.join("\n\n");
    }
    case "table": {
      const rows = n.content.map((r) =>
        r.content.map((c) => (c.content ?? []).map((p) => writeInline(p.content, style, true).trim()).join("<br>")));
      const row = (cells) => `| ${cells.join(" | ")} |`;
      return [row(rows[0]), row(rows[0].map(() => "---")), ...rows.slice(1).map(row)].join("\n");
    }
    default:
      return unsupported(n.type);
  }
}

// What a block says, without where it came from: used to compare blocks.
function print(value) {
  const clean = (n) => {
    if (n.type === "raw") return ["raw", n.attrs.md.trim()];
    const { origin, colspan, rowspan, colwidth, ...attrs } = n.attrs ?? {};
    for (const key in attrs) if (attrs[key] == null) delete attrs[key]; // the editor fills in empty ones
    if (n.type === "figure") Object.assign(attrs, { src: attrs.src.replace(/ /g, "%20"), alt: cleanAlt(attrs.alt) });
    let kids = visible(n);
    if (kids.length > 1 && /^table(Cell|Header)$/.test(n.type)) {
      // A cell's paragraphs are saved as one, with line breaks.
      kids = [{ type: "paragraph", content: kids.flatMap((k, i) => [...(i ? [{ type: "hardBreak" }] : []), ...visible(k)]) }];
    }
    return [
      n.type === "tableHeader" ? "tableCell" : n.type, // the first row is always the header
      n.type === "text"
        ? n.text.replace(/\s+/g, " ") + JSON.stringify((n.marks ?? []).map((m) => [m.type, m.attrs?.href ?? m.attrs?.color ?? null]).sort())
        : n.type === "bulletList" || n.type === "paragraph" ? null : attrs,
      kids.map(clean),
    ];
  };
  return JSON.stringify(typeof value === "string" ? blocks(lex(value)).map(clean) : [clean(value)]);
}

// Nothing to save: an empty paragraph, or a list with only empty lines.
const isEmpty = (n) =>
  n.type === "paragraph" ? !n.content?.some((c) => c.text?.trim())
  : /^(bulletList|orderedList|tightList)$/.test(n.type) && n.content.every((i) => !i.content?.some((c) => (c.type === "text" ? c.text.trim() : !isEmpty(c))));

// A bare address in the text becomes a link on the page by itself.
const isAutolink = (n, m) => m.type === "link" && [n.text, `mailto:${n.text}`, `http://${n.text}`].includes(m.attrs.href);

// What's left of a block without what Markdown drops: empty blocks, spaces at
// either end, links that make themselves, and italics in a caption (it always is).
function visible(n) {
  let kids = (n.content ?? []).filter((c) => !isEmpty(c));
  kids = kids.map((k) => k.marks ? { ...k, marks: k.marks.filter((m) => !isAutolink(k, m) && !(n.type === "figure" && m.type === "italic")) } : k);
  while (kids[0]?.type === "text" && !kids[0].text.trim()) kids.shift();
  while (kids.at(-1)?.type === "text" && !kids.at(-1).text.trim()) kids.pop();
  if (kids[0]?.type === "text") kids[0] = { ...kids[0], text: kids[0].text.trimStart() };
  if (kids.at(-1)?.type === "text") kids.push({ ...kids.at(-1), text: kids.pop().text.trimEnd() });
  return joinText(kids);
}

const readsAs = (md, n) => {
  if (n.type === "raw") return true;
  try {
    return print(md) === print(n);
  } catch {
    return false; // it reads as something the editor can't show
  }
};

function write(n) {
  let md;
  for (const style of STYLES) {
    md = writeBlock(n, style);
    if (readsAs(md, n)) return md;
  }
  return md;
}

const unchanged = (n, origin) => {
  if (n.type === "raw") return n.attrs.md === origin.trimEnd();
  return print(n) === print(origin);
};

// Returns the Markdown, plus the text of any block that reads back different
// from what the editor shows (so the editor can say so instead of guessing).
export function serialize({ lead, doc, order = [] }) {
  let md = lead;
  let above; // the original text of the block just written, if it wasn't edited
  const problems = [];
  for (const n of doc.content ?? []) {
    if (isEmpty(n)) continue;
    let own = n.attrs?.origin;
    const kept = own && unchanged(n, own);
    if (!kept) {
      own = write(n);
      if (!readsAs(own, n)) problems.push(own.slice(0, 60));
    }
    // A blank line between blocks, except where two untouched neighbours had none.
    const neighbours = kept && above && order.some((o, i) => o === own && order[i - 1] === above);
    if (md.trim() && !neighbours && !/\n[ \t]*\n$/.test(md)) md = md.replace(/\n*$/, "\n\n");
    md += own;
    above = kept ? own : null;
  }
  return { md, problems };
}
