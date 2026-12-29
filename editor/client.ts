// Loaded on every page by npm run dev (see integration.mjs): the buttons in
// the bottom left corner. The editor itself only loads with ?edit.
import "./editor.css";
import { button, el, guard } from "./ui";

const slug = location.pathname.match(/\/work\/([^/]+)\/?$/)?.[1];
const bar = el("div", { class: "ed-bar" });

if (slug && new URLSearchParams(location.search).has("edit")) {
  guard(async () => (await import("./page")).editPage(slug, bar));
} else {
  if (slug) bar.append(button("Edit page", () => location.assign("?edit"), "ed-main"));
  else bar.append(button("Edit cards", async () => (await import("./cards")).openCards(), "ed-main"));
  bar.append(button("Publish", async () => (await import("./publish")).openPublish()));
}
document.body.append(bar);
