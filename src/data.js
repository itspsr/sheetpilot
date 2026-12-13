import Papa from "papaparse";
export function csv(text) {
  const { data, errors } = Papa.parse(text, {
    skipEmptyLines: "greedy",
    delimitersToGuess: [",", ";", "\t", "|"],
  });
  if (errors.some((e) => e.type === "Quotes"))
    throw Error("Broken quotes. Check your CSV fields.");
  return data;
}
export function number(s) {
  const v = s.replace(/^[₹$€£]\s*/, "");
  if (
    !/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(
      v,
    )
  )
    return null;
  const n = Number(v.replaceAll(",", ""));
  return Number.isFinite(n) ? n : null;
}
export function prepare(matrix) {
  const [headers, ...rows] = matrix
    .map((row) =>
      Array.from(row, (v) =>
        v instanceof Date
          ? v.toISOString().slice(0, 10)
          : String(v ?? "").trim(),
      ),
    )
    .filter((row) => row.some(Boolean));
  if (!rows.length) throw Error("Include a header and at least one record.");
  if (
    rows.length > 50000 ||
    headers.length > 200 ||
    rows.length * headers.length > 1000000
  )
    throw Error(
      "Split into smaller files (50,000 rows, 200 columns, one million cells max).",
    );
  const bad = rows.findIndex((r) => r.length !== headers.length);
  if (bad >= 0)
    throw Error(
      "Check field count in record " +
        (bad + 1) +
        ". Expected " +
        headers.length +
        " columns.",
    );
  const used = new Set();
  const names = headers.map((v, i) => {
    const base = v || "Column " + (i + 1);
    let name = base,
      j = 2;
    while (used.has(name)) name = base + " (" + j++ + ")";
    used.add(name);
    return name;
  });
  const metrics = names
    .map((_, i) => i)
    .filter((i) => rows.some((r) => number(r[i]) !== null));
  const metric =
    metrics.find((i) => /revenue|sales|amount|price|total/i.test(names[i])) ??
    metrics.find(
      (i) =>
        !/(^id$|_id$|code|phone|zip)/i.test(names[i]) &&
        rows.filter((r) => number(r[i]) !== null).length >= rows.length / 2,
    ) ??
    -1;
  const group = names.findIndex((h) =>
    /category|region|segment|department/i.test(h),
  );
  return {
    names,
    rows,
    metrics,
    metric,
    group:
      group < 0
        ? Math.max(
            0,
            names.findIndex(
              (_, i) =>
                i !== metric && !metrics.includes(i) && !/date/i.test(names[i]),
            ),
          )
        : group,
  };
}
export function series(rows, group, metric) {
  const map = new Map();
  for (const row of rows) {
    const key = row[group],
      v = metric < 0 ? 1 : number(row[metric]);
    if (v !== null) map.set(key, (map.get(key) ?? 0) + v);
  }
  return Array.from(map, ([label, value]) => ({
    label: label || "(blank)",
    value,
  }));
}
