import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";
import { readFile, readFileSync } from "node:fs";
import { componentTagger } from "lovable-tagger";
import { projects, reportMapPath, reportNodesPath } from "./src/data/projects";
import { pageMeta, portrait } from "./src/data/metadata";
import { preview } from "./src/data/n8nPreview";

function withMetadata(html: string, route: string) {
  // The canvas is a standalone HTML page, independent of the React app and its theme.
  if (route === reportMapPath) {
    html = readFileSync(path.resolve(__dirname, "src/pages/N8nPreview.html"), "utf8")
      .replaceAll("__NODES_PATH__", reportNodesPath)
      .replace("__WORKFLOW_JSON__", () => JSON.stringify(preview).replaceAll("<", "\\u003c"));
  }
  const { title, url, tags } = pageMeta(route);
  const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  const entries = Object.entries(tags).map(([name, content]) => {
    const key = name.startsWith("og:") ? "property" : "name";
    return `<meta ${key}="${name}" content="${escape(content)}" />`;
  });
  const head = [`<title>${escape(title)}</title>`, `<link rel="canonical" href="${url}" />`, ...entries];
  if (route === "/") {
    head.push(`<link rel="preload" as="image" href="${portrait.src}" imagesrcset="${portrait.srcSet}" imagesizes="${portrait.sizes}" fetchpriority="high" />`);
  }
  return html.replace("<!-- page-metadata -->", head.join("\n    "));
}

// Social crawlers need the correct head before the client router runs.
function routePages(): Plugin {
  const routes = ["/intake", reportMapPath, ...projects.map(({ slug }) => "/projects/" + slug)];
  const pages = [...routes, reportNodesPath];
  return {
    name: "portfolio-pages",
    enforce: "post",
    transformIndexHtml(html, context) {
      if (!context.server) return html;
      const route = (context.originalUrl ?? context.path).split("?")[0].replace(/\/$/, "") || "/";
      return withMetadata(html, route === "/index.html" ? "/" : route);
    },
    // Match the clean URLs and custom error page used by the static host.
    configurePreviewServer(server) {
      const { root, build } = server.config;
      const notFound = path.resolve(root, build.outDir, "404.html");
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0];
        if (!url || url === "/" || path.extname(url)) return next();
        const route = url.replace(/\/$/, "");
        if (pages.includes(route)) {
          req.url = route + ".html";
          return next();
        }
        readFile(notFound, (error, page) => {
          if (error) return next(error);
          res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          res.end(page);
        });
      });
    },
    generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") this.error("Missing portfolio entry page");
      const template = String(index.source);
      index.source = withMetadata(template, "/");
      for (const route of [...pages, "/404"]) {
        this.emitFile({
          type: "asset",
          fileName: route.slice(1) + ".html",
          source: withMetadata(template, route),
        });
      }
      const urls = ["/", ...routes].map(route => `<url><loc>${pageMeta(route).url}</loc></url>`);
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`,
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: { host: "::", port: 8080 },
  plugins: [react(), mode === "development" && componentTagger(), routePages()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
}));
