// Editing a case study on the page itself: the body is a Tiptap editor inside
// the real article, so it looks exactly like the published page.
import { Editor, Extension, Mark, Node, mergeAttributes } from "@tiptap/core";
import { NodeSelection, Plugin, TextSelection } from "@tiptap/pm/state";
import StarterKit from "@tiptap/starter-kit";
import { Table, TableCell, TableHeader, TableRow } from "@tiptap/extension-table";
import { parse, serialize } from "./markdown.mjs";
import { openPublish } from "./publish";
import { api, ask, button, el, guard, isVideo, pickFile, toast, upload, url } from "./ui";

// ---- The blocks ------------------------------------------------------------
// Where each block came from (see markdown.mjs).
const Origin = Extension.create({
  name: "origin",
  addGlobalAttributes: () => [{
    types: ["paragraph", "heading", "blockquote", "bulletList", "orderedList", "tightList", "horizontalRule", "codeBlock", "table", "figure", "raw"],
    attributes: { origin: { default: null, rendered: false } },
  }],
});

// Bold, with an optional colour: <strong style="color: #ff5a5f">.
const Bold = Mark.create({
  name: "bold",
  addAttributes: () => ({
    color: {
      default: null,
      parseHTML: (e) => e.getAttribute("style")?.match(/(?:^|;)\s*color:\s*([^;]+)/)?.[1].trim() ?? null,
      renderHTML: ({ color }) => (color ? { style: `color: ${color}` } : {}),
    },
  }),
  parseHTML: () => [{ tag: "strong" }, { tag: "b" }],
  renderHTML: ({ HTMLAttributes }) => ["strong", HTMLAttributes, 0],
  addKeyboardShortcuts() {
    return { "Mod-b": () => this.editor.commands.toggleMark("bold") };
  },
});

// A list of plain lines. Starting in bold makes it a row of number cards.
const TightList = Node.create({
  name: "tightList",
  group: "block",
  content: "tightItem+",
  addAttributes: () => ({ ordered: { default: false, rendered: false }, start: { default: 1, rendered: false } }),
  renderHTML: ({ node }) => (node.attrs.ordered ? ["ol", { start: node.attrs.start }, 0] : ["ul", 0]),
});
const TightItem = Node.create({
  name: "tightItem",
  content: "inline*",
  defining: true,
  renderHTML: () => ["li", 0],
  addKeyboardShortcuts() {
    // On an empty line, Enter and Backspace leave the list.
    const leave = () => this.editor.commands.command(({ state, tr, dispatch }) => {
      const { $from, empty } = state.selection;
      if (!empty || $from.parent.type.name !== "tightItem" || $from.parent.content.size) return false;
      if (!dispatch) return true;
      const list = $from.node(-1);
      const p = state.schema.nodes.paragraph.create();
      if (list.childCount === 1) {
        tr.replaceWith($from.before(-1), $from.after(-1), p);
        tr.setSelection(TextSelection.create(tr.doc, $from.before(-1) + 1));
      } else {
        // Out of the middle of a list: the lines below stay a list of their own.
        const at = $from.index(-1);
        const kids = Array.from({ length: list.childCount }, (_, i) => list.child(i));
        const part = (items: typeof kids) => (items.length ? [list.type.create({ ...list.attrs, origin: null }, items)] : []);
        const above = part(kids.slice(0, at));
        tr.replaceWith($from.before(-1), $from.after(-1), [...above, p, ...part(kids.slice(at + 1))]);
        tr.setSelection(TextSelection.create(tr.doc, $from.before(-1) + above.reduce((n, x) => n + x.nodeSize, 0) + 1));
      }
      return true;
    });
    return { Enter: leave, Backspace: leave };
  },
});

