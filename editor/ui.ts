// Small helpers shared by the editor's parts.
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (path: string) => (path.startsWith("/") ? base + path : path);
export const isVideo = (path: string) => /\.(mp4|webm)$/i.test(path);

type Props = Record<string, unknown>;
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...children: (Node | string)[]) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined) continue;
    if (k in node) (node as any)[k] = v;
    else if (v !== false) node.setAttribute(k, String(v));
  }
  node.append(...children);
  return node;
}

export function toast(message: string, bad = false) {
  document.querySelector(".ed-toast")?.remove();
  const node = el("div", { class: `ed-toast${bad ? " ed-bad" : ""}`, role: bad ? "alert" : "status" }, message);
  document.body.append(node);
  setTimeout(() => node.remove(), bad ? 9000 : 3000);
}

// Runs an action; anything that goes wrong is shown instead of lost.
export async function guard(action: () => unknown) {
  try {
    await action();
  } catch (e) {
    toast((e as Error).message, true);
  }
}

export function button(label: string, action: () => unknown, cls = "", title?: string) {
  const b = el("button", { type: "button", class: `ed-btn ${cls}`, title }, label);
  // Keep the text selection when a toolbar button is pressed.
  b.addEventListener("mousedown", (e) => e.preventDefault());
  b.addEventListener("click", () => guard(action));
  return b;
}

export async function api(method: "GET" | "POST", path: string, body?: unknown) {
  const raw = body instanceof Blob;
  const res = await fetch(`/__editor${path}`, {
    method,
    headers: { "x-editor": "1", ...(body !== undefined && { "content-type": raw ? "application/octet-stream" : "application/json" }) },
    body: raw ? body : body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => {
    throw new Error("Can't reach the editor. Is npm run dev still running?");
  });
  const data = await res.json().catch(() => ({ error: `The editor didn't answer (${res.status}).` }));
  if (!res.ok) throw Object.assign(new Error(data.error), { status: res.status });
  return data;
}

export async function upload(file: File, dir: string): Promise<string> {
  toast(`Adding ${file.name}…`);
  const { src } = await api("POST", `/upload?${new URLSearchParams({ dir, name: file.name })}`, file);
  // The dev server takes a moment to notice a new file; until then it's a 404.
  for (let i = 0; i < 20 && !(await fetch(url(src), { method: "HEAD" })).ok; i++) await new Promise((r) => setTimeout(r, 150));
  toast("Added.");
  return src;
}

export const MEDIA = "image/*,video/mp4,video/webm,.svg";
export function pickFile(): Promise<File | undefined> {
  return new Promise((done) => {
    const input = el("input", { type: "file", accept: MEDIA });
    input.addEventListener("change", () => done(input.files?.[0]));
    input.addEventListener("cancel", () => done(undefined));
    input.click();
  });
}

export function dialog(title: string, ...children: (Node | string)[]) {
  const node = el("dialog", { class: "ed-dialog", "aria-label": title }, el("h2", {}, title), ...children);
  node.addEventListener("close", () => node.remove());
  document.body.append(node);
  node.showModal();
  return node;
}

// A small form in a dialog. Resolves to the values, or null when cancelled.
type Field = { name: string; label: string; value?: string; long?: boolean; type?: string };
export function ask(title: string, fields: Field[], ok = "OK"): Promise<Record<string, string> | null> {
  return new Promise((done) => {
    const form = el("form", { method: "dialog" });
    for (const f of fields) {
      const input = f.long
        ? el("textarea", { name: f.name, value: f.value ?? "", rows: 8 })
        : el("input", { name: f.name, value: f.value ?? "", type: f.type ?? "text", autocomplete: "off" });
      form.append(el("label", {}, f.label, input));
    }
    let result: Record<string, string> | null = null;
    form.append(el("div", { class: "ed-row" },
      button("Cancel", () => box.close()),
      el("button", { type: "submit", class: "ed-btn ed-main" }, ok)));
    form.addEventListener("submit", () => {
      result = Object.fromEntries(new FormData(form)) as Record<string, string>;
    });
    const box = dialog(title, form);
    box.addEventListener("close", () => done(result));
  });
}
