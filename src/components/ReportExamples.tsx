import { useState } from "react";
import { ArrowRight, ChevronDown, Database, FileCode2, Split } from "lucide-react";
import { reportExamples, reportRoutes, type ReportRow } from "@/data/reportExamples";
import "./ReportExamples.css";

function DataGrid({ label, fields, rows, arabic = false }: {
  label: string;
  fields: string[];
  rows: ReportRow[];
  arabic?: boolean;
}) {
  return (
    <table aria-label={label} dir={arabic ? "rtl" : "ltr"}>
      <thead>
        <tr>{fields.map(field => (
          <th scope="col" key={field} lang={arabic ? "ar" : "en"}>
            {field.replace(/([a-z])([A-Z])/g, "$1\u200b$2").replace(/_/g, "_\u200b")}
          </th>
        ))}</tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((value, column) => (
              <td key={fields[column]} dir="ltr" className={String(value).startsWith("-") && value !== "--" ? "negative" : undefined}>
                {value === null ? <span className="sql-null">NULL</span>
                  : typeof value === "string" && /[\u0600-\u06ff]/.test(value) ? <bdi lang="ar">{value}</bdi> : value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ReportExamples() {
  const [sample, setSample] = useState(reportExamples[0]);
  const [includePage, setIncludePage] = useState(true);
  const partial = !includePage && sample.firstPage;
  const output = partial || sample;
  const { label, table } = reportRoutes[sample.route];

  return (
    <section className="report-examples" id="examples" tabIndex={-1} aria-labelledby="example-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="section-title" id="example-title">From report to rows</h2>
        <div className="report-picker" role="group" aria-label="Choose a report">
          {reportExamples.map(example => (
            <button type="button" key={example.route} aria-pressed={sample === example}
              aria-controls="report-comparison" onClick={() => {
                setSample(example);
                setIncludePage(true);
              }}>
              {reportRoutes[example.route].label}
            </button>
          ))}
        </div>
      </div>
      <div id="report-comparison">
        <div aria-live="polite" aria-atomic="true" className="mb-6 mt-7">
          <h3 className="text-xl font-semibold tracking-tight">{sample.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{sample.source}</p>
        </div>
        <div className="compare-panels" key={sample.route}>
          <div className="html-panel">
            <h4><FileCode2 aria-hidden="true" /> HTML report</h4>
            {sample.pages.map((page, index) => (
              <div key={page.label} className="source-sheet" data-excluded={index === 1 && !includePage}>
                <div className="sheet-heading">
                  {index === 1 && sample.firstPage ? (
                    <label>
                      <input type="checkbox" checked={includePage} aria-controls="sql-output"
                        onChange={event => setIncludePage(event.target.checked)} />
                      Include page 77
                    </label>
                  ) : <span>{page.label}</span>}
                  <span>{sample.route.toUpperCase()} · {label}</span>
                </div>
                <DataGrid arabic label={label + " HTML, " + page.label} fields={sample.headings} rows={page.rows} />
              </div>
            ))}
          </div>
          <ArrowRight className="compare-arrow" aria-hidden="true" />
          <div className="sql-panel" id="sql-output">
            <div className="sql-editor">
              <h4><Database aria-hidden="true" /> SQL Server</h4>
              <code>
                <strong>SELECT</strong> {sample.fields.join(", ")}<br />
                <strong>FROM</strong> dbo.{table}<br />
                <strong>WHERE</strong> {sample.filter}
              </code>
            </div>
            <DataGrid label={label + " SQL results"} fields={sample.fields} rows={output.results} />
            <div className="sql-total" aria-live="polite" aria-atomic="true">
              <span>{partial ? "Page 76 only" : sample.totalLabel}</span>
              <strong className={output.total.startsWith("-") ? "negative" : undefined}>{output.total}</strong>
            </div>
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-muted-foreground md:text-center">
          {partial ? "This subtotal leaves out the last line. Include page 77 to see the full invoice." : sample.insight}
        </p>
      </div>
      <details className="report-routes">
        <summary>
          <Split className="size-4" aria-hidden="true" /> All six report routes
          <ChevronDown className="ms-auto size-4" aria-hidden="true" />
        </summary>
        <p className="mb-4 text-sm text-muted-foreground">n8n checks each filename for a code and selects the matching parser and destination table.</p>
        <dl>
          {Object.entries(reportRoutes).map(([token, route]) => (
            <div key={token}>
              <dt><code>{token.toUpperCase()}</code> {route.label}</dt>
              <dd><code>dbo.{route.table}</code></dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
