// Public projection of the n8n export. Each Switch output follows parser → loop → insert → loop.
// The original node IDs, folder, credentials and executable scripts stay private.
export const intake = ["Google Drive Trigger", "Download file", "Switch"];
export const pollMinutes = 3;
export const branches = [
  {
    code: "sls", parser: "Sales - Scraping", loop: "Loop Over Items1", insert: "Microsoft SQL - Sales", batch: 50,
    columns: "sale_date, order_no, barcode, item_code, price, quantity, total_value",
  },
  {
    code: "prch", parser: "Purchases - Scraping", loop: "Loop Over Items", insert: "Microsoft SQL - Purchases", batch: 50,
    columns: "order_no, purchase_date, supplier_name, barcode, item_code, item_name, department, size, color, purchase_price, retail_price, discount, quantity, int_code",
  },
  {
    code: "kbal", parser: "Inv - Scraping", loop: "Loop Over Items2", insert: "Microsoft SQL - Inv", batch: 50,
    columns: "ReportDate, Category, ItemName, ItemSize, Color, ItemGroup, Barcode, ItemCode, Balance",
  },
  {
    code: "kcard", parser: "Supplier Mov - Scraping", loop: "Loop Over Items3", insert: "Microsoft SQL - Supplier Mov", batch: 50,
    columns: "SupplierName, ItemName, ConsumerPrice, ItemCode, PurchasesQty, PurchaseReturnsQty, SalesQty, SalesReturnsQty, NetSalesQty, NetSalesValue, BalanceQty, BalanceValue",
  },
  {
    code: "day", parser: "Daily Sales - Scraping", loop: "Loop Over Items4", insert: "Microsoft SQL -  Daily Sales", batch: 50,
    columns: "InvoiceNumber, ItemCode, Barcode, ItemName, Price, Quantity, Discount, Taxes, NetPrice, TotalValue, Notes, ItemSize, Color",
  },
  {
    code: "spcrd", parser: "Supplier Statement - Scraping", loop: "Loop Over Items5", insert: "Microsoft SQL -  Supplier Statement", batch: 50,
    columns: "SupplierName, Statement, TransactionDate, Invoices, Returns, Payments, Discount, CarriedBalance, Balance, BalanceType",
  },
] as const;