// Image or video with a caption. Same HTML as the page: <p><img><em>caption</em></p>.
const Figure = Node.create({
  name: "figure",
  group: "block",
  content: "inline*",
  isolating: true,
  draggable: true,
  addAttributes: () => ({ src: { default: "", rendered: false }, alt: { default: "", rendered: false } }),
  renderHTML: ({ node }) => ["p", ["img", { src: node.attrs.src, alt: node.attrs.alt }], ["em", 0]],
  addNodeView() {
    return ({ node, getPos, editor }) => {
      const media = isVideo(node.attrs.src)
        ? el("video", { src: url(node.attrs.src), muted: true, loop: true, autoplay: true, playsInline: true })
        : el("img", { src: url(node.attrs.src), alt: node.attrs.alt });
      media.contentEditable = "false";
      media.title = "Double-click to change the image or its description";
      const caption = el("em");
      media.addEventListener("click", () => editor.commands.setNodeSelection(getPos()!));
      media.addEventListener("dblclick", () => guard(() => editFigure(editor, getPos()!)));
      return {
        dom: el("p", { class: "ed-figure" }, media, caption),
        contentDOM: caption,
        update: (next) => next.type === node.type && next.attrs.src === node.attrs.src && next.attrs.alt === node.attrs.alt,
      };
    };
  },
  addKeyboardShortcuts() {
    // Enter in a caption goes on to a new paragraph below.
    return {
      Enter: () => {
        const { $from } = this.editor.state.selection;
        if ($from.parent.type.name !== "figure") return false;
        return this.editor.chain().insertContentAt($from.after(), { type: "paragraph" }).setTextSelection($from.after() + 1).run();
      },
    };
  },
});

// Anything the editor can't show (HTML, hidden notes): kept as Markdown.
const Raw = Node.create({
  name: "raw",
  group: "block",
  atom: true,
  draggable: true,
  addAttributes: () => ({ md: { default: "", rendered: false } }),
  renderHTML: () => ["div", { class: "ed-raw" }],
  addNodeView() {
    return ({ node, getPos, editor }) => {
      const md: string = node.attrs.md;
      const hidden = md.startsWith("<!--");
      const dom = el("div", { class: "ed-raw", title: "Double-click to edit" },
        el("strong", {}, hidden ? "Hidden note" : "Markdown"), ` ${md.replace(/^<!--\s*/, "").slice(0, 90)}`);
      dom.addEventListener("dblclick", () => guard(async () => {
        const values = await ask(hidden ? "Hidden note" : "Markdown", [{ name: "md", label: "Source", value: md, long: true }], "Update");
        if (values) editor.commands.command(({ tr }) => !!tr.setNodeAttribute(getPos()!, "md", values.md.replace(/\r\n/g, "\n").trim()));
      }));
      return { dom };
    };
  },
});

async function editFigure(editor: Editor, pos: number) {
  const { src, alt } = editor.state.doc.nodeAt(pos)!.attrs;
  const values = await ask("Image", [
    { name: "alt", label: "Description, for screen readers and search", value: alt },
    { name: "src", label: "File", value: src },
  ], "Update");
  if (values?.src.trim()) {
    editor.commands.command(({ tr }) => !!tr.setNodeMarkup(pos, null, { ...tr.doc.nodeAt(pos)!.attrs, alt: values.alt, src: values.src.trim() }));
  }
}

// ---- What the "/" menu offers -----------------------------------------------
const t = (text: string, ...marks: string[]) => ({ type: "text", text, ...(marks.length && { marks: marks.map((type) => ({ type })) }) });
const p = (...content: object[]) => ({ type: "paragraph", content });
const cell = (type: string, text = "") => ({ type, content: [text ? p(t(text)) : { type: "paragraph" }] });
const row = (type: string, ...texts: string[]) => ({ type: "tableRow", content: texts.map((x) => cell(type, x)) });

const INSERTS: [name: string, hint: string, content: object | object[] | null][] = [
  ["Section", "Small label and heading", [p(t("Label", "italic")), { type: "heading", attrs: { level: 2 }, content: [t("Heading")] }]],
  ["Heading", "", { type: "heading", attrs: { level: 2 } }],
  ["Small heading", "", { type: "heading", attrs: { level: 3 } }],
  ["Image or video", "Or drop one on the page", null],
  ["Number cards", "Big results in a row", { type: "tightList", content: ["+00%", "+00%"].map((n) => ({ type: "tightItem", content: [t(n, "bold"), t(" what it measures")] })) }],
  ["Titled points", "Bold lead, then text", { type: "bulletList", content: [{ type: "listItem", content: [p(t("Lead.", "bold"), t(" Text"))] }, { type: "listItem", content: [p(t("Lead.", "bold"), t(" Text"))] }] }],
  ["Bulleted list", "", { type: "tightList", content: [{ type: "tightItem" }] }],
  ["Numbered list", "", { type: "tightList", attrs: { ordered: true }, content: [{ type: "tightItem" }] }],
  ["Quote", "", { type: "blockquote", content: [{ type: "paragraph" }] }],
  ["Table", "", { type: "table", content: [row("tableHeader", "Option", "Verdict"), row("tableCell", "", ""), row("tableCell", "", "")] }],
  ["Chapter break", "Three green stars", { type: "horizontalRule" }],
  ["Thin line", "", { type: "raw", attrs: { md: '<hr class="line">' } }],
];

