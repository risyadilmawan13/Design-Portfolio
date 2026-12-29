// Publish: lists what changed, then commits and pushes it. GitHub rebuilds
// the live site from there.
import { api, button, dialog, el, toast } from "./ui";

const list = (items: string[]) => el("ul", {}, ...items.map((i) => el("li", {}, i)));
const STATE: Record<string, string> = { "??": "New", A: "New", M: "Changed", D: "Deleted" };

export async function openPublish() {
  const { branch, files, others, unpushed, head } = await api("GET", "/changes");
  if (!files.length && !unpushed.length) return toast("Nothing to publish: the live site has everything.");

  const message = el("input", { value: "Update content", "aria-label": "Note for the history" });
  const go = button("Publish to the live site", async () => {
    go.disabled = true;
    go.textContent = "Publishing…";
    try {
      await api("POST", "/publish", { message: message.value, files: files.map((f: { path: string }) => f.path), head });
      box.close();
      toast("Published. The live site updates in a minute or two.");
    } finally {
      go.disabled = false;
      go.textContent = "Publish to the live site";
    }
  }, "ed-main");

  const parts: Node[] = [];
  if (files.length) {
    parts.push(el("p", {}, "These files go live, unfinished drafts included:"),
      list(files.map((f: { state: string; path: string }) => `${STATE[f.state] ?? "Changed"}: ${f.path}`)),
      el("label", {}, "Note for the history", message));
  }
  if (unpushed.length) parts.push(el("p", {}, "Saved to git earlier but not on GitHub yet. These go too:"), list(unpushed));
  if (others.length) parts.push(el("p", { class: "ed-note" }, "Not included, because they aren't content. Commit these yourself:"), list(others));
  if (branch !== "main") parts.push(el("p", { class: "ed-note" }, `You're on the branch "${branch}". Publishing works from "main".`));
  const box = dialog("Publish", ...parts, el("div", { class: "ed-row" }, button("Cancel", () => box.close()), go));
}
