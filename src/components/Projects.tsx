import { ArrowDown, ArrowUpRight, ExternalLink, Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredProjects, moreProjects, getProjectBySlug, type Project } from "@/data/projects";
import ReportImage from "./ReportImage";
import WorkflowShowcase from "./WorkflowShowcase";

function ClientProject({ project }: { project: Project }) {
  const dashboard = project.links?.find((link) => link.type === "live");
  const path = "/projects/" + project.slug;
  const cover = project.images?.[0];
  return (
    <article id={project.slug} tabIndex={-1} className="client-case">
      {cover && <ReportImage image={cover} title={project.title} />}
      <div className="case-copy">
        <h3><Link to={path} className="hover:text-primary">{project.title}</Link></h3>
        <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
      </div>
      <div className="case-links">
        <Link to={path} className="text-link" aria-label={`Read case study for ${project.title}`}>Read case study <ArrowUpRight /></Link>
        {dashboard && <a href={dashboard.url} className="text-link text-muted-foreground" target="_blank" rel="noreferrer"
          aria-label={`Open in Power BI — ${project.title}`}>Open in Power BI <ExternalLink /></a>}
      </div>
    </article>
  );
}

const invoice = getProjectBySlug("purchase-invoice-automation")!;
const reports = getProjectBySlug("html-to-sql-automation")!;
const workflowUrl = invoice.links?.find((link) => link.type === "live")?.url;
const reportMap = reports.links?.find((link) => link.type === "live")?.url;
const personal = moreProjects.filter((project) => project.badge === "Personal project");
const workflowLayout = "border-t border-border py-14 grid items-center gap-8 lg:grid-cols-[4fr_5fr] lg:gap-20";

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="wrap pb-14 pt-5 sm:pt-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 className="section-title">Client work</h2>
        <Link to="/#additional-work" className="text-link">Personal projects <ArrowDown /></Link>
      </div>
      <div className="client-work">
        {featuredProjects.map(project => <ClientProject project={project} key={project.slug} />)}
      </div>
      <article id={invoice.slug} tabIndex={-1} className={workflowLayout}>
        <div>
          <p className="mb-4 text-sm font-semibold text-primary">Accounting automation</p>
          <h3 id="process-heading" className="case-heading">Invoice checks before posting to Daftra</h3>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            When I record a purchase invoice, I need to know it belongs to the right buyer and hasn’t been posted before.
            I built a workflow that checks those details, records validated invoices in Daftra and holds uncertain supplier matches for review.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className="action inline-flex" aria-label="Read case study on purchase invoice automation" to={`/projects/${invoice.slug}`}>Read case study <ArrowUpRight /></Link>
            {invoice.links?.filter((link) => link.type !== "live").map((link) => (
              <a key={link.url} className="text-link" href={link.url} target="_blank" rel="noreferrer">
                {link.type === "linkedin" ? <Linkedin /> : <Github />} {link.label}
              </a>
            ))}
          </div>
        </div>
        <WorkflowShowcase kind="invoice" href={workflowUrl} />
      </article>
      <article id={reports.slug} tabIndex={-1} className={workflowLayout}>
        <div>
          <p className="mb-4 eyebrow">Report automation</p>
          <h3 className="case-heading">{reports.title}</h3>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            A single invoice could span two HTML files. I built a workflow that reads six types of Arabic reports
            and loads the rows into SQL Server so I can review the whole transaction.
          </p>
          <Link className="action mt-6 inline-flex" aria-label="Read case study on From HTML to SQL"
            to={`/projects/${reports.slug}`}>Read case study <ArrowUpRight /></Link>
        </div>
        <WorkflowShowcase kind="reports" href={reportMap} />
      </article>
      <section id="additional-work" tabIndex={-1} className="border-t border-border pt-12 sm:pt-16">
        <h2 className="section-title mb-7">Personal projects</h2>
        <div className="grid gap-x-12 md:grid-cols-2">
          {personal.map((project) => (
            <article id={project.slug} tabIndex={-1} key={project.slug} className="border-t border-border">
              <Link className="group flex items-center justify-between gap-3 py-6" to={`/projects/${project.slug}`}>
                <div>
                  <h3 className="text-lg font-semibold group-hover:text-primary">{project.shortTitle}</h3>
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
