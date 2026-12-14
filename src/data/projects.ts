export type ProjectBadge = "Client project" | "Accounting workflow" | "Personal project";

export type ProjectLink = {
  label: string;
  url: string;
  type: "live" | "github" | "linkedin";
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Business Intelligence" | "Automation" | "Data Workflow" | "Analytics";
  badge: ProjectBadge;
  featured: boolean;
  displayOrder?: number;
  summary: string;
  problem: string;
  businessContext: string;
  built: string[];
  workflow: string[];
  tools: string[];
  value: string;
  images?: { src: string; alt: string; width?: number; height?: number; caption?: string }[];
  links?: ProjectLink[];
};

export const reportMapPath = "/workflows/html-to-sql";
export const reportNodesPath = reportMapPath + "-nodes";

export const projects: Project[] = [
  {
    "slug": "manufacturing-mrp-inventory",
    "title": "Production & material planning",
    "shortTitle": "MRP & Production Planning",
    "category": "Business Intelligence",
    "badge": "Client project",
    "featured": true,
    "displayOrder": 2,
    "summary": "I linked production plans to bills of materials so planners can spot shortages without counting shared stock twice.",
    "problem": "A raw material can appear in several finished products. Simply joining production plans to inventory can count the same stock more than once.",
    "businessContext": "For Fortune Capital, I connected production plans, actual output, inventory and bills of materials in Power BI.",
    "built": [
      "Prepared the Excel source data and built the Power BI model.",
      "Used a bill-of-materials bridge to connect each product to the raw materials it consumes.",
      "Built DAX calculations for material requirements, shortages, and plan-versus-actual review.",
      "Created dynamic SVG status indicators for material and stock views."
    ],
    "workflow": [
      "Excel source files",
      "Data cleaning & shaping",
      "Power BI data model",
      "MRP + inventory views",
      "Planning review"
    ],
    "tools": [
      "Excel",
      "Power Query",
      "Power BI",
      "DAX"
    ],
    "value": "A planner can select a finished product, trace its material requirements and compare them with available stock before reordering.",
    "images": [
      {
        "src": "/mrp-material-requirements.webp",
        "width": 1276,
        "height": 722,
        "alt": "Raw material demand, stock and shortages in the Power BI planning report",
        "caption": "The LDRE FILM row shows demand of 12,464.66 kg against 8,108.20 kg on hand. The report flags a requirement of about 4,356 kg and a 14-day lead time."
      },
      {
        "src": "/fort-capital.png",
        "width": 921,
        "height": 517,
        "alt": "MRP dashboard showing finished goods items and demand",
        "caption": "Start with finished goods demand, then follow the bill of materials to the inputs required for each item."
      }
    ],
    "links": [
      {
        "label": "Open in Power BI",
        "type": "live",
        "url": "https://app.powerbi.com/view?r=eyJrIjoiYjM3ZWNjNjctMjUwYi00NGQzLTk5NjItNzQzODBiNDc0YzNhIiwidCI6IjJiYjZlNWJjLWMxMDktNDdmYi05NDMzLWMxYzZmNGZhMzNmZiIsImMiOjl9"
      },
      {
        "label": "View on GitHub",
        "type": "github",
        "url": "https://github.com/mostafaelramady05/Supply-Chain-MRP-Analytics"
      },
      {
        "label": "Explore DAX measures",
        "type": "github",
        "url": "https://github.com/mostafaelramady05/Supply-Chain-MRP-Analytics/tree/main/DAX_Measures"
      }
    ]
  },
  {
    "slug": "inventory-movement-aging",
    "title": "Inventory movement & aging",
    "shortTitle": "Inventory Insights",
    "category": "Analytics",
    "badge": "Client project",
    "featured": true,
    "displayOrder": 1,
    "summary": "The report flags 191 slow-moving items and lets buyers check stock levels and value before reordering.",
    "problem": "A stock balance alone cannot tell a buyer when an item last moved or whether another order makes sense.",
    "businessContext": "For a second Fortune Capital project, I built two report pages to connect movement history with current balances.",
    "built": [
      "Built an overview of item count, consumption value, and stock on hand.",
      "Visualized inbound and outbound inventory movements.",
      "Added inventory aging, movement categories, and availability views.",
      "Built a searchable balance page with quantities, prices, and stock values."
    ],
    "workflow": [
      "Inventory data",
      "Data preparation",
      "Power BI model",
      "Movement & aging analysis",
      "Item balance review"
    ],
    "tools": [
      "Power BI",
      "Power Query",
      "DAX",
      "Excel"
    ],
    "value": "Of the 298 items classified by movement, 191 fall in the low category. Buyers can review these first and look up quantity, price and stock value by item code before placing another order.",
    "images": [
      {
        "src": "/Slow-Moving.png",
        "width": 1385,
        "height": 729,
        "alt": "Inventory movement, aging, and availability dashboard",
        "caption": "The movement categories cover 298 of the 300 items shown. The age bands total 297. These views have different counts, so the preview uses only the classified movement records."
      },
      {
        "src": "/jeddah-childcare.png",
        "width": 1440,
        "height": 758,
        "alt": "Searchable inventory balance report by item",
        "caption": "The balance page shows the unit of measure, quantity, unit price and total stock value for each item."
      }
    ],
    "links": [
      {
        "label": "Open in Power BI",
        "type": "live",
        "url": "https://app.powerbi.com/view?r=eyJrIjoiZWNiZWY4MmYtYzI1Yi00MGUyLWJkZTAtNjY4NmNiZjAxYzEyIiwidCI6IjJiYjZlNWJjLWMxMDktNDdmYi05NDMzLWMxYzZmNGZhMzNmZiIsImMiOjl9"
      }
    ]
  },
  {
    "slug": "saudi-childcare-performance",
    "title": "Childcare center performance",
    "shortTitle": "Childcare center performance",
    "category": "Analytics",
    "badge": "Client project",
    "featured": true,
    "displayOrder": 3,
    "summary": "I brought attendance, revenue and expenses together for a childcare center in Jeddah to compare daily demand and monthly profit.",
    "problem": "Which days bring in the most revenue, and how does attendance change across the year?",
    "businessContext": "I built this freelance Power BI report for a childcare center in Jeddah, Saudi Arabia, using data from Daftra and Excel.",
    "built": [
      "Prepared and modeled financial and operating data.",
      "Built revenue, expense, profit, and average revenue per child views.",
      "Added monthly attendance, active customers, and revenue by day of week.",
      "Included age-group revenue and customer mix views for management review."
    ],
    "workflow": [
      "ERP / Excel data",
      "Data preparation",
      "Power BI model",
      "Business KPIs",
      "Management review"
    ],
    "tools": [
      "Power BI",
      "Excel",
      "Daftra ERP",
      "Data modeling"
    ],
    "value": "The center can compare daily revenue patterns and customer groups. Friday has the highest average revenue in the displayed view. A margin comparison needs complete expense records for both periods.",
    "images": [
      {
        "src": "/inventory-balance.png",
        "width": 1377,
        "height": 754,
        "alt": "Childcare center overview with profit, attendance, and daily revenue",
        "caption": "The report groups average daily revenue by weekday. The preview rounds the amounts to the nearest Saudi riyal."
      },
      {
        "src": "/childcare-revenue.png",
        "width": 1362,
        "height": 759,
        "alt": "Childcare center revenue and expenses analysis by month and age group",
        "caption": "Revenue extends to December 2025, while the expense chart ends in September. Check expense coverage before interpreting later margins."
      }
    ],
    "links": [
      {
        "label": "Open in Power BI",
        "type": "live",
        "url": "https://app.powerbi.com/view?r=eyJrIjoiNTg2OTY0NjMtNGU5MC00ZGM5LWE5MTktM2VhZGM2YmU2ZjgwIiwidCI6IjJiYjZlNWJjLWMxMDktNDdmYi05NDMzLWMxYzZmNGZhMzNmZiIsImMiOjl9"
      },
      {
        "label": "Read project post",
        "type": "linkedin",
        "url": "https://www.linkedin.com/posts/mostafa-mohamed-2749b42a4_my-first-freelance-milestone-im-happy-ugcPost-7429094116354998272-0K0J/"
      }
    ]
  },
  {
    "slug": "purchase-invoice-automation",
    "images": [
      {
        "src": "/invoice-workflow.svg",
        "alt": "Simplified invoice automation workflow with validation, ERP posting, verification, and human review",
        "caption": "Simplified overview of the operational workflow."
      }
    ],
    "title": "Purchase invoice automation",
    "shortTitle": "Purchase Invoice Automation",
    "category": "Automation",
    "badge": "Accounting workflow",
    "featured": false,
    "summary": "I built an n8n workflow for my accounting work that checks purchase invoices, records them in Daftra and sends uncertain supplier matches for review.",
    "problem": "Before recording a purchase invoice, I need to check who issued it, who it was billed to and whether it has already been posted.",
    "businessContext": "I used n8n to connect those checks to Daftra. When the supplier match is unclear, the workflow keeps the original invoice for review.",
    "built": [
      "Built document upload, classification, and structured extraction.",
      "Added buyer, duplicate, supplier, and required-field checks.",
      "Connected accounting paths to Daftra posting and document attachments.",
      "Added save verification, review states, and activity tracking."
    ],
    "workflow": [
      "Purchase invoice",
      "OCR / AI extraction",
      "Structured fields",
      "Validation",
      "Accounting workflow"
    ],
    "tools": [
      "n8n",
      "Daftra ERP",
      "OCR",
      "AI-assisted extraction",
      "APIs"
    ],
    "value": "When the supplier is unclear, the workflow preserves the document and records a reason for review. An unconfirmed supplier payment is flagged for reconciliation before another posting is attempted.",
    "links": [
      {
        "label": "Explore the workflow map",
        "url": "https://mostafaelramady05.github.io/AI-Assisted-Purchase-Invoice-Automation/workflow-viewer.html",
        "type": "live"
      },
      {
        "label": "Read the LinkedIn post",
        "url": "https://lnkd.in/p/eu-U3bDK",
        "type": "linkedin"
      },
      {
        "label": "View on GitHub",
        "url": "https://github.com/mostafaelramady05/AI-Assisted-Purchase-Invoice-Automation",
        "type": "github"
      },
      {
        "label": "Read example cases",
        "type": "github",
        "url": "https://github.com/mostafaelramady05/AI-Assisted-Purchase-Invoice-Automation/blob/main/sample-case.md"
      }
    ]
  },
  {
    "slug": "html-to-sql-automation",
    "title": "From HTML to SQL",
    "shortTitle": "From HTML to SQL",
    "category": "Data Workflow",
    "badge": "Accounting workflow",
    "featured": false,
    "summary": "I built an n8n workflow that turns six types of static Arabic HTML reports into rows I can query in Microsoft SQL Server.",
    "problem": "The last three lines on page 76 add up to 521.00. The invoice continues on page 77.",
    "businessContext": "The next file starts with a line worth −650.00. To get the right total, I needed to bring both pages together, keep the negative signs and group the rows by invoice number.",
    "built": [
      "I set n8n to check a Google Drive folder for new reports every three minutes. A code in each filename selects the right JavaScript parser.",
      "I decoded the Arabic text using Windows-1256 and wrote separate rules for each layout. For example, the purchases parser reads the order details from the header and attaches them to each item.",
      "I mapped each report to its own SQL Server table and grouped the inserts into batches of up to 50 rows."
    ],
    "workflow": [
      "Google Drive",
      "Filename routing",
      "HTML parsing",
      "Data cleaning",
      "SQL Server"
    ],
    "tools": ["n8n", "Google Drive", "JavaScript", "Microsoft SQL Server"],
    "value": "I can now group purchases by order, compare stock across sizes and include negative sales lines in a net sales total without reopening the HTML reports.",
    "links": [
      {
        "label": "Explore the workflow map",
        "url": reportMapPath,
        "type": "live"
      }
    ]
  },
  {
    "slug": "pnl-analyzer",
    "title": "Profit and loss analysis",
    "shortTitle": "Profit and loss analysis",
    "category": "Analytics",
    "badge": "Personal project",
    "featured": false,
    "summary": "Why did operating income fall 42% when revenue fell 15%? I traced the January-to-February change through the income statement.",
    "problem": "How much revenue remains after direct costs, and how do operating expenses change that result?",
    "businessContext": "I built a Power BI income statement to compare results month by month and a separate simulator to test pricing and cost assumptions.",
    "built": [
      "Organized revenue, cost of sales and operating expenses into an income statement.",
      "Used DAX to compare each line with revenue and with the previous month.",
      "Added a waterfall chart to show how each month contributes to operating income.",
      "Created a simulator with controls for unit price, quantity, cost and operating expenses."
    ],
    "workflow": [
      "Financial data",
      "Excel preparation",
      "Power BI model",
      "P&L review"
    ],
    "tools": [
      "Power BI",
      "DAX",
      "Excel",
      "Financial reporting"
    ],
    "value": "From January to February, revenue fell 15% while operating income fell 42%. Gross margin stayed close to 41–42%, but operating expenses rose from $70,138 to $111,037. That makes the expense increase worth investigating alongside the sales decline.",
    "images": [
      {
        "src": "/pnl.png",
        "width": 1143,
        "height": 655,
        "alt": "Profit and loss Power BI analyzer",
        "caption": "Dividing gross profit by revenue gives a gross margin of 41.5% for the displayed totals. The table rounds that to 42%."
      },
      {
        "src": "/pnl-income-statement.png",
        "width": 1280,
        "height": 719,
        "alt": "Monthly income statement with operating income of $191,136 in January and $109,913 in February",
        "caption": "The January and February columns show where the drop in operating income came from. Read down each column from revenue to cost of sales and operating expenses."
      },
      {
        "src": "/pnl-scenario.png",
        "width": 1116,
        "height": 630,
        "alt": "Power BI profit and loss simulator with inputs for unit price, quantity, cost and expenses",
        "caption": "This hypothetical scenario raises unit price by 55% and reduces quantity by 35%. The figures at the top show simulated changes and should be read separately from the recorded results."
      }
    ],
    "links": [
      {
        "label": "Read project post",
        "type": "linkedin",
        "url": "https://www.linkedin.com/posts/mostafa-mohamed-2749b42a4_powerbi-financialmodeling-businessintelligence-ugcPost-7314747842475008000-dKi9/"
      },
      {
        "label": "View on GitHub",
        "type": "github",
        "url": "https://github.com/mostafaelramady05/Profit-and-Loss-Analyzer"
      }
    ]
  },
  {
    "slug": "salla-call-center",
    "title": "Call center performance",
    "shortTitle": "Call center performance",
    "category": "Analytics",
    "badge": "Personal project",
    "featured": false,
    "summary": "Compare incoming calls with forecasts and see when the support team is busiest.",
    "problem": "How does call demand vary by weekday, and where does actual traffic differ from the forecast?",
    "businessContext": "A portfolio analytics project centered on e-commerce customer-support operations.",
    "built": [
      "Modeled support data for KPI reporting.",
      "Built trend and agent-performance views.",
      "Added interactive filtering for recurring analysis."
    ],
    "workflow": [
      "Support data",
      "Power Query",
      "Power BI model",
      "KPI dashboard"
    ],
    "tools": [
      "Power BI",
      "Power Query",
      "Excel",
      "DAX"
    ],
    "value": "In this view Thursday has the most incoming calls. That gives a team lead a starting point for reviewing shift coverage alongside response times.",
    "images": [
      {
        "src": "/salla.png",
        "width": 1158,
        "height": 662,
        "alt": "Power BI call center performance dashboard",
        "caption": "Compare the offered and forecast call volumes by project. The bottom chart groups calls by project."
      }
    ],
    "links": [
      {
        "label": "Open in Power BI",
        "type": "live",
        "url": "https://app.powerbi.com/view?r=eyJrIjoiMTk3YzA4NjktMjI3YS00YTk1LTkwYzYtM2EwNTMwMTI0MjgwIiwidCI6IjJiYjZlNWJjLWMxMDktNDdmYi05NDMzLWMxYzZmNGZhMzNmZiIsImMiOjl9"
      },
      {
        "label": "Read project post",
        "type": "linkedin",
        "url": "https://www.linkedin.com/posts/mostafa-mohamed-2749b42a4_dax-powerbi-customerservice-ugcPost-7395590204092383232-YqCj/"
      }
    ]
  },
  {
    "slug": "wuzzuf-job-market",
    "title": "Wuzzuf job market analysis",
    "shortTitle": "Wuzzuf job market analysis",
    "category": "Data Workflow",
    "badge": "Personal project",
    "featured": false,
    "summary": "Explore skills and locations in 306 Wuzzuf postings from October to December 2025.",
    "problem": "How can someone compare skills and locations across hundreds of job listings without opening each one?",
    "businessContext": "A practice project combining web extraction, data preparation, and BI reporting.",
    "built": [
      "Collected job listings with Python and BeautifulSoup.",
      "Cleaned fields in Excel with Power Query and set up a repeatable refresh.",
      "Built Power BI views for requirements, locations and employment types."
    ],
    "workflow": [
      "Job listings",
      "Web scraping",
      "Data cleaning",
      "Power BI analysis"
    ],
    "tools": [
      "Python",
      "BeautifulSoup",
      "Excel",
      "Power Query",
      "Power BI"
    ],
    "value": "The sample averaged 102 listings per month. Work arrangement is shown for 162 listings, so its percentages apply to that subset. The sample describes the collected postings.",
    "images": [
      {
        "src": "/wuzzuf.png",
        "width": 819,
        "height": 460,
        "alt": "Wuzzuf job market Power BI dashboard",
        "caption": "On-site, remote and hybrid counts sum to 162. Employer names marked Confidential represent undisclosed employers."
      }
    ],
    "links": [
      {
        "label": "Open in Power BI",
        "type": "live",
        "url": "https://app.powerbi.com/view?r=eyJrIjoiNmRhOWUyYmItMDA1Ni00MDQ3LWFlZGUtYjY4MTExODdkNjEzIiwidCI6IjJiYjZlNWJjLWMxMDktNDdmYi05NDMzLWMxYzZmNGZhMzNmZiIsImMiOjl9"
      },
      {
        "label": "View on GitHub",
        "type": "github",
        "url": "https://github.com/mostafaelramady05/Wuzzuf-Jobs-Analysis"
      },
      {
        "label": "Read project post",
        "type": "linkedin",
        "url": "https://www.linkedin.com/posts/mostafa-mohamed-2749b42a4_web-scraping-presentation-ugcPost-7405774835525689344-RpVd/"
      }
    ]
  },
  {
    "slug": "fleet-management",
    "title": "Fleet revenue and costs",
    "shortTitle": "Fleet revenue and costs",
    "category": "Analytics",
    "badge": "Personal project",
    "featured": false,
    "summary": "Compare freight revenue and vehicle costs, then explore changes in fuel prices.",
    "problem": "Which vehicles generate revenue, and how sensitive is their cost per kilometer to a change in fuel prices?",
    "businessContext": "A practice BI project focused on operational reporting for logistics.",
    "built": [
      "Modeled logistics data for KPI reporting.",
      "Built revenue and freight trend views.",
      "Added vehicle and cost analysis pages.",
      "Added what-if scenarios for fuel and maintenance costs."
    ],
    "workflow": [
      "Logistics data",
      "Modeling",
      "Power BI",
      "Operational review"
    ],
    "tools": [
      "Power BI",
      "SQL",
      "Excel",
      "Data modeling"
    ],
    "value": "A fleet manager can compare operating costs by vehicle and test fuel or maintenance assumptions separately from recorded figures.",
    "images": [
      {
        "src": "/fleet.png",
        "width": 1132,
        "height": 643,
        "alt": "Fleet and freight revenue Power BI dashboard",
        "caption": "Freight revenue covers 2018 and part of 2019. Compare the same months in each year when checking trends."
      }
    ],
    "links": [
      {
        "label": "Open in Power BI",
        "type": "live",
        "url": "https://app.powerbi.com/view?r=eyJrIjoiMDRiZjEyNzktNzlmOC00MWEyLThkM2EtOGY4YTFkM2RkOWVhIiwidCI6IjJiYjZlNWJjLWMxMDktNDdmYi05NDMzLWMxYzZmNGZhMzNmZiIsImMiOjl9"
      },
      {
        "label": "Read project post",
        "type": "linkedin",
        "url": "https://www.linkedin.com/posts/mostafa-mohamed-2749b42a4_dataanalysis-powerbi-logistics-ugcPost-7316913400729509889-tmIf/"
      },
      {
        "label": "View on GitHub",
        "type": "github",
        "url": "https://github.com/mostafaelramady05/Fleet-Management"
      }
    ]
  },
  {
    "slug": "venus-care",
    "title": "Venus Care salon performance",
    "shortTitle": "Venus Care salon performance",
    "category": "Analytics",
    "badge": "Client project",
    "featured": true,
    "displayOrder": 4,
    "summary": "I built a Power BI report for the owner of Venus Care to see which days drew the most bookings and whether revenue covered the salon’s expenses.",
    "problem": "Which days are busiest, and where is the salon spending more than it earns?",
    "businessContext": "I worked with the salon owner to bring bookings, client visits, monthly revenue and expenses into one view.",
    "built": [
      "Grouped bookings by weekday and tracked repeat client visits.",
      "Compared monthly revenue with expenses and net profit or loss.",
      "Broke expenses down by category, including materials and salaries."
    ],
    "workflow": [
      "Business data",
      "Preparation",
      "Power BI model",
      "Operations dashboard"
    ],
    "tools": [
      "Power BI",
      "Excel",
      "DAX",
      "Data modeling"
    ],
    "value": "For the period shown, revenue was 18,134 and expenses were 49,121, a loss of 30,987. Materials and salaries were the two largest expenses. Wednesday was the busiest day with 14 bookings.",
    "images": [
      {
        "src": "/Venus-Care.png",
        "width": 1043,
        "height": 584,
        "alt": "Beauty salon Power BI performance dashboard",
        "caption": "The displayed period runs from August 2025 through January 2026. Use the expense breakdown to investigate the loss."
      }
    ]
  }
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity));
export const moreProjects = projects.filter((project) => !project.featured);
export const getProjectBySlug = (slug?: string) => projects.find((project) => project.slug === slug);
