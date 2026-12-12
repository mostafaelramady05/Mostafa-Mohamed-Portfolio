import { ArrowDown, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredProjects, moreProjects, getProjectBySlug, type Project } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";
import WorkflowShowcase from "./WorkflowShowcase";

function ClientProject({ project }: { project: Project }) {
  const dashboard = project.links?.find((link) => link.type === "live");
  const path = "/projects/" + project.slug;
  return (
    <article id={project.slug} tabIndex={-1} className="relative flex min-w-0 flex-col sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:items-center sm:max-lg:gap-x-6">
      <div className="project-cover sm:max-lg:row-span-3">
        <ProjectPreview slug={project.slug} />
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-tight sm:max-lg:mt-0">{project.title}</h3>
      <p className="mb-4 mt-2 leading-relaxed text-muted-foreground">{project.summary}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 text-sm font-semibold">
        <Link to={path} className="text-link case-link after:absolute after:inset-0" aria-label={`Read case study for ${project.title}`}>Read case study <ArrowUpRight /></Link>
        {dashboard && <a href={dashboard.url} className="text-link relative text-muted-foreground" target="_blank" rel="noreferrer"
          aria-label={`Open in Power BI — ${project.title}`}>Open in Power BI <ExternalLink /></a>}
      </div>
    </article>
  );
}

const invoice = getProjectBySlug("purchase-invoice-automation")!;
const workflowUrl = invoice.links?.find((link) => link.type === "live")?.url;
const personal = moreProjects.filter((project) => project !== invoice);

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="wrap border-t border-border py-10">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <h2 className="section-title">Client work</h2>
        <Link to="/#additional-work" className="text-link">Personal projects <ArrowDown /></Link>
      </div>
      <div className="grid gap-x-6 gap-y-10 lg:grid-cols-3">
        {featuredProjects.map((project) => <ClientProject project={project} key={project.slug} />)}
      </div>
      <article id={invoice.slug} tabIndex={-1} className="section-spacing grid items-center gap-8 lg:grid-cols-[4fr_5fr] lg:gap-20">
        <div>
          <h2 id="process-heading" className="section-title">Invoice checks before posting to Daftra</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            I use n8n to read purchase invoices and check the buyer, supplier and invoice number.
            If the supplier match is uncertain, the document waits for a person to review it.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className="action inline-flex" to={`/projects/${invoice.slug}`}>Read case study <ArrowUpRight /></Link>
            {invoice.links?.filter((link) => link.type === "github").map((link) => (
              <a key={link.url} className="text-link" href={link.url} target="_blank" rel="noreferrer">
                <Github /> {link.label}
              </a>
            ))}
          </div>
        </div>
        <WorkflowShowcase href={workflowUrl} />
      </article>
      <section id="additional-work" tabIndex={-1} className="border-t border-border pt-12 sm:pt-16">
        <h2 className="section-title mb-7">Personal projects</h2>
        <div className="grid gap-x-12 md:grid-cols-2">
          {personal.map((project) => (
            <article id={project.slug} tabIndex={-1} key={project.slug} className="border-t border-border">
              <Link className="group flex items-center justify-between gap-3 py-6" to={`/projects/${project.slug}`}>
                <div>
                  <h3 className="text-lg font-bold group-hover:text-primary">{project.shortTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-primary" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
