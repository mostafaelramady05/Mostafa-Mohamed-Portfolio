import { useState } from "react";

const movements = [
  { label: "Low", count: 191 },
  { label: "Moderate", count: 52 },
  { label: "High", count: 55 },
];

// Values as displayed in the supplied overview, ordered by the local work week.
const dailyRevenue = [
  ["Sun", 2399.9], ["Mon", 2779], ["Tue", 1676.7], ["Wed", 2345],
  ["Thu", 3464.7], ["Fri", 3837.4], ["Sat", 1538],
] as const;

function MaterialPreview({ interactive }: { interactive: boolean }) {
  const [stock, setStock] = useState(80);
  const demand = 90;
  const buffer = 10;
  const target = demand + buffer;
  const gap = target - stock;
  const limit = 150;
  return (
    <div className="preview materials">
      <div className="preview-label">Material planning <span>Example</span></div>
      <p className="preview-title" aria-live={interactive ? "polite" : "off"}>
        {gap === 0 ? "Target met" : `${Math.abs(gap)} kg ${gap > 0 ? "short" : "surplus"}`}
      </p>
      <div className="stock-track" aria-hidden="true">
        <div style={{ width: stock / limit * 100 + "%" }} />
        <i style={{ left: target / limit * 100 + "%" }} />
      </div>
      <div className="preview-key">
        <span>On hand <b>{stock} kg</b></span><span>Target <b>{target} kg</b></span>
      </div>
      {interactive && (
        <div className="mt-7">
          <label className="flex flex-wrap justify-between gap-2 text-sm font-semibold" htmlFor="stock">
            Adjust stock on hand <span>{stock} kg</span>
          </label>
          <input id="stock" type="range" className="h-11 w-full cursor-pointer accent-emerald-300"
            min="0" max={limit} step="1" value={stock} aria-valuetext={stock + " kilograms"}
            onChange={(event) => setStock(event.currentTarget.valueAsNumber)} />
          <p className="text-sm leading-relaxed">
            The target includes {demand} kg of demand and {buffer} kg of safety stock.
            You need to buy <strong>{Math.max(0, gap)} kg</strong> in this example.
          </p>
        </div>
      )}
    </div>
  );
}

export default function ProjectPreview({ slug, interactive = false }: { slug: string; interactive?: boolean }) {
  if (slug === "manufacturing-mrp-inventory") return <MaterialPreview interactive={interactive} />;

  if (slug === "inventory-movement-aging") {
    const classified = movements.reduce((sum, item) => sum + item.count, 0);
    return (
      <div className="preview movement">
        <div className="preview-label">Stock movement <span>{classified} classified</span></div>
        <p className="preview-title">{Math.round(100 * movements[0].count / classified)}% move slowly</p>
        <div className="grid gap-2">
          {movements.map(({ label, count }) => (
            <div className="movement-row" key={label}>
              {label}<span aria-hidden="true" style={{ width: count / movements[0].count * 100 + "%" }} /><b>{count}</b>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "saudi-childcare-performance") {
    const peak = Math.max(...dailyRevenue.map(([, value]) => value));
    return (
      <div className="preview revenue">
        <div className="preview-label">Avg. daily revenue <span>SAR</span></div>
        <p className="preview-title">Friday leads</p>
        <div className="grid grid-cols-7 items-end gap-0.5">
          {dailyRevenue.map(([day, value]) => (
            <div key={day} className="text-center">
              <b className="font-semibold tracking-[-.015em] proportional-nums">{Math.round(value).toLocaleString("en-US")}</b>
              <div className={value === peak ? "peak" : ""} style={{ height: value / peak * 3.1 + "em" }} />
              {day}
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
}
