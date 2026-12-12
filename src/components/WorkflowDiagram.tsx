import { ArrowRight } from "lucide-react";

export default function WorkflowDiagram({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      {steps.map((step, index) => (
        <li key={step} className="flex items-center gap-3 text-sm font-semibold">
          <span className="text-primary sm:hidden">{index + 1}.</span>
          {step}
          {index < steps.length - 1 && <ArrowRight className="hidden size-4 text-primary sm:block" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}
