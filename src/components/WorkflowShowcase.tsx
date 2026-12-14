import { useId, useState } from "react";
import { ArrowUpRight, Braces, CheckCheck, Database, DatabaseZap, FileDown, ListFilter, ScanText, ShieldCheck, Split, Upload } from "lucide-react";

const invoiceStages = [
  {
    label: "Upload",
    icon: Upload,
    title: "Keep the original invoice",
    description: "The workflow saves the uploaded document so the accountant can compare the entry with its source later.",
  },
  {
    label: "Extract",
    icon: ScanText,
    title: "Read the invoice fields",
    description: "OCR and AI identify the document type and extract fields such as the supplier and invoice number for accounting checks.",
  },
  {
    label: "Validate",
    icon: ShieldCheck,
    title: "Catch duplicates and uncertain matches",
    description: "Check the buyer, required fields, invoice number and supplier. If the supplier match is unclear, hold the invoice for review.",
  },
  {
    label: "Record",
    icon: DatabaseZap,
    title: "Post the approved transaction",
    description: "Once the checks pass, n8n sends the transaction to Daftra through its API and attaches the original invoice where applicable.",
  },
  {
    label: "Verify",
    icon: CheckCheck,
    title: "Check that the transaction was saved",
    description: "If a supplier payment can’t be confirmed, flag it for reconciliation. Retrying immediately could record the payment twice.",
  },
];

const reportStages = [
  {
    label: "Drive",
    icon: FileDown,
    title: "Pick up new HTML reports",
    description: "I drop an export into Google Drive. Every three minutes, n8n checks the folder and downloads any new files.",
  },
  {
    label: "Route",
    icon: Split,
    title: "Choose one of six report layouts",
    description: "The Switch node checks the filename. For example, DAY selects the daily sales parser, while PRCH selects purchases.",
  },
  {
    label: "Parse",
    icon: Braces,
    title: "Read the Arabic tables",
    description: "JavaScript decodes the Windows-1256 text and extracts table cells. Each report layout has its own rules for finding the data.",
  },
  {
    label: "Clean",
    icon: ListFilter,
    title: "Keep the numbers that matter",
    description: "The daily sales parser skips headings, keeps negative quantities and replaces missing size or color markers with null values.",
  },
  {
    label: "Load",
    icon: Database,
    title: "Insert up to 50 rows at a time",
    description: "Each branch sends batches to its own SQL Server table. I can then query a whole invoice even when its lines span multiple files.",
  },
];

type WorkflowProps = { kind: "invoice"; href?: string } | { kind: "reports"; href?: never };

export default function WorkflowShowcase({ kind, href }: WorkflowProps) {
  const detailId = useId();
  const [active, setActive] = useState(0);
  const reports = kind === "reports";
  const workflowStages = reports ? reportStages : invoiceStages;
  const title = reports ? "n8n to SQL Server" : "n8n to Daftra";
  const current = workflowStages[active];
  return (
    <div className={`min-w-0 rounded-3xl px-3 py-6 text-white min-[375px]:px-5 sm:p-8 ${reports ? "bg-[#112d42]" : "bg-[#102e2a]"}`}>
      <div className="mb-6 flex items-center justify-between gap-2 text-sm font-semibold">
        <span>{title}</span>
        <span className="text-emerald-200">Step {active + 1} of {workflowStages.length}</span>
      </div>
      <div className="relative grid grid-cols-5" role="group" aria-label={title + " workflow stages"}>
        <div aria-hidden="true" className="absolute inset-x-[10%] top-6 h-px bg-white/30" />
        {workflowStages.map(({ label, icon: Icon }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === index}
            aria-controls={detailId}
            onClick={() => setActive(index)}
            className="group relative flex flex-col items-center gap-2 rounded-lg text-xs font-medium outline-emerald-200 hover:text-emerald-200 aria-pressed:text-emerald-200 sm:text-sm"
          >
            <span className={`flex size-11 items-center justify-center rounded-2xl border border-white/30 transition-colors group-hover:border-emerald-200 group-aria-pressed:bg-emerald-200 group-aria-pressed:text-emerald-950 sm:size-12 ${reports ? "bg-[#1d425b]" : "bg-[#183e34]"}`}>
              <Icon aria-hidden="true" className="size-5" />
            </span>
            {label}
          </button>
        ))}
      </div>
      <div id={detailId} aria-live="polite" aria-atomic="true"
        className="mt-6 min-h-40 border-t border-white/20 pt-5 sm:min-h-32">
        <p className="mb-2 text-lg font-semibold">{current.title}</p>
        <p className="text-sm leading-relaxed text-white/85">{current.description}</p>
      </div>
      {href && (
        <a href={href} target="_blank" rel="noreferrer"
          className="text-link mt-2 text-emerald-200 outline-emerald-200">
          Explore the workflow map <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
