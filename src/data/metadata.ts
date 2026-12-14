import { getProjectBySlug, reportMapPath, reportNodesPath } from "./projects";

const origin = "https://mostafa-mohamed-portfolio-one.vercel.app";

export const portrait = {
  src: "/mostafa-960.webp",
  srcSet: "/mostafa-480.webp 480w, /mostafa-960.webp 960w",
  sizes: "(max-width: 760px) min(52vw, 208px), min(33vw, 392px)",
};

const covers: Record<string, string> = {
  "html-to-sql-automation": "/share-sql.jpg",
  "purchase-invoice-automation": "/share-workflow.jpg",
};

export function pageMeta(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const isMap = path === reportMapPath;
  const isNodes = path === reportNodesPath;
  const slug = isMap || isNodes ? "html-to-sql-automation" : path.match(/^\/projects\/([^/]+)$/)?.[1];
  const project = getProjectBySlug(slug);
  const missing = !project && path !== "/" && path !== "/intake";
  let title = "Mostafa Elramady | Data Analyst & Accountant";
  let description = "General accountant serving Saudi businesses and freelance data analyst. Explore four client dashboards, invoice checks in Daftra and HTML report automation with SQL Server.";
  if (isMap) {
    title = "From HTML to SQL · Interactive n8n workflow | Mostafa Elramady";
    description = "Explore 21 nodes across six report types, from a new HTML file in Google Drive to a batch insert in Microsoft SQL Server.";
  } else if (isNodes) {
    title = "From HTML to SQL · Node details | Mostafa Elramady";
    description = "Search the workflow by node, table or column and see what each step does.";
  } else if (project) {
    title = project.title + " | Mostafa Elramady";
    description = project.summary;
  } else if (path === "/intake") {
    title = "Discuss a project | Mostafa Elramady";
    description = "Describe your reporting, dashboard or automation project in English or Arabic.";
  } else if (missing) {
    title = "Page not found | Mostafa Elramady";
    description = "Browse Mostafa Elramady’s portfolio and case studies.";
  }

  const url = origin + (missing ? "/404" : path);
  const cover = slug && covers[slug];
  const image = origin + (cover ?? project?.images?.[0]?.src ?? "/share-home.jpg");
  const imageAlt = cover ? title : project?.images?.[0]?.alt ?? "Mostafa Elramady, data analyst and accountant";
  return {
    title,
    url,
    tags: {
      description,
      robots: missing || isNodes ? "noindex" : "index, follow",
      "og:title": title,
      "og:description": description,
      "og:url": url,
      "og:image": image,
      "og:image:alt": imageAlt,
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": image,
      "twitter:image:alt": imageAlt,
    },
  };
}
