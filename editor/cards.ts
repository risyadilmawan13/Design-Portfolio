// The home page's project cards (src/projects.json), and new case studies.
import { api, ask, base, button, dialog, el, guard, isVideo, pickFile, toast, upload, url } from "./ui";

type Card = Record<string, any>;

export async function openCards() {
  const { projects, hash }: { projects: Card[]; hash: string } = await api("GET", "/projects");
  const before = JSON.stringify(projects);
  const changed = () => JSON.stringify(projects) !== before;
  const rows = el("div", { class: "ed-cards" });

  const field = (card: Card, key: string, label: string, long = false) => {
    const isList = key === "result";
    const value = isList ? [card.result ?? []].flat().join("\n") : card[key] ?? "";
    const input = long ? el("textarea", { value, rows: 2 }) : el("input", { value });
    input.addEventListener("input", () => {
      const next = isList ? input.value.split("\n").map((s) => s.trim()).filter(Boolean) : input.value;
      if (next.length || ["year", "title", "company", "summary", "href", "thumbnail"].includes(key)) card[key] = next;
      else delete card[key]; // optional fields: gone when empty
    });
    return el("label", {}, label, input);
  };

  const media = (card: Card, key: "thumbnail" | "poster") => {
    const src = card[key] as string | undefined;
    const label = key === "thumbnail" ? "thumbnail" : "still";
    const preview = !src ? el("div", { class: "ed-thumb" }, `No ${label}`)
      : isVideo(src) ? el("video", { class: "ed-thumb", src: url(src), muted: true })
      : el("img", { class: "ed-thumb", src: url(src), alt: "" });
    return el("div", {}, preview, button(src ? `Change ${label}` : `Add ${label}`, async () => {
      const file = await pickFile();
      if (!file) return;
      if (key === "poster" && !file.type.startsWith("image/")) throw new Error("The still has to be an image.");
      const dir = card.href.match(/\/work\/([^/]+)/)?.[1] ?? card.title;
      card[key] = await upload(file, dir);
      if (key === "thumbnail") delete card.poster; // it belonged to the old video
      draw();
    }));
  };

  const draw = () => {
    rows.replaceChildren(...projects.map((card, i) => {
      const move = (by: number) => {
        projects.splice(i + by, 0, ...projects.splice(i, 1));
        draw();
      };
      const up = button("↑", () => move(-1), "", "Move up");
      const down = button("↓", () => move(1), "", "Move down");
      up.disabled = i === 0;
      down.disabled = i === projects.length - 1;
      return el("section", { class: "ed-card" },
        el("div", { class: "ed-media" }, media(card, "thumbnail"), ...(isVideo(card.thumbnail) ? [media(card, "poster")] : [])),
        el("div", { class: "ed-fields" },
          field(card, "title", "Title"), field(card, "company", "Company"), field(card, "year", "Year"),
          field(card, "summary", "Summary"), field(card, "result", "Results, one per line", true),
          field(card, "background", "Panel colour (empty: matched to the thumbnail)"), field(card, "href", "Link")),
        el("div", { class: "ed-side" }, up, down, button("Remove", () => {
          projects.splice(i, 1);
          draw();
          toast("Card removed. Its page is kept. Cancel brings the card back.");
        })));
    }));
  };
  draw();

  const save = async () => {
    if (changed()) await api("POST", "/projects", { projects, hash });
  };
  const box = dialog("Home page cards", rows, el("div", { class: "ed-row" },
    button("New case study", async () => {
      const values = await ask("New case study", [
        { name: "title", label: "Title" }, { name: "company", label: "Company" },
        { name: "year", label: "Year", value: String(new Date().getFullYear()) },
      ], "Create");
      if (!values) return;
      await save();
      const { slug } = await api("POST", "/new", values);
      location.assign(`${base}/work/${slug}/?edit`);
    }),
    button("Cancel", () => box.close()),
    button("Save", async () => {
      await save();
      location.reload();
    }, "ed-main")));
  // New files make the dev server reload the page, which would drop unsaved
  // changes: hold that back until the panel closes.
  let release: (() => void) | undefined;
  import.meta.hot?.on("vite:beforeFullReload", () => (box.open ? new Promise<void>((r) => (release = r)) : undefined));
  box.addEventListener("close", () => release?.());
  // Esc would throw the changes away without asking.
  box.addEventListener("cancel", (e) => {
    if (changed()) {
      e.preventDefault();
      guard(() => toast("Press Save to keep your changes, or Cancel to drop them."));
    }
  });
}
