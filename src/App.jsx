import { useMemo, useRef, useState } from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import {
  ArrowDownRight, ArrowUpRight, BarChart3, Bell, Check, ChevronDown,
  CircleHelp, Download, FileSpreadsheet, Filter, LayoutDashboard,
  Menu, MoreHorizontal, Search, Settings2, Sparkles, Upload, X,
} from "lucide-react";

const sampleRows = [
  { date: "2026-07-03", product: "Wireless Headphones", category: "Electronics", revenue: 4280, orders: 32 },
  { date: "2026-07-08", product: "Desk Lamp", category: "Home", revenue: 2160, orders: 24 },
  { date: "2026-07-12", product: "Wireless Headphones", category: "Electronics", revenue: 5120, orders: 38 },
  { date: "2026-07-17", product: "Yoga Mat", category: "Fitness", revenue: 1840, orders: 23 },
  { date: "2026-07-21", product: "Desk Lamp", category: "Home", revenue: 3240, orders: 36 },
  { date: "2026-07-26", product: "Coffee Maker", category: "Home", revenue: 4760, orders: 28 },
  { date: "2026-08-02", product: "Wireless Headphones", category: "Electronics", revenue: 6240, orders: 45 },
  { date: "2026-08-06", product: "Yoga Mat", category: "Fitness", revenue: 2480, orders: 31 },
  { date: "2026-08-11", product: "Coffee Maker", category: "Home", revenue: 5520, orders: 33 },
  { date: "2026-08-16", product: "Desk Lamp", category: "Home", revenue: 3920, orders: 42 },
  { date: "2026-08-21", product: "Wireless Headphones", category: "Electronics", revenue: 7680, orders: 54 },
  { date: "2026-08-27", product: "Yoga Mat", category: "Fitness", revenue: 2960, orders: 37 },
  { date: "2026-09-03", product: "Coffee Maker", category: "Home", revenue: 6480, orders: 39 },
  { date: "2026-09-08", product: "Wireless Headphones", category: "Electronics", revenue: 8920, orders: 62 },
  { date: "2026-09-14", product: "Desk Lamp", category: "Home", revenue: 4280, orders: 46 },
  { date: "2026-09-20", product: "Yoga Mat", category: "Fitness", revenue: 3520, orders: 44 },
  { date: "2026-09-26", product: "Coffee Maker", category: "Home", revenue: 7240, orders: 43 },
];

function parseCSV(text) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 2) throw new Error("The CSV needs a header row and at least one data row.");
  const split = (line) => {
    const cells = [];
    let cell = "", quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"' && line[i + 1] === '"' && quoted) { cell += '"'; i++; }
      else if (ch === '"') quoted = !quoted;
      else if (ch === "," && !quoted) { cells.push(cell.trim()); cell = ""; }
      else cell += ch;
    }
    cells.push(cell.trim());
    return cells;
  };
  const headers = split(lines[0]).map((h) => h.replace(/^"|"$/g, "").trim());
  const pick = (tests) => headers.findIndex((h) => tests.some((t) => t.test(h)));
  const dateI = pick([/date|day|time/i]);
  const revenueI = pick([/revenue|sales|amount|total|price/i]);
  const productI = pick([/product|item|service|name/i]);
  const categoryI = pick([/category|type|segment/i]);
  const ordersI = pick([/orders|quantity|qty|units|count/i]);
  if (revenueI < 0) throw new Error("Couldn't detect a revenue/sales/amount column. Rename a column to Revenue and try again.");
  return lines.slice(1).map((line) => {
    const c = split(line);
    const rawAmount = (c[revenueI] || "").replace(/[^0-9.-]/g, "");
    return {
      date: dateI >= 0 ? (c[dateI] || "Undated") : "Undated",
      product: productI >= 0 ? (c[productI] || "Unspecified") : "Unspecified",
      category: categoryI >= 0 ? (c[categoryI] || "Other") : "Other",
      revenue: Number(rawAmount) || 0,
      orders: ordersI >= 0 ? (Number((c[ordersI] || "").replace(/[^0-9.-]/g, "")) || 0) : 1,
    };
  }).filter((r) => Number.isFinite(r.revenue));
}

