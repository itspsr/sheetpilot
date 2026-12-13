const sampleRows = [
  {
    date: "2026-07-03",
    product: "Wireless Headphones",
    category: "Electronics",
    revenue: 4280,
    orders: 32,
  },
  {
    date: "2026-07-08",
    product: "Desk Lamp",
    category: "Home",
    revenue: 2160,
    orders: 24,
  },
  {
    date: "2026-07-12",
    product: "Wireless Headphones",
    category: "Electronics",
    revenue: 5120,
    orders: 38,
  },
  {
    date: "2026-07-17",
    product: "Yoga Mat",
    category: "Fitness",
    revenue: 1840,
    orders: 23,
  },
  {
    date: "2026-07-21",
    product: "Desk Lamp",
    category: "Home",
    revenue: 3240,
    orders: 36,
  },
  {
    date: "2026-07-26",
    product: "Coffee Maker",
    category: "Home",
    revenue: 4760,
    orders: 28,
  },
  {
    date: "2026-08-02",
    product: "Wireless Headphones",
    category: "Electronics",
    revenue: 6240,
    orders: 45,
  },
  {
    date: "2026-08-06",
    product: "Yoga Mat",
    category: "Fitness",
    revenue: 2480,
    orders: 31,
  },
  {
    date: "2026-08-11",
    product: "Coffee Maker",
    category: "Home",
    revenue: 5520,
    orders: 33,
  },
  {
    date: "2026-08-16",
    product: "Desk Lamp",
    category: "Home",
    revenue: 3920,
    orders: 42,
  },
  {
    date: "2026-08-21",
    product: "Wireless Headphones",
    category: "Electronics",
    revenue: 7680,
    orders: 54,
  },
  {
    date: "2026-08-27",
    product: "Yoga Mat",
    category: "Fitness",
    revenue: 2960,
    orders: 37,
  },
  {
    date: "2026-09-03",
    product: "Coffee Maker",
    category: "Home",
    revenue: 6480,
    orders: 39,
  },
  {
    date: "2026-09-08",
    product: "Wireless Headphones",
    category: "Electronics",
    revenue: 8920,
    orders: 62,
  },
  {
    date: "2026-09-14",
    product: "Desk Lamp",
    category: "Home",
    revenue: 4280,
    orders: 46,
  },
  {
    date: "2026-09-20",
    product: "Yoga Mat",
    category: "Fitness",
    revenue: 3520,
    orders: 44,
  },
  {
    date: "2026-09-26",
    product: "Coffee Maker",
    category: "Home",
    revenue: 7240,
    orders: 43,
  },
];
import { useState, useMemo, useRef } from "react";
import Papa from "papaparse";
import Plot from "./Plot";
import "@fontsource-variable/manrope";
import { ArrowDown, Github, FolderOpen, LockKeyhole } from "lucide-react";
import {
  Upload,
  Download,
  Heart,
  BookOpen,
  ShieldCheck,
  Printer,
  Rows3,
  Layers,
  Activity,
  Sigma,
} from "lucide-react";
import { csv, prepare, number, series } from "./data";
const sample = {
  sheet: "Sample sales",
  data: [Object.keys(sampleRows[0]), ...sampleRows.map(Object.values)],
};
const btc = "bc1qgragphxhay3882rktetftvtkwejewskmaxtj64";
const fmt = (n) =>
  n == null ? "—" : n.toLocaleString("en-US", { maximumFractionDigits: 2 });
function save(rows, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff", Papa.unparse(rows, { escapeFormulae: true })], {
      type: "text/csv;charset=utf-8",
    }),
  );
  a.download = name + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
