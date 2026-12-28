// Vite plugin: after the build, writes one HTML file per route (dist/about.html,
// dist/blog/<slug>.html, ...) with that page's own title, description, canonical and
// og tags, so crawlers and link previews see them without running JavaScript.
// The values come from the <Helmet> in each page component.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const metaPattern = (key) => new RegExp(`[ \\t]*<meta\\s[^>]*(?:name|property)="${key}"[^>]*>\\r?\\n?`, "g");

function buildPage(template, head, route) {
  const title = head.title.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1];
  const metaTags = head.meta.match(/<meta[^>]*>/g) || [];
  const description = metaTags.find((t) => t.includes('name="description"'))?.match(/content="([^"]*)"/)?.[1];
  if (!title || !description || !head.link.includes('rel="canonical"')) {
    throw new Error(`prerender-head: ${route} needs a title, description and canonical in its <Helmet>`);
  }

  const tags = [...metaTags];
  const addIfMissing = (key, content) => {
    if (!tags.some((t) => t.includes(`property="${key}"`))) tags.push(`<meta property="${key}" content="${content}" />`);
  };
  addIfMissing("og:title", title);
  addIfMissing("og:description", description);
  addIfMissing("og:type", "website");
  addIfMissing("og:url", `https://codeneeti.com${route}`);

  // Drop the site-wide defaults that this page replaces.
  let html = template;
  for (const tag of tags) html = html.replace(metaPattern(tag.match(/(?:name|property)="([^"]+)"/)[1]), "");

  const block = [head.title, ...tags, head.link].join("\n    ");
  return html.replace(/<title>[\s\S]*?<\/title>/, () => block);
}

export default function prerenderHead() {
  let config;
  return {
    name: "prerender-head",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const outDir = resolve(config.root, config.build.outDir);
      const template = await readFile(resolve(outDir, "index.html"), "utf8");
      const server = await createServer({
        root: config.root,
        configFile: false,
        plugins: [react()],
        appType: "custom",
        logLevel: "error",
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true },
      });
      try {
        const { routes, getHead } = await server.ssrLoadModule("/src/entry-head.jsx");
        for (const route of routes) {
          const file = resolve(outDir, `${route.slice(1)}.html`);
          await mkdir(dirname(file), { recursive: true });
          await writeFile(file, buildPage(template, getHead(route), route));
        }
        config.logger.info(`prerender-head: wrote ${routes.length} pages`);
      } finally {
        await server.close();
      }
    },
  };
}