// ---- The page ----------------------------------------------------------------
export async function editPage(slug: string, bar: HTMLElement) {
  const opened = await api("GET", `/page?${new URLSearchParams({ slug })}`);
  const { lead, doc, order } = parse(opened.body);
  const mount = document.querySelector<HTMLElement>(".body")!;
  document.documentElement.classList.add("ed-on");

  // ---- Saving: a second after you stop typing ----
  const status = el("span", { class: "ed-status", role: "status" }, "Saved");
  let hash: string = opened.hash;
  let savedBody: string = opened.body;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let dirty = false;
  let blocked = false; // the file changed elsewhere: saving would overwrite it
  let saving: Promise<void> = Promise.resolve();
  const touch = () => {
    dirty = true;
    status.textContent = blocked ? "Not saved" : "Editing…";
    clearTimeout(timer);
    if (!blocked) timer = setTimeout(() => guard(save), 1000);
  };
  const save = () => {
    clearTimeout(timer);
    return (saving = saving.catch(() => {}).then(async () => {
      if (!dirty) return;
      if (blocked) throw new Error("This file changed outside the editor. Copy anything you need, then reload.");
      dirty = false;
      status.textContent = "Saving…";
      const meta = changedMeta();
      const { md, problems } = serialize({ lead, doc: editor.getJSON(), order });
      if (md === savedBody && !Object.keys(meta).length) {
        status.textContent = "Saved";
        return;
      }
      try {
        ({ hash } = await api("POST", "/page", { slug, hash, meta, body: md }));
      } catch (e) {
        dirty = true;
        blocked = (e as { status?: number }).status === 409;
        status.textContent = "Not saved";
        throw e;
      }
      savedBody = md;
      Object.assign(opened.meta, meta);
      if (!dirty) status.textContent = "Saved";
      if (problems.length) toast(`Saved, but this part may look different on the page: “${problems[0]}…”`, true);
    }));
  };
  addEventListener("beforeunload", (e) => {
    if (dirty) e.preventDefault();
  });
  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "s") {
      e.preventDefault();
      guard(save);
    }
  });

  // Saving makes the dev server reload the page, which would lose the cursor:
  // a promise that never settles holds the reload back while editing.
  import.meta.hot?.on("vite:beforeFullReload", () => new Promise<void>(() => {}));

  // ---- Header: title, intro, facts ----
  const plain = (node: HTMLElement, name: string) => {
    node.contentEditable = "plaintext-only";
    node.setAttribute("aria-label", name);
    node.addEventListener("input", touch);
    node.addEventListener("keydown", (e) => e.key === "Enter" && e.preventDefault());
    // Without the word joiners the page adds after hyphens.
    return () => node.textContent!.replace(/\u2060/g, "").replace(/\s+/g, " ").trim();
  };
  const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
  const kicker = find(".kicker");
  const kickerText = el("span", {}, kicker.textContent!.trim());
  kicker.replaceChildren(kicker.querySelector(".badge")!, kickerText);
  const read = { kicker: plain(kickerText, "Label"), title: plain(find("h1"), "Title"), dek: plain(find(".dek"), "Intro") };

  const facts = document.querySelector<HTMLElement>(".facts");
  const factRow = (row: Element) => {
    plain(row.querySelector("dt")!, "Fact name");
    plain(row.querySelector("dd")!, "Fact");
  };
  if (facts) {
    [...facts.children].forEach(factRow);
    facts.after(el("div", { class: "ed-addfact" }, button("+ Add fact", () => {
      const row = facts.lastElementChild!.cloneNode(true) as HTMLElement;
      row.querySelector("dt")!.textContent = "Label";
      row.querySelector("dd")!.textContent = "Text";
      facts.append(row);
      factRow(row);
      touch();
    }), " Clear both lines of a fact to remove it."));
  }
  const readFacts = () => [...(facts?.children ?? [])]
    .map((row) => ({ label: row.querySelector("dt")!.textContent!.trim(), value: row.querySelector("dd")!.textContent!.trim() }))
    .filter((f) => f.label || f.value);
  const changedMeta = () => {
    const now: Record<string, unknown> = { kicker: read.kicker(), title: read.title(), dek: read.dek() };
    // The title can't be empty: keep the last one until there's a new one.
    if (!now.title) delete now.title;
    if (facts && readFacts().length) now.facts = readFacts();
    return Object.fromEntries(Object.entries(now).filter(([k, v]) => {
      const was = k === "facts" ? opened.meta.facts.map((f: any) => ({ label: String(f.label), value: String(f.value) })) : String(opened.meta[k] ?? "").replace(/\s+/g, " ").trim();
      return JSON.stringify(v) !== JSON.stringify(was);
    }));
  };

  // ---- Body ----
  const addFiles = async (files: File[], at: number) => {
    for (const file of files) {
      const src = await upload(file, slug);
      at = Math.min(at, editor.state.doc.content.size);
      editor.chain().insertContentAt(at, { type: "figure", attrs: { src, alt: "" } }).run();
      at += 2;
    }
    toast("Added. Double-click the image to describe it.");
  };
  // The gap between blocks nearest to a position, so a picture never splits a paragraph.
  const gap = (pos: number, after = true) => {
    const $pos = editor.state.doc.resolve(pos);
    return $pos.depth ? (after ? $pos.after(1) : $pos.before(1)) : pos;
  };
  const Files = Extension.create({
    name: "files",
    addProseMirrorPlugins: () => [new Plugin({
      props: {
        handleDrop: (view, e) => {
          const files = [...(e.dataTransfer?.files ?? [])];
          if (!files.length) return false;
          e.preventDefault();
          const pos = view.posAtCoords({ left: e.clientX, top: e.clientY })?.pos ?? view.state.doc.content.size;
          guard(() => addFiles(files, gap(pos)));
          return true;
        },
        handlePaste: (view, e) => {
          const files = [...(e.clipboardData?.files ?? [])];
          // Word and Sheets add a picture of the text: prefer the text.
          if (!files.length || e.clipboardData?.getData("text/plain")) return false;
          guard(() => addFiles(files, gap(view.state.selection.to)));
          return true;
        },
      },
    })],
  });

  mount.replaceChildren();
  const editor: Editor = new Editor({
    element: { mount },
    extensions: [
      StarterKit.configure({ bold: false, underline: false, heading: { levels: [1, 2, 3, 4, 5, 6] }, link: { openOnClick: false, autolink: false } }),
      Bold, Origin, TightList, TightItem, Figure, Raw, Files,
      Table.configure({ resizable: false }), TableRow,
      TableHeader.extend({ content: "paragraph+" }), TableCell.extend({ content: "paragraph+" }),
    ],
    content: doc,
    // Keep the line being typed clear of the header and the button bar.
    editorProps: { scrollThreshold: 90, scrollMargin: 120, attributes: { "aria-label": "Case study text", spellcheck: "true" } },
    onUpdate: touch,
    onTransaction: () => drawTools(),
    onBlur: () => setTimeout(() => drawTools()),
    onFocus: () => drawTools(),
  });

  // ---- Toolbar over the selection, and table tools ----
  const tools = el("div", { class: "ed-tools", role: "toolbar", "aria-label": "Formatting" });
  const colour = el("input", { type: "color", title: "Pick a colour", "aria-label": "Pick a colour", value: "#ff5a5f" });
  const paint = (color: string) => editor.chain().focus().setMark("bold", { color }).run();
  // Without focus(), so the picker stays open while you try colours.
  colour.addEventListener("input", () => editor.commands.setMark("bold", { color: colour.value }));
  const hex = el("input", { type: "text", class: "ed-hex", placeholder: "#hex", title: "Type a hex colour, then Enter", "aria-label": "Hex colour", spellcheck: false });
  hex.addEventListener("click", () => hex.select());
  hex.addEventListener("input", () => hex.removeAttribute("aria-invalid"));
  hex.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const digits = hex.value.trim().match(/^#?([\da-f]{3}|[\da-f]{6})$/i)?.[1];
    if (digits) paint(`#${digits.toLowerCase()}`);
    else hex.setAttribute("aria-invalid", "true");
  });
  // Safari doesn't focus a colour input when it's clicked: go by the last press instead.
  let inTools = false;
  addEventListener("pointerdown", (e) => {
    inTools = tools.contains(e.target as HTMLElement);
    setTimeout(() => drawTools());
  }, true);
  const link = async () => {
    const values = await ask("Link", [{ name: "href", label: "Address. Leave empty to remove the link.", value: editor.getAttributes("link").href ?? "" }]);
    if (!values) return;
    const href = values.href.trim();
    const chain = editor.chain().focus().extendMarkRange("link");
    if (href) chain.setLink({ href }).run();
    else chain.unsetLink().run();
  };
  // The site's accent, saved by name so it follows the theme in site.config.ts.
  const ACCENT = "var(--accent)";
  const swatch = (color: string, name: string) => {
    const b = button("", () => paint(color), "ed-swatch", name);
    b.setAttribute("aria-label", name);
    b.style.background = color;
    return b;
  };
  const TEXT = [
    button("B", () => editor.chain().focus().toggleMark("bold").run(), "ed-b", "Bold"),
    button("i", () => editor.chain().focus().toggleItalic().run(), "ed-i", "Italic"),
    button("Link", link),
    button("Text", () => editor.chain().focus().setParagraph().run(), "", "Normal text"),
    button("H2", () => editor.chain().focus().toggleHeading({ level: 2 }).run(), "", "Heading"),
    button("H3", () => editor.chain().focus().toggleHeading({ level: 3 }).run(), "", "Small heading"),
    button("❝", () => editor.chain().focus().toggleBlockquote().run(), "", "Quote"),
    swatch(ACCENT, "Green"), swatch("#ffffff", "White"), swatch("#ff5a5f", "Red"), colour, hex,
  ];
  const TABLE = [
    button("+ Row", () => editor.chain().focus().addRowAfter().run()),
    button("+ Column", () => editor.chain().focus().addColumnAfter().run()),
    button("− Row", () => editor.chain().focus().deleteRow().run()),
    button("− Column", () => editor.chain().focus().deleteColumn().run()),
    button("Delete table", () => editor.chain().focus().deleteTable().run()),
  ];
  const BLOCK = [
    button("↑", () => moveBlock(-1), "", "Move up"),
    button("↓", () => moveBlock(1), "", "Move down"),
    button("Delete", () => editor.chain().focus().deleteSelection().run()),
  ];
  const DESCRIBE = button("Describe", () => editFigure(editor, editor.state.selection.from), "", "Image description and file");
  const moveBlock = (by: 1 | -1) => editor.commands.command(({ tr, state }) => {
    const { from, node } = state.selection as NodeSelection;
    const index = state.doc.resolve(from).index(0);
    if (!node || index + by < 0 || index + by >= state.doc.childCount) return false;
    const to = by < 0 ? from - state.doc.child(index - 1).nodeSize : from + state.doc.child(index + 1).nodeSize;
    tr.delete(from, from + node.nodeSize).insert(to, node).setSelection(NodeSelection.create(tr.doc, to)).scrollIntoView();
    return true;
  });

  const drawTools = () => {
    drawMenu();
    const { selection } = editor.state;
    const block = selection instanceof NodeSelection;
    const inTable = editor.isActive("table");
    const show = editor.isFocused || inTools || tools.contains(document.activeElement);
    const parts = !show ? [] : block
      ? [...(selection.node.type.name === "figure" ? [DESCRIBE] : []), ...(selection.$from.depth === 0 ? BLOCK : [BLOCK[2]])]
      : [...(selection.empty ? [] : TEXT), ...(inTable ? TABLE : [])];
    tools.hidden = !parts.length;
    if (!parts.length) return;
    if (tools.children.length !== parts.length || parts.some((x, i) => tools.children[i] !== x)) tools.replaceChildren(...parts);
    TEXT[0].classList.toggle("ed-active", editor.isActive("bold"));
    TEXT[1].classList.toggle("ed-active", editor.isActive("italic"));
    TEXT[3].classList.toggle("ed-active", editor.isActive("paragraph"));
    TEXT[4].classList.toggle("ed-active", editor.isActive("heading", { level: 2 }));
    TEXT[5].classList.toggle("ed-active", editor.isActive("heading", { level: 3 }));
    if (document.activeElement !== hex) {
      const color = editor.getAttributes("bold").color;
      hex.value = !color || color === ACCENT ? "" : color;
      hex.removeAttribute("aria-invalid");
    }
    const top = editor.view.coordsAtPos(selection.from);
    const x = Math.min(Math.max(8, top.left - 40), innerWidth - tools.offsetWidth - 8);
    const y = Math.max(8, top.top - tools.offsetHeight - 10);
    tools.style.transform = `translate(${x}px, ${y}px)`;
  };

  // ---- "/" menu ----
  const menu = el("div", { class: "ed-menu", role: "listbox", "aria-label": "Add a block", hidden: true });
  let picked = 0;
  let closedFor = ""; // Esc closes the menu for this text
  const query = () => {
    const { $from, empty } = editor.state.selection;
    if (!empty || $from.parent.type.name !== "paragraph" || $from.depth !== 1) return null;
    const text = $from.parent.textContent;
    return editor.isFocused && /^\/[\w ]{0,20}$/.test(text) && text !== closedFor ? text.slice(1).toLowerCase() : null;
  };
  const matches = () => {
    const q = query();
    return q === null ? [] : INSERTS.filter(([name]) => name.toLowerCase().includes(q.trim()));
  };
  const insert = async ([name, , content]: (typeof INSERTS)[number]) => {
    const { $from } = editor.state.selection;
    const from = $from.before(1);
    const range = { from, to: $from.after(1) };
    if (name === "Image or video") {
      editor.chain().focus().deleteRange({ from: $from.start(), to: $from.end() }).run();
      const file = await pickFile();
      if (file) await addFiles([file], gap(editor.state.selection.from));
      return;
    }
    const last = $from.index(0) === editor.state.doc.childCount - 1;
    const blocks = [content!, ...(last ? [{ type: "paragraph" }] : [])].flat();
    editor.chain().focus().insertContentAt(range, blocks).run();
    // Select the first bit of placeholder text, ready to type over.
    editor.commands.command(({ tr }) => {
      const first = tr.doc.nodeAt(from);
      if (!first) return false;
      let start = -1;
      let end = -1;
      tr.doc.nodesBetween(from, from + first.nodeSize, (n, pos) => {
        if (start < 0 && n.isTextblock) [start, end] = [pos + 1, pos + 1 + (n.firstChild?.nodeSize ?? 0)];
      });
      if (start < 0) [start, end] = [from + first.nodeSize + 1, from + first.nodeSize + 1];
      tr.setSelection(TextSelection.between(tr.doc.resolve(Math.min(start, tr.doc.content.size)), tr.doc.resolve(Math.min(end, tr.doc.content.size))));
      return true;
    });
  };
  const drawMenu = () => {
    const found = matches();
    menu.hidden = !found.length;
    if (!found.length) {
      picked = 0;
      return;
    }
    picked = Math.min(picked, found.length - 1);
    menu.replaceChildren(...found.map((item, i) => {
      const b = button(item[0], () => insert(item), i === picked ? "ed-active" : "");
      b.setAttribute("role", "option");
      b.setAttribute("aria-selected", String(i === picked));
      if (item[1]) b.append(el("small", {}, item[1]));
      return b;
    }));
    const at = editor.view.coordsAtPos(editor.state.selection.from);
    const below = at.bottom + 8 + menu.offsetHeight < innerHeight;
    menu.style.transform = `translate(${Math.min(at.left, innerWidth - menu.offsetWidth - 8)}px, ${Math.max(8, below ? at.bottom + 8 : at.top - 8 - menu.offsetHeight)}px)`;
    menu.children[picked].scrollIntoView({ block: "nearest" });
  };
  mount.addEventListener("keydown", (e) => {
    const found = matches();
    if (!found.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      picked = (picked + (e.key === "ArrowDown" ? 1 : found.length - 1)) % found.length;
      drawMenu();
    } else if (e.key === "Enter") guard(() => insert(found[picked]));
    else if (e.key === "Escape") {
      closedFor = editor.state.selection.$from.parent.textContent;
      drawMenu();
    } else return;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  document.body.append(tools, menu);
  addEventListener("scroll", () => drawTools(), { passive: true });
  addEventListener("resize", () => drawTools());

  bar.append(
    button("Done", async () => {
      await save();
      location.assign(location.pathname);
    }, "ed-main"),
    button("Publish", async () => {
      await save();
      await openPublish();
    }),
    status,
    el("span", { class: "ed-hint" }, "Type / on an empty line to add a block"),
  );
  drawTools();
}