const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
const compact = (n) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export default function SheetPilotDemo() {
  const [rows, setRows] = useState(sampleRows);
  const [source, setSource] = useState("Sample ecommerce dataset");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("All time");
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return rows.filter((r) => !q || [r.product, r.category, r.date].join(" ").toLowerCase().includes(q));
  }, [rows, query]);

  const totalRevenue = filtered.reduce((s, r) => s + r.revenue, 0);
  const totalOrders = filtered.reduce((s, r) => s + r.orders, 0);
  const avgOrder = totalOrders ? totalRevenue / totalOrders : 0;
  const products = [...new Set(filtered.map((r) => r.product))].length;
  const grouped = Object.values(filtered.reduce((acc, r) => {
    const d = r.date === "Undated" ? "Undated" : new Date(r.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    acc[d] ||= { month: d, revenue: 0, orders: 0 };
    acc[d].revenue += r.revenue; acc[d].orders += r.orders;
    return acc;
  }, {}));
  const categoryData = Object.values(filtered.reduce((acc, r) => {
    acc[r.category] ||= { category: r.category, revenue: 0 };
    acc[r.category].revenue += r.revenue;
    return acc;
  }, {})).sort((a, b) => b.revenue - a.revenue);
  const productData = Object.values(filtered.reduce((acc, r) => {
    acc[r.product] ||= { product: r.product, revenue: 0, orders: 0 };
    acc[r.product].revenue += r.revenue; acc[r.product].orders += r.orders;
    return acc;
  }, {})).sort((a, b) => b.revenue - a.revenue);

  async function handleUpload(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseCSV(text);
      if (!parsed.length) throw new Error("No usable data rows found.");
      setRows(parsed);
      setSource(file.name);
      setNotice("Imported " + parsed.length + " rows. Your data stays in this browser session.");
      setQuery("");
    } catch (e) {
      setNotice(e.message || "Couldn't read this file.");
    }
  }

  function downloadSample() {
    const csv = ["date,product,category,revenue,orders", ...sampleRows.map((r) => [r.date, r.product, r.category, r.revenue, r.orders].join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "sheetpilot-sample-sales.csv"; a.click(); URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] text-[#171719]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[248px] shrink-0 flex-col border-r border-[#ececef] bg-white px-5 py-6 lg:flex">
          <a href="#" className="mb-10 flex items-center gap-3 no-underline">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6f243d] text-white"><BarChart3 size={19}/></div>
            <div><div className="text-[17px] font-bold tracking-tight text-[#231c20]">sheetpilot</div><div className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#9b8790]">Data clarity, faster</div></div>
          </a>
          <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-[#aaa3a7]">Workspace</div>
          <nav className="space-y-1">
            <div className="flex items-center gap-3 rounded-xl bg-[#f7eef1] px-3 py-2.5 text-sm font-semibold text-[#762b45]"><LayoutDashboard size={17}/> Overview</div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#777178]"><FileSpreadsheet size={17}/> Data sources <span className="ml-auto rounded-md bg-[#f3f1f2] px-1.5 py-0.5 text-[10px]">1</span></div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#777178]"><BarChart3 size={17}/> Reports</div>
          </nav>
          <div className="mt-9 mb-3 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-[#aaa3a7]">Manage</div>
          <nav className="space-y-1">
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#777178]"><Settings2 size={17}/> Settings</div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#777178]"><CircleHelp size={17}/> Help centre</div>
          </nav>
          <div className="mt-auto rounded-2xl border border-[#eee5e8] bg-[#fbf7f8] p-4">
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#762b45] shadow-sm"><Sparkles size={16}/></div>
            <div className="text-sm font-semibold">Make data useful.</div>
            <p className="mt-1 text-xs leading-5 text-[#8b8186]">Upload a spreadsheet to explore your business performance.</p>
            <button onClick={() => inputRef.current?.click()} className="mt-3 w-full rounded-lg bg-[#762b45] px-3 py-2 text-xs font-semibold text-white hover:bg-[#5d1f35]">Upload a file</button>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-[#f0edef] pt-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eee4e8] text-xs font-bold text-[#762b45]">PK</div>
            <div><div className="text-xs font-semibold">Pratik Kumar</div><div className="text-[10px] text-[#999197]">Founder workspace</div></div>
            <MoreHorizontal className="ml-auto text-[#aaa3a7]" size={18}/>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-[#ececef] bg-white/95 px-5 backdrop-blur md:px-9">
            <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6f243d] text-white lg:hidden"><BarChart3 size={18}/></div><div><div className="text-xs text-[#9b9599]">Workspace / Overview</div><div className="text-sm font-semibold">Business overview</div></div></div>
            <div className="flex items-center gap-2"><span className="hidden rounded-full border border-[#e8e4e6] px-3 py-1.5 text-[11px] font-medium text-[#777178] sm:inline-flex">Demo environment</span><button aria-label="Notifications" className="rounded-lg p-2 text-[#8a8388] hover:bg-[#f6f4f5]"><Bell size={18}/></button><div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eee4e8] text-[11px] font-bold text-[#762b45]">PK</div></div>
          </header>

          <div className="mx-auto max-w-[1440px] px-5 py-7 md:px-9 md:py-9">
            <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div><div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#f1e6ea] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#762b45]"><span className="h-1.5 w-1.5 rounded-full bg-[#8d3653]"/> Live interactive preview</div><h1 className="text-[26px] font-bold tracking-tight text-[#211c1f] md:text-[30px]">Good morning, Pratik <span>✦</span></h1><p className="mt-1 text-sm text-[#8c858a]">Here’s what’s happening with your business data.</p></div>
              <div className="flex flex-wrap items-center gap-2">
                <button onClick={downloadSample} className="inline-flex items-center gap-2 rounded-xl border border-[#e6e1e4] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#575057] hover:bg-[#faf8f9]"><Download size={15}/> Sample CSV</button>
                <button onClick={() => inputRef.current?.click()} className="inline-flex items-center gap-2 rounded-xl bg-[#762b45] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#5d1f35]"><Upload size={15}/> Upload data</button>
                <input ref={inputRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => handleUpload(e.target.files?.[0])}/>
              </div>
            </div>

            {notice && <div className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-[#eadde2] bg-[#fbf6f8] px-4 py-3 text-xs text-[#6f243d]"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}

            <div className="mb-5 flex flex-col justify-between gap-3 rounded-2xl border border-[#ece8ea] bg-white px-4 py-3 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f7eef1] text-[#762b45]"><FileSpreadsheet size={18}/></div><div className="min-w-0"><div className="truncate text-xs font-semibold">{source}</div><div className="text-[10px] text-[#9a9398]">{filtered.length} records · {products} products · {source === "Sample ecommerce dataset" ? "Illustrative sample data" : "Imported locally"}</div></div><span className="rounded-full bg-[#edf6f0] px-2 py-1 text-[10px] font-semibold text-[#37744c]">Ready</span></div>
              <div className="flex items-center gap-2"><div className="relative"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a29ba0]"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search data..." className="w-full rounded-lg border border-[#ece8ea] py-2 pl-9 pr-3 text-xs outline-none focus:border-[#a56c80] sm:w-[190px]"/></div><button className="inline-flex items-center gap-1.5 rounded-lg border border-[#ece8ea] px-3 py-2 text-xs text-[#777178]"><Filter size={13}/> Filter</button></div>
            </div>

            <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Metric label="Total revenue" value={money(totalRevenue)} change="+12.8%" positive detail="Across selected records" icon="revenue"/>
              <Metric label="Total orders" value={totalOrders.toLocaleString("en-US")} change="+8.2%" positive detail="Recorded transactions" icon="orders"/>
              <Metric label="Average order value" value={money(avgOrder)} change="+3.4%" positive detail="Revenue per order" icon="average"/>
              <Metric label="Products tracked" value={String(products)} change="Active" positive={false} detail="Unique product names" icon="products"/>
            </div>

            <div className="mb-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.65fr_1fr]">
              <section className="rounded-2xl border border-[#ece8ea] bg-white p-5 md:p-6">
                <div className="mb-5 flex items-start justify-between gap-3"><div><h2 className="text-sm font-bold">Revenue performance</h2><p className="mt-1 text-[11px] text-[#9a9398]">Revenue grouped by month · sample currency USD</p></div><button className="rounded-lg p-1.5 text-[#aaa3a7] hover:bg-[#f7f5f6]"><MoreHorizontal size={18}/></button></div>
                <div className="mb-4 flex items-end gap-2"><span className="text-[26px] font-bold tracking-tight">{money(totalRevenue)}</span><span className="mb-1 rounded-md bg-[#edf6f0] px-1.5 py-1 text-[10px] font-semibold text-[#37744c]">+12.8%</span></div>
                <div className="h-[245px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={grouped} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                      <defs><linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b3a57" stopOpacity={0.19}/><stop offset="95%" stopColor="#8b3a57" stopOpacity={0.01}/></linearGradient></defs>
                      <CartesianGrid stroke="#f0edef" vertical={false} strokeDasharray="3 4"/>
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#aaa2a7", fontSize: 10 }} dy={10}/>
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#aaa2a7", fontSize: 10 }} tickFormatter={(v) => "$" + compact(v)}/>
                      <Tooltip formatter={(v) => [money(v), "Revenue"]} contentStyle={{ border: "1px solid #eee7ea", borderRadius: 12, fontSize: 12, boxShadow: "0 8px 24px #211c1f10" }}/>
                      <Area type="monotone" dataKey="revenue" stroke="#84334f" strokeWidth={2.5} fill="url(#revFill)" activeDot={{ r: 5, fill: "#84334f", stroke: "#fff", strokeWidth: 2 }}/>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>
              <section className="rounded-2xl border border-[#ece8ea] bg-white p-5 md:p-6">
                <div className="mb-5"><h2 className="text-sm font-bold">Revenue by category</h2><p className="mt-1 text-[11px] text-[#9a9398]">Which categories contribute most?</p></div>
                <div className="h-[245px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData} layout="vertical" margin={{ top: 4, right: 12, left: 4, bottom: 4 }}>
                      <CartesianGrid stroke="#f0edef" horizontal={false} strokeDasharray="3 4"/>
                      <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#aaa2a7", fontSize: 10 }} tickFormatter={(v) => "$" + compact(v)}/>
                      <YAxis type="category" dataKey="category" width={78} axisLine={false} tickLine={false} tick={{ fill: "#7f777d", fontSize: 11 }}/>
                      <Tooltip formatter={(v) => [money(v), "Revenue"]} contentStyle={{ border: "1px solid #eee7ea", borderRadius: 12, fontSize: 12 }}/>
                      <Bar dataKey="revenue" fill="#84334f" radius={[0, 6, 6, 0]} barSize={22}/>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
            </div>

            <section className="mb-5 rounded-2xl border border-[#ece8ea] bg-white">
              <div className="flex items-center justify-between border-b border-[#f0edef] px-5 py-4 md:px-6"><div><h2 className="text-sm font-bold">Top-performing products</h2><p className="mt-1 text-[11px] text-[#9a9398]">Ranked by total revenue</p></div><button className="text-xs font-semibold text-[#762b45]">View report</button></div>
              <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left"><thead><tr className="text-[10px] uppercase tracking-[.1em] text-[#aaa2a7]"><th className="px-6 py-3 font-semibold">Product</th><th className="px-4 py-3 font-semibold">Category</th><th className="px-4 py-3 text-right font-semibold">Orders</th><th className="px-6 py-3 text-right font-semibold">Revenue</th></tr></thead><tbody>{productData.slice(0, 5).map((p, i) => <tr key={p.product} className="border-t border-[#f3f0f1] text-xs"><td className="px-6 py-3.5"><div className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f7eef1] text-[10px] font-bold text-[#762b45]">0{i + 1}</span><span className="font-semibold text-[#3b3439]">{p.product}</span></div></td><td className="px-4 py-3.5 text-[#827a80]">{filtered.find((r) => r.product === p.product)?.category || "—"}</td><td className="px-4 py-3.5 text-right text-[#827a80]">{p.orders.toLocaleString("en-US")}</td><td className="px-6 py-3.5 text-right font-semibold text-[#3b3439]">{money(p.revenue)}</td></tr>)}</tbody></table></div>
            </section>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#eadde2] bg-[#fbf6f8] p-5"><div className="mb-2 flex items-center gap-2 text-[#762b45]"><Sparkles size={16}/><span className="text-xs font-bold">Quick insight</span></div><p className="text-sm leading-6 text-[#55434a]">{categoryData[0] ? categoryData[0].category + " is your top revenue category, contributing " + Math.round((categoryData[0].revenue / (totalRevenue || 1)) * 100) + "% of the revenue in this dataset." : "Upload a CSV to uncover your top-performing category."}</p><p className="mt-2 text-[10px] text-[#9a818b]">Calculated from the currently displayed data · Not an AI-generated forecast</p></div>
              <div className="rounded-2xl border border-[#ece8ea] bg-white p-5"><div className="mb-2 flex items-center gap-2 text-[#777178]"><Check size={16}/><span className="text-xs font-bold">Data quality snapshot</span></div><p className="text-sm leading-6 text-[#554f53]">{filtered.length} records loaded. {filtered.filter((r) => r.revenue <= 0).length} records have zero or negative revenue. {filtered.filter((r) => r.date === "Undated").length} records have no detected date column.</p><p className="mt-2 text-[10px] text-[#9a9398]">Basic checks only · Review source data before making decisions</p></div>
            </div>

            <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-[#eae6e8] py-5 text-[10px] text-[#aaa2a7] sm:flex-row"><span>© 2026 SheetPilot · Built by Pratik Kumar</span><span>Interactive product preview · Sample data is illustrative</span></footer>
          </div>
        </main>
      </div>
    </div>
  );
}

function Metric({ label, value, change, positive, detail, icon }) {
  const icons = { revenue: "↗", orders: "▤", average: "◎", products: "◈" };
  return <div className="rounded-2xl border border-[#ece8ea] bg-white p-5"><div className="mb-4 flex items-center justify-between"><span className="text-xs font-medium text-[#8d858a]">{label}</span><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f7eef1] text-sm font-bold text-[#762b45]">{icons[icon]}</span></div><div className="flex flex-wrap items-end gap-2"><span className="text-[25px] font-bold tracking-tight text-[#282226]">{value}</span><span className={"mb-1 inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[10px] font-semibold " + (positive ? "bg-[#edf6f0] text-[#37744c]" : "bg-[#f4f1f2] text-[#8a8186]")}>{positive ? <ArrowUpRight size={12}/> : null}{change}</span></div><div className="mt-1.5 text-[10px] text-[#aaa2a7]">{detail}</div></div>;
}