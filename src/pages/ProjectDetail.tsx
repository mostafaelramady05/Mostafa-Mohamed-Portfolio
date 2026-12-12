import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github, Linkedin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReportImage from "@/components/ReportImage";
import ProjectPreview from "@/components/ProjectPreview";
import WorkflowDiagram from "@/components/WorkflowDiagram";
import WorkflowShowcase from "@/components/WorkflowShowcase";
import { getProjectBySlug } from "@/data/projects";
import NotFound from "./NotFound";

const sampleQuery = `WITH listings(id, city) AS (
  VALUES (1, 'Cairo'), (1, 'Cairo'),
         (2, 'Cairo'), (3, 'Jeddah')
)
SELECT city,
       COUNT(DISTINCT id) AS total
FROM listings
GROUP BY city
ORDER BY total DESC;`;

function SqlExample() {
  return (
    <figure className="min-w-0">
      <pre className="whitespace-pre-wrap rounded-lg bg-[#102f28] p-4 text-xs leading-relaxed text-emerald-100 sm:p-7 sm:text-sm"
        aria-label="SQL query using four example rows"><code>{sampleQuery}</code></pre>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
        In this SQLite example, the first record appears twice. Counting distinct IDs gives two listings in Cairo and one in Jeddah.
      </figcaption>
    </figure>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <NotFound />;

  const isInvoice = project.slug === "purchase-invoice-automation";
  const back = "/#" + project.slug;
  const preview = project.featured ? <ProjectPreview slug={project.slug} />
    : isInvoice ? <WorkflowShowcase />
    : project.slug === "html-to-sql-automation" ? <SqlExample /> : null;

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="wrap pb-16 pt-4 sm:pt-8">
        <Link to={back} className="text-link mb-6"><ArrowLeft /> Back to work</Link>
        <section className={preview ? "grid items-center gap-8 lg:grid-cols-[6fr_5fr] lg:gap-16" : "max-w-3xl"}>
          <div>
            <p className="mb-4 eyebrow">{project.badge}</p>
            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">{project.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
            <p className="mt-4 text-sm font-medium leading-relaxed">{project.tools.join(" · ")}</p>
            {project.links?.length && (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                {project.links.map(({ type, label, url }) => {
                  const Icon = type === "github" ? Github : type === "linkedin" ? Linkedin : ArrowUpRight;
                  return (
                    <a key={url} className={type === "live" ? "action inline-flex" : "text-link"}
                      href={url} target="_blank" rel="noreferrer">
                      {label} <Icon />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
          {preview}
        </section>

        <section className="mt-10 grid gap-6 border-t border-border py-10 md:grid-cols-[1fr_2fr] md:gap-14">
          <h2 className="text-2xl font-semibold tracking-tight">The challenge</h2>
          <div className="space-y-3 leading-relaxed">
            <p className="text-lg font-medium">{project.problem}</p>
            <p className="text-muted-foreground">{project.businessContext}</p>
          </div>
        </section>

        {!isInvoice && project.images?.map((image, index) => (
          <figure key={image.src} className="mx-auto mb-12 max-w-5xl">
            <ReportImage title={project.title} image={image} eager={index === 0} />
            {image.caption && <figcaption className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{image.caption}</figcaption>}
          </figure>
        ))}

        <section className="grid gap-6 border-t border-border py-10 md:grid-cols-[1fr_2fr] md:gap-14">
          <h2 className="text-2xl font-semibold tracking-tight">What I built</h2>
          <ul className="list-disc space-y-3 ps-5 leading-relaxed text-muted-foreground marker:text-primary">
            {project.built.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        {!isInvoice && (
          <section className="border-t border-border py-10">
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">How it works</h2>
            <WorkflowDiagram steps={project.workflow} />
          </section>
        )}
        <section className="grid gap-6 border-t border-border pt-10 md:grid-cols-[1fr_2fr] md:gap-14">
          <h2 className="text-2xl font-semibold tracking-tight">What it tells us</h2>
          <div>
            <p className="text-lg leading-relaxed">{project.value}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/#contact" className="action inline-flex">Discuss a similar project <ArrowUpRight /></Link>
              <Link to={back} className="text-link">Back to work</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