export default function App() {
  const [copyStatus, setCopyStatus] = useState("Copy address");
  const [book, set] = useState({
    name: "Sample sales",
    sheets: [sample],
    index: 0,
    model: prepare(sample.data),
  });
  const [error, err] = useState(""),
    [busy, load] = useState(false),
    input = useRef(),
    guide = useRef(),
    support = useRef();
  function open(name, sheets, index) {
    try {
      set({
        id: Date.now(),
        name,
        sheets,
        index,
        model: prepare(sheets[index].data),
      });
      err("");
    } catch (e) {
      err(e.message);
    }
  }
  async function upload(file) {
    if (!file || busy) return;
    document.getElementById("studio").scrollIntoView();
    load(true);
    err("");
    try {
      if (!/\.(csv|tsv|xlsx)$/i.test(file.name) || file.size > 10 * 1024 * 1024)
        throw Error("Choose a CSV, TSV or XLSX up to 10 MB.");
      const sheets = /\.xlsx$/i.test(file.name)
        ? await (await import("read-excel-file/browser")).default(file)
        : [{ sheet: file.name, data: csv(await file.text()) }];
      const index = sheets.findIndex((s) => s.data.length > 1);
      if (index < 0) throw Error("Include headers and at least one data row.");
      open(file.name, sheets, index);
    } catch (e) {
      err(e.message || "Cannot read file. Try exporting as CSV.");
    } finally {
      load(false);
    }
  }
  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        upload(e.dataTransfer.files[0]);
      }}
    >
      <header>
        <nav>
          <strong>
            <img src="./favicon.svg" width="37" alt="" />
            SheetPilot
          </strong>
          <a href="#studio">Dashboard</a>
          <button onClick={() => guide.current.showModal()}>
            <BookOpen />
            Guide
          </button>
          <a href="https://github.com/itspsr/sheetpilot">
            <Github />
            GitHub
          </a>
          <button
            className="donate"
            onClick={() => support.current.showModal()}
          >
            <Heart />
            Donate
          </button>
        </nav>
      </header>
      <div className="sky">
        <svg
          className="waves"
          viewBox="0 0 1440 620"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {[
              ["#ffda9c", "#ffa99a"],
              ["#ff9277", "#f55494"],
              ["#af75fc", "#7255f4"],
              ["#5941db", "#4273f7"],
            ].map(([a, b], i) => (
              <linearGradient key={i} id={"sky" + i}>
                <stop stopColor={a} />
                <stop offset="1" stopColor={b} />
              </linearGradient>
            ))}
          </defs>
          {[
            "M0 175 Q110 160 250 298 T650 390 T1060 335 C1210 300 1270 60 1440 130",
            "M0 255 C180 190 330 460 610 416 S970 377 1100 352 S1340 154 1440 193",
            "M0 310 C230 270 300 471 610 426 S890 300 1120 380 S1340 255 1440 256",
            "M0 388 Q200 340 415 484 T920 427 T1440 345",
          ].map((path, i) => (
            <path key={i} d={path + " V620 H0 Z"} fill={"url(#sky" + i + ")"} />
          ))}
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d="M-30 232 C200 450 330 282 520 460 S1090 569 1470 203"
              transform={"translate(0 " + i * 9 + ")"}
              fill="none"
              stroke="#fff"
              opacity=".25"
            />
          ))}
        </svg>
        <div className="hero">
          <div className="eyebrow">
            <LockKeyhole /> Private by design <em /> Open source
          </div>
          <h1>
            Your spreadsheet,
            <br />
            <i>visualized.</i>
          </h1>
          <p>
            Explore your data with 14 chart styles. <br />
            Your files stay in your browser.
          </p>
          <div className="actions">
            <button
              className="primary"
              disabled={busy}
              onClick={() => input.current.click()}
            >
              <Upload />
              Open spreadsheet
            </button>
            <a href="#studio">
              Explore dashboard <ArrowDown />
            </a>
          </div>
        </div>
      </div>
      <main id="studio">
        <section>
          <div>
            <small>
              <FolderOpen />{" "}
              {book.sheets[0] === sample ? "SAMPLE WORKSPACE" : "WORKSPACE"}
            </small>
            <h2 className="headline">Data overview</h2>
            <span>
              {book.name} · {fmt(book.model.rows.length)} rows ·{" "}
              {book.model.names.length} columns
            </span>
          </div>
          <div className="actions">
            <button onClick={() => open(sample.sheet, [sample], 0)}>
              Try sample
            </button>
            <button
              className="primary"
              disabled={busy}
              onClick={() => input.current.click()}
            >
              <Upload />
              {busy ? "Reading…" : "Upload file"}
            </button>
            <input
              hidden
              type="file"
              accept=".csv,.tsv,.xlsx"
              ref={input}
              onChange={(e) => {
                upload(e.target.files[0]);
                e.target.value = "";
              }}
            />
          </div>
        </section>
        <aside>
          Drop CSV, TSV or Excel (.xlsx) anywhere · 10 MB max · Files stay in
          this tab
        </aside>
        {error && <p role="alert">{error} Previous dashboard retained.</p>}
        {book.sheets.length > 1 && (
          <label>
            Worksheet
            <select
              value={book.index}
              onChange={(e) => open(book.name, book.sheets, +e.target.value)}
            >
              {book.sheets.map((s, i) => (
                <option key={i} value={i}>
                  {s.sheet}
                </option>
              ))}
            </select>
          </label>
        )}
        <Dashboard model={book.model} key={book.id} />
        <div className="learn">
          <h2>Choose the right chart</h2>
          <div>
            <p>
              <b>Trends</b>Try area, line or step for changes over time. Set the
              trend axis to a date column.
            </p>
            <p>
              <b>Composition</b>Compare shares with donut, pie or treemap. The
              group panel shows the top six totals.
            </p>
            <p>
              <b>Relationships</b>Choose two numeric fields for scatter. Use
              histogram to see how often values fall in each range.
            </p>
          </div>
          <a href="https://github.com/itspsr/sheetpilot#installation">
            Installation guide ↗
          </a>{" "}
          ·{" "}
          <a href="./inventory.csv" download>
            Sample CSV ↓
          </a>{" "}
          · <a href="https://github.com/itspsr/sheetpilot/issues">Feedback ↗</a>
        </div>
        <footer>
          SheetPilot · Built by Pratik Kumar{" "}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              support.current.showModal();
            }}
          >
            ♡ Donate Bitcoin
          </a>
        </footer>
      </main>
      <dialog ref={guide}>
        <h2>Install & use</h2>
        <p>
          Use this site directly. For quick access, bookmark it or choose Add to
          Home Screen in your mobile browser where supported.
        </p>
        <ol>
          <li>
            Upload a UTF-8 CSV, TSV or XLSX with headers in the first row.
            Select a worksheet if needed.
          </li>
          <li>
            Choose a metric to sum or count rows. Group by a category and set
            the trend axis. Use YYYY-MM-DD for dates.
          </li>
          <li>
            Select a chart style and color on each panel. Expand the chart or
            download it as PNG.
          </li>
          <li>
            Search any field to update every panel. Inspect column quality and
            sort records by clicking a header.
          </li>
          <li>
            Export the matching rows or print to PDF before closing the tab.
          </li>
        </ol>
        <button onClick={() => save(sample.data, "sample")}>
          Download sample CSV
        </button>
        <p>
          <a href="https://github.com/itspsr/sheetpilot#installation">
            Local installation instructions
          </a>
        </p>
        <button onClick={() => guide.current.close()}>Close</button>
      </dialog>
      <dialog
        ref={support}
        className="support"
        onClose={() => setCopyStatus("Copy address")}
      >
        <h2>Support SheetPilot</h2>
        <p>Bitcoin · Mainnet</p>
        <img width="235" alt="Bitcoin donation QR" src="./bitcoin.png" />
        <p>
          <a href={"bitcoin:" + btc}>{btc}</a>
        </p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <button
            className="primary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(btc);
                setCopyStatus("Address copied");
              } catch {
                setCopyStatus("Select the address above to copy");
              }
            }}
            aria-live="polite"
          >
            {copyStatus}
          </button>
          <button onClick={() => support.current.close()}>Close</button>
        </div>
      </dialog>
    </div>
  );
}
function Dashboard({ model }) {
  const { names, rows, metrics } = model;
  const [metric, m] = useState(model.metric),
    [group, g] = useState(model.group),
    [axis, x] = useState(
      Math.max(
        0,
        names.findIndex((h) => /date|month|day/i.test(h)),
      ),
    ),
    [query, q] = useState(""),
    [page, p] = useState(0),
    [sort, s] = useState([-1, 1]);
  const filtered = useMemo(
    () =>
      rows.filter(
        (r) =>
          !query ||
          r.some((v) => v.toLowerCase().includes(query.toLowerCase())),
      ),
    [query, rows],
  );
  const profile = useMemo(
    () =>
      names.map((h, i) => {
        const cells = filtered.map((r) => r[i]).filter(Boolean),
          nums = cells.map(number).filter((v) => v !== null);
        return [
          h,
          cells.length,
          filtered.length - cells.length,
          new Set(cells).size,
          nums.length,
          nums.length ? Math.min(...nums) : null,
          nums.length ? Math.max(...nums) : null,
        ];
      }),
    [filtered, names],
  );
  const data = useMemo(() => {
    const trend = series(filtered, axis, metric).sort((a, b) =>
      a.label.localeCompare(b.label, "en", { numeric: true }),
    );
    const top = series(filtered, group, metric)
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
    const sum = trend.reduce((n, d) => n + d.value, 0);
    return {
      trend,
      top,
      sum,
      scale: Math.max(...top.map((d) => Math.abs(d.value))) || 1,
    };
  }, [filtered, axis, metric, group]);
  const sorted = useMemo(() => {
    const [i, d] = sort;
    if (i < 0) return filtered;
    const numeric = profile[i][4] === profile[i][1];
    return [...filtered].sort(
      (a, b) =>
        d *
        (numeric
          ? (number(a[i]) ?? -Infinity) - (number(b[i]) ?? -Infinity)
          : a[i].localeCompare(b[i], undefined, { numeric: true })),
    );
  }, [filtered, sort, profile]);
  const count = filtered.length,
    n = metric < 0 ? count : profile[metric][4],
    label = metric < 0 ? "Row count" : names[metric];
  const ordersIndex = names.findIndex((h) =>
    /^(orders|order count|total orders)$/i.test(h),
  );
  const productIndex = names.findIndex((h) =>
    /^(product|item|service)$/i.test(h),
  );
  const orders =
    ordersIndex >= 0 && profile[ordersIndex][4] === count
      ? filtered.reduce((a, r) => a + number(r[ordersIndex]), 0)
      : null;
  const select = (title, value, change, measure = false) => (
    <label>
      {title}
      <select value={value} onChange={(e) => change(+e.target.value)}>
        {measure && <option value="-1">Count rows</option>}
        {names.map(
          (h, i) =>
            (!measure || metrics.includes(i)) && (
              <option key={i} value={i}>
                {h}
              </option>
            ),
        )}
      </select>
    </label>
  );
  return (
    <>
      <div className="controls">
        {select("Metric", metric, m, true)}
        {select("Group by", group, g)}
        {select("Trend axis", axis, x)}
        <label>
          Search records
          <input
            type="search"
            placeholder="Search all columns…"
            value={query}
            onChange={(e) => {
              q(e.target.value);
              p(0);
            }}
          />
        </label>
      </div>
      {!count ? (
        <p>No matching rows. Clear your search to see all records.</p>
      ) : (
        <>
          <div className="cards">
            {[
              [
                Sigma,
                metric < 0 ? "Matching rows" : "Total " + label,
                n ? data.sum : null,
              ],
              [
                Activity,
                metric < 0 ? "Rows per group" : "Average " + label,
                metric < 0
                  ? count / new Set(filtered.map((r) => r[group])).size
                  : n
                    ? data.sum / n
                    : null,
              ],
              [
                Rows3,
                metric < 0 ? "Columns" : "Matching rows",
                metric < 0 ? names.length : count,
              ],
              [Layers, "Distinct " + names[group], profile[group][3]],
            ].map(([Icon, title, value], i) => (
              <article key={i}>
                <div>
                  <Icon />
                  {title}
                </div>
                <b>{fmt(value)}</b>
              </article>
            ))}
          </div>
          {(orders !== null || productIndex >= 0) && (
            <div className="sales">
              {orders !== null && (
                <div>
                  Orders <b>{fmt(orders)}</b>
                </div>
              )}
              {orders > 0 &&
                n === count &&
                /^(revenue|sales|amount|total revenue)$/i.test(label) && (
                  <div>
                    Average order value <b>{fmt(data.sum / orders)}</b>
                  </div>
                )}
              {productIndex >= 0 && (
                <div>
                  Products <b>{fmt(profile[productIndex][3])}</b>
                </div>
              )}
            </div>
          )}
          {n < count && (
            <p>
              {count - n} blank or non-numeric metric values excluded from
              totals, averages and charts.
            </p>
          )}
          {n > 0 && (
            <div className="charts">
              <Plot
                data={data.trend}
                title={label}
                dimension={names[axis]}
                rows={filtered}
                axis={axis}
                metric={metric}
              />
              <Plot
                rank
                data={data.top}
                title={label}
                dimension={names[group]}
                rows={filtered}
                axis={group}
                metric={metric}
              />
            </div>
          )}
          <details>
            <summary>
              Column quality · {fmt(profile.reduce((v, r) => v + r[2], 0))}{" "}
              missing cells
            </summary>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    {[
                      "Column",
                      "Filled",
                      "Blank",
                      "Distinct",
                      "Numeric",
                      "Min",
                      "Max",
                    ].map((t) => (
                      <th key={t}>{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {profile.map((r, i) => (
                    <tr key={i}>
                      {r.map((v, j) => (
                        <td key={j}>{fmt(v)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <article>
            <section>
              <h2>Records · {fmt(count)}</h2>
              <div className="actions">
                <button onClick={() => window.print()}>
                  <Printer />
                  Print
                </button>
                <button onClick={() => save([names, ...sorted], "sheetpilot")}>
                  <Download />
                  Export CSV
                </button>
              </div>
            </section>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    {names.map((h, i) => (
                      <th key={i}>
                        <button
                          onClick={() => {
                            s([i, sort[0] === i ? -sort[1] : 1]);
                            p(0);
                          }}
                        >
                          {h} {sort[0] === i ? (sort[1] > 0 ? "↑" : "↓") : "↕"}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sorted.slice(page * 15, page * 15 + 15).map((r, i) => (
                    <tr key={i}>
                      {r.map((v, j) => (
                        <td key={j}>{v || "—"}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <section>
              <button disabled={!page} onClick={() => p(page - 1)}>
                Previous
              </button>
              Page {page + 1} of {Math.ceil(count / 15)}
              <button
                disabled={(page + 1) * 15 >= count}
                onClick={() => p(page + 1)}
              >
                Next
              </button>
            </section>
          </article>
        </>
      )}
    </>
  );
}
