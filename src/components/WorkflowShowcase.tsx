import { useState } from "react";
import { ArrowUpRight, CheckCheck, DatabaseZap, ScanText, ShieldCheck, Upload } from "lucide-react";

const workflowStages = [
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

export default function WorkflowShowcase({ href }: { href?: string }) {
  const [active, setActive] = useState(0);
  const current = workflowStages[active];
  return (
    <div className="min-w-0 rounded-3xl bg-[#102e2a] px-3 py-6 text-white min-[375px]:px-5 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-2 text-sm font-semibold">
        <span>n8n to Daftra</span>
        <span className="text-emerald-200">Step {active + 1} of {workflowStages.length}</span>
      </div>
      <div className="relative grid grid-cols-5" role="group" aria-label="Explore workflow stages">
        <div aria-hidden="true" className="absolute inset-x-[10%] top-6 h-px bg-white/30" />
        {workflowStages.map(({ label, icon: Icon }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === index}
            aria-controls="workflow-stage-detail"
            onClick={() => setActive(index)}
            className="group relative flex flex-col items-center gap-2 rounded-lg text-xs font-medium outline-emerald-200 hover:text-emerald-200 aria-pressed:text-emerald-200 sm:text-sm"
          >
            <span className="flex size-11 items-center justify-center rounded-2xl border border-white/30 bg-[#183e34] transition-colors group-hover:border-emerald-200 group-aria-pressed:bg-emerald-200 group-aria-pressed:text-emerald-950 sm:size-12">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            {label}
          </button>
        ))}
      </div>
      <div id="workflow-stage-detail" aria-live="polite" aria-atomic="true"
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
