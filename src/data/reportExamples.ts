// Public, abbreviated examples only. No raw exports, connection details or workflow credentials.
export const reportRoutes = {
  day: { label: "Daily sales", table: "fact_daily_sales" },
  prch: { label: "Purchases", table: "fact_purchases" },
  kbal: { label: "Inventory", table: "fact_inventory" },
  sls: { label: "Sales", table: "fact_sales" },
  kcard: { label: "Supplier movement", table: "fact_supplier_movement" },
  spcrd: { label: "Supplier statement", table: "fact_supplier_statement" },
};

export type ReportRow = (string | number | null)[];

export type ReportExample = {
  route: keyof typeof reportRoutes;
  title: string;
  source: string;
  headings: string[];
  pages: { label: string; rows: ReportRow[] }[];
  fields: string[];
  filter: string;
  results: ReportRow[];
  totalLabel: string;
  total: string;
  firstPage?: { results: ReportRow[]; total: string };
  insight: string;
};

// One invoice crosses a page break. Keep the signs, but substitute the invoice number.
const invoice = "1042";
const lines = [
  { quantity: 1, value: 222 },
  { quantity: -1, value: -291 },
  { quantity: 1, value: 590 },
  { quantity: -1, value: -650 },
];
const salesRows = lines.map(({ quantity, value }) => [invoice, quantity.toFixed(2), value.toFixed(2), "--"]);
function salesOutput(items: typeof lines) {
  return {
    results: items.map(({ quantity, value }) => [invoice, quantity, value.toFixed(2), null]),
    total: items.reduce((sum, row) => sum + row.value, 0).toFixed(2),
  };
}

const order = "184";
const purchases = [
  { code: "512", size: 5, quantity: 24 },
  { code: "513", size: 6, quantity: 24 },
  { code: "515", size: 8, quantity: 12 },
];
const stock = [
  { code: "667", size: 5, balance: 2 },
  { code: "668", size: 6, balance: 10 },
  { code: "669", size: 7, balance: 7 },
];

export const reportExamples: ReportExample[] = [
  {
    route: "day",
    title: "One invoice across two pages",
    source: "These four lines belong to one invoice in a sample of 54 item rows. I changed the invoice number for privacy.",
    headings: ["رقم الإذن", "الكمية", "القيمة", "اللون"],
    pages: [
      { label: "Page 76", rows: salesRows.slice(0, 3) },
      { label: "Page 77", rows: salesRows.slice(3) },
    ],
    fields: ["InvoiceNumber", "Quantity", "TotalValue", "Color"],
    filter: `InvoiceNumber = '${invoice}'`,
    ...salesOutput(lines),
    firstPage: salesOutput(lines.slice(0, 3)),
    totalLabel: "Net sales",
    insight: "Grouping the four lines by invoice keeps both negative amounts in the total. The dashes in the color field become SQL nulls.",
  },
  {
    route: "prch",
    title: "One order number on every item",
    source: "I reconstructed the purchase report layout from the parsing rules. The three item rows show selected fields from SQL Server.",
    headings: ["كود الصنف", "المقاس", "اللون", "الكمية"],
    pages: [{
      label: "Order " + order,
      rows: purchases.map(({ code, size, quantity }) => [code, size, "--", quantity.toFixed(2)]),
    }],
    fields: ["order_no", "item_code", "color", "quantity"],
    filter: `order_no = ${order} AND item_code IN ('512', '513', '515')`,
    results: purchases.map(({ code, quantity }) => [order, code, null, quantity]),
    totalLabel: "Units in these lines",
    total: String(purchases.reduce((sum, row) => sum + row.quantity, 0)),
    insight: "The order number comes from the report header. Adding it to each item lets me total the quantities without looking up the original document.",
  },
  {
    route: "kbal",
    title: "A shared product name across sizes",
    source: "I reconstructed the stock report layout from the parsing rules. The balances come from SQL Server. I replaced the product name.",
    headings: ["الصنف", "الكود", "المقاس", "الرصيد"],
    pages: [{
      label: "30 Jun 2025",
      rows: stock.map(({ code, size, balance }, index) => [index === 0 ? "صنف أ" : "", code, size, balance]),
    }],
    fields: ["ItemName", "ItemCode", "ItemSize", "Balance"],
    filter: "ReportDate = '20250630' AND ItemCode IN ('667', '668', '669')",
    results: stock.map(({ code, size, balance }) => ["صنف أ", code, size, balance]),
    totalLabel: "Units across sizes",
    total: String(stock.reduce((sum, row) => sum + row.balance, 0)),
    insight: "The parser carries the product name forward until a new one appears. That keeps the balances for sizes 6 and 7 with the correct product.",
  },
];
