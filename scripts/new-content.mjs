#!/usr/bin/env node
// Creates a new project or blog post from the templates in /templates.
//   npm run new:project "My Project Name"
//   npm run new:post "My Post Title"
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const kinds = {
  project: { template: "templates/project.mdx", dir: "src/app/work/projects", url: "/work/" },
  post: { template: "templates/blog-post.mdx", dir: "src/app/blog/posts", url: "/blog/" },
};

const [kind, ...titleParts] = process.argv.slice(2);
const title = titleParts.join(" ").trim();

if (!kinds[kind] || !title) {
  console.error('Usage:\n  npm run new:project "My Project Name"\n  npm run new:post "My Post Title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[̀-ͯ]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

if (!slug) {
  console.error("Could not make a file name from that title — use letters or numbers.");
  process.exit(1);
}

const { template, dir, url } = kinds[kind];
const target = path.join(root, dir, `${slug}.mdx`);

if (fs.existsSync(target)) {
  console.error(`Already exists: ${path.relative(root, target)}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const content = fs
  .readFileSync(path.join(root, template), "utf-8")
  .replaceAll("{{TITLE}}", title.replaceAll('"', '\\"'))
  .replaceAll("{{DATE}}", today);

fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, content);
console.log(`Created ${path.relative(root, target)}`);
console.log(`Preview it with "npm run dev" at http://localhost:3000${url}${slug}`);
console.log("It starts as a draft — set `draft: false` in the file to publish it.");
