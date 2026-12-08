import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { transformWithOxc } from "vite";

copyFileSync("dist/index.html", "dist/404.html");

const source = readFileSync("src/content.ts", "utf8");
const { code: javascript } = await transformWithOxc(source, "src/content.ts");
const { content } = await import(`data:text/javascript;base64,${Buffer.from(javascript).toString("base64")}`);
const template = readFileSync("dist/index.html", "utf8");
const pages = content.projects.flatMap((project) =>
  ["work", "projects"].map((prefix) => ({
    path: `${prefix}/${project.slug}`,
    canonicalPath: `work/${project.slug}`,
    title: project.name,
    description: project.summary,
  })),
);
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

for (const page of pages) {
  const title = `${page.title} | ${content.identity.name}`;
  const url = `https://gitrog09.github.io/${page.canonicalPath}/`;
  const titleTag = /<title>[^<]*<\/title>/;
  const canonicalTag = /<link rel="canonical" href="[^"]*" \/>/;
  if (!titleTag.test(template) || !canonicalTag.test(template)) throw new Error("Missing title or canonical link");
  let html = template.replace(titleTag, `<title>${escape(title)}</title>`);
  html = html.replace(canonicalTag, `<link rel="canonical" href="${url}" />`);
  for (const [attribute, name, value] of [
    ["name", "description", page.description],
    ["property", "og:description", page.description],
    ["name", "twitter:description", page.description],
    ["property", "og:title", title],
    ["name", "twitter:title", title],
    ["property", "og:url", url],
  ]) {
    const tag = new RegExp(`<meta\\s+${attribute}="${name}"\\s+content="[^"]*"\\s*/>`);
    if (!tag.test(html)) throw new Error(`Missing metadata: ${name}`);
    html = html.replace(tag, `<meta ${attribute}="${name}" content="${escape(value)}" />`);
  }
  const directory = join("dist", page.path);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "index.html"), html);
}
