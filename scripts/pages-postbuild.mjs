// Turns the prerendered GitHub Pages build into a flat static site in dist/:
// makes the entry-script URLs relative (so the site works from a repository subdirectory)
// and drops the server bundle, which GitHub Pages cannot run.
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const client = "dist/client";
const indexPath = `${client}/index.html`;
if (!existsSync(indexPath)) {
  console.error(`${indexPath} is missing: run the build with GITHUB_PAGES=true first.`);
  process.exit(1);
}

const html = readFileSync(indexPath, "utf8").replaceAll("/./", "./");
const absolute = html.match(/(?:src|href)="\/(?!\/)[^"]*"/g);
if (absolute) {
  console.error(`Absolute URLs would break in a subdirectory: ${absolute.join(", ")}`);
  process.exit(1);
}
writeFileSync(indexPath, html);

rmSync("dist/server", { recursive: true, force: true });
cpSync(client, "dist", { recursive: true });
rmSync(client, { recursive: true, force: true });
writeFileSync("dist/.nojekyll", "");
console.log("GitHub Pages site is ready in dist/");
