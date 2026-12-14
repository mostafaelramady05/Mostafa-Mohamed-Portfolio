import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const skills = [
  { title: "Power BI and DAX", evidence: "Model demand across a bill of materials", slug: "manufacturing-mrp-inventory" },
  { title: "Python and Power Query", evidence: "Collect and clean 306 job listings for analysis", slug: "wuzzuf-job-market" },
  { title: "Financial reporting", evidence: "Trace the fall in operating income through a P&L", slug: "pnl-analyzer" },
  { title: "n8n and ERP integration", evidence: "Route uncertain invoices to a reviewer", slug: "purchase-invoice-automation" },
  { title: "JavaScript and SQL Server", evidence: "Turn six HTML report formats into queryable tables", slug: "html-to-sql-automation" },
];

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="section-spacing bg-secondary/60">
      <div className="wrap grid items-start gap-7 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 className="section-title">Skills in practice</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
            Explore the reports and accounting workflows where I used these skills.
          </p>
        </div>
        <div>
          {skills.map(({ title, evidence, slug }) => (
            <Link key={slug} to={`/projects/${slug}`}
              className="group flex items-center justify-between gap-4 border-b border-border py-5 first:pt-0 last:border-none last:pb-0">
              <div>
                <h3 className="text-lg font-semibold group-hover:text-primary">{title}</h3>
                <p className="mt-1 text-muted-foreground">{evidence}</p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
