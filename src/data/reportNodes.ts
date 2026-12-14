import { branches, intake, pollMinutes } from "./workflowGraph";
import { reportRoutes } from "./reportExamples";

type Branch = (typeof branches)[number];
export type ReportNode = {
  kind: "trigger" | "download" | "switch" | "code" | "loop" | "sql";
  name: string;
  title: string;
  subtitle: string;
  description: string;
  branch?: Branch;
  outputs: string[];
};

const notes: Record<Branch["code"], string> = {
  sls: "Read sales lines with a date and order number. Strip formatting from the barcode and convert prices, quantities and totals to numbers.",
  prch: "Read the order number, date and supplier from the header. Attach them to each item with a positive quantity and turn missing size and color markers into nulls.",
  kbal: "Read the stock date and category. Carry the product name across sizes, skip totals and extract balances for rows with a barcode.",
  kcard: "Read the supplier from the heading. Extract quantities for purchases, sales and returns, along with the reported net sales and closing balance.",
  day: "Skip headings and match the numeric fields from the end of each line, allowing for optional notes and item codes. Preserve negative quantities and totals.",
  spcrd: "Find the supplier in the account heading. Convert dates to year-month-day order and identify debit or credit balances from the Arabic labels.",
};

const [trigger, download, router] = intake;
export const nodes: ReportNode[] = [
  {
    kind: "trigger", name: trigger, title: "Google Drive", subtitle: "File created",
    description: `Check a Google Drive folder every ${pollMinutes} minutes. A newly created file starts the workflow and supplies the file ID.`,
    outputs: [download],
  },
  {
    kind: "download", name: download, title: download, subtitle: "Google Drive",
    description: "Use the file ID to download the HTML report. Pass the file contents and filename to the Switch node.",
    outputs: [router],
  },
  {
    kind: "switch", name: router, title: router, subtitle: "Filename",
    description: "Convert the filename to lowercase and check which report code it contains. Each output leads to a parser for that layout.",
    outputs: branches.map(b => b.parser),
  },
  ...branches.flatMap((branch): ReportNode[] => {
    const { code, parser, loop, insert, batch } = branch;
    const { label, table } = reportRoutes[code];
    return [
      {
        kind: "code", branch, name: parser, title: label, subtitle: code.toUpperCase() + " · JavaScript",
        description: "Decode the Arabic HTML using Windows-1256. " + notes[code],
        outputs: [loop],
      },
      {
        kind: "loop", branch, name: loop, title: "Loop over items", subtitle: `${batch} rows per batch`,
        description: `Send up to ${batch} rows at a time to the SQL insert node. After each insert, the loop advances to the next batch until there are no rows left.`,
        outputs: [insert],
      },
      {
        kind: "sql", branch, name: insert, title: "Microsoft SQL", subtitle: table,
        description: `Insert the mapped fields into dbo.${table} in Microsoft SQL Server, then return control to the loop.`,
        outputs: [loop],
      },
    ];
  }),
];

export const edges = nodes.flatMap(source =>
  source.outputs.map(name => ({ source, target: nodes.find(n => n.name === name)! }))
);
