import { getProjectBySlug } from "./projects";

const origin = "https://mostafa-mohamed-portfolio-one.vercel.app";

export const portrait = {
  src: "/mostafa-960.webp",
  srcSet: "/mostafa-480.webp 480w, /mostafa-960.webp 960w",
  sizes: "(max-width: 760px) 26vw, (max-width: 1160px) 35vw, 408px",
};

const covers: Record<string, string> = {
  "html-to-sql-automation": "/share-sql.jpg",
  "purchase-invoice-automation": "/share-workflow.jpg",
};

export function pageMeta(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const slug = path.match(/^\/projects\/([^/]+)$/)?.[1];
  const project = getProjectBySlug(slug);
  const missing = !project && path !== "/" && path !== "/intake";
  let title = "Mostafa Elramady | Data Analyst & Accountant";
  let description = "Power BI dashboards for production, stock and profitability, plus invoice automation with n8n and Daftra. Explore Mostafa Elramady’s client work.";
  if (project) {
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
  const cover = project && covers[project.slug];
  const image = origin + (cover ?? project?.images?.[0]?.src ?? "/share-home.jpg");
  const imageAlt = cover ? title : project?.images?.[0]?.alt ?? "Mostafa Elramady, data analyst and accountant";
  return {
    title,
    url,
    tags: {
      description,
      robots: missing ? "noindex" : "index, follow",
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
