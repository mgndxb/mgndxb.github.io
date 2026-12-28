// GitHub Pages serves /favesday from favesday.html, but answers /favesday/ with a 404.
// A copy in the page's own folder makes both addresses work.
import { cp, mkdir, readdir } from "node:fs/promises";

const pages = (await readdir("out")).filter((file) => file.endsWith(".html") && !["index.html", "404.html"].includes(file) && !file.startsWith("_"));

for (const file of pages) {
  const folder = `out/${file.slice(0, -".html".length)}`;
  await mkdir(folder, { recursive: true });
  await cp(`out/${file}`, `${folder}/index.html`);
}
console.log(`Both addresses work for: ${pages.join(", ")}`);
