import { useEffect, useState, useRef } from "react";
import { init, use, graphic } from "echarts/core";
import {
  LineChart,
  BarChart,
  PieChart,
  ScatterChart,
  RadarChart,
  TreemapChart,
  FunnelChart,
} from "echarts/charts";
import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
  RadarComponent,
  TitleComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import { Download, Maximize2, Minimize2 } from "lucide-react";
import { number } from "./data";
use([
  LineChart,
  BarChart,
  PieChart,
  ScatterChart,
  RadarChart,
  TreemapChart,
  FunnelChart,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  RadarComponent,
  TitleComponent,
  CanvasRenderer,
]);
const palettes = {
  Iris: ["#6357ee", "#ff8567", "#26b8a2", "#f5bc47", "#788afd", "#ed75ab"],
  Ocean: ["#027aaf", "#08b4bc", "#5066cf", "#8ccae8", "#164973", "#8acc9e"],
  Sunset: ["#ed535e", "#ff943c", "#b0336e", "#ffc14a", "#9050b6", "#dc897e"],
  Forest: ["#018969", "#95c447", "#085367", "#17bdaa", "#b3a044", "#749ab2"],
};
const styles = [
  "Area",
  "Line",
  "Step",
  "Column",
  "Bar",
  "Dots",
  "Pie",
  "Donut",
  "Rose",
  "Radar",
  "Funnel",
  "Treemap",
  "Scatter",
  "Histogram",
];
const compact = (v) =>
  Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(v);
function histogram(values) {
  if (!values.length) return [];
  const lo = Math.min(...values),
    hi = Math.max(...values);
  if (lo === hi) return [{ label: String(lo), value: values.length }];
  const k = Math.min(12, Math.ceil(Math.sqrt(values.length))),
    width = (hi - lo) / k;
  const bins = Array.from({ length: k }, (_, i) => ({
    label:
      +(lo + i * width).toPrecision(6) +
      " – " +
      +(lo + (i + 1) * width).toPrecision(6),
    value: 0,
  }));
  values.forEach(
    (v) => bins[Math.min(k - 1, Math.floor((v - lo) / width))].value++,
  );
  return bins;
}
function config(kind, items, colors, title) {
  const values = items.map((d) => d.value),
    names = items.map((d) => d.label),
    main = colors[0];
  const base = {
    animation: false,
    color: colors,
    textStyle: { fontFamily: "Manrope Variable, sans-serif" },
    tooltip: { renderMode: "richText", confine: true },
    series: [],
  };
  const points = items.map((d) => ({ name: d.label, value: d.value }));
  const legend = {
    bottom: 0,
    type: "scroll",
    icon: "circle",
    itemWidth: 9,
    itemHeight: 9,
    textStyle: { width: 108, overflow: "truncate" },
  };
  if (["Pie", "Donut", "Rose"].includes(kind)) {
    const ring = kind === "Donut";
    return {
      ...base,
      legend,
      title: ring
        ? {
            text: compact(values.reduce((a, b) => a + b, 0)),
            left: "center",
            top: "39%",
            textStyle: { fontSize: 21, color: "#262639" },
          }
        : undefined,
      series: [
        {
          type: "pie",
          center: ["50%", "44%"],
          radius: [ring ? "54%" : 0, "78%"],
          roseType: kind === "Rose" ? "radius" : false,
          label: { show: false },
          itemStyle: { borderColor: "#fff", borderWidth: 3, borderRadius: 6 },
          data: points,
        },
      ],
    };
  }
  if (kind === "Treemap")
    return {
      ...base,
      series: [
        {
          type: "treemap",
          data: points,
          width: "98%",
          height: "96%",
          breadcrumb: { show: false },
          roam: false,
          nodeClick: false,
          itemStyle: { gapWidth: 3 },
          label: { formatter: "{b}\n{c}" },
        },
      ],
    };
  if (kind === "Funnel")
    return {
      ...base,
      series: [
        {
          type: "funnel",
          data: points,
          top: 10,
          bottom: 10,
          left: "3%",
          width: "94%",
          gap: 3,
          label: { position: "inside", width: 100, overflow: "truncate" },
        },
      ],
    };
  if (kind === "Radar")
    return {
      ...base,
      radar: {
        radius: "57%",
        axisName: { color: "#596077", width: 62, overflow: "truncate" },
        indicator: names.map((name) => ({ name, max: Math.max(...values) })),
      },
      series: [
        {
          type: "radar",
          areaStyle: { opacity: 0.22 },
          data: [{ name: title, value: values }],
        },
      ],
    };
  const horizontal = kind === "Bar",
    scatter = kind === "Scatter",
    bars = horizontal || kind === "Column" || kind === "Histogram";
  const val = {
    type: "value",
    axisLabel: { formatter: compact, hideOverlap: true },
    splitLine: { lineStyle: { type: "dashed", color: "#e7e9f2" } },
  };
  const cat = {
    type: "category",
    data: names,
    inverse: horizontal,
    boundaryGap: bars || kind === "Dots",
    axisTick: { show: false },
    axisLine: { show: false },
    axisLabel: {
      hideOverlap: true,
      formatter: (v) => (v.length > 14 ? v.slice(0, 12) + "…" : v),
    },
  };
  const series = {
    name: title,
    type: bars ? "bar" : scatter || kind === "Dots" ? "scatter" : "line",
    data: values,
    symbol: "circle",
    symbolSize: 7,
    showSymbol: items.length < 35,
    lineStyle: { width: 3 },
    smooth: kind === "Area" ? 0.2 : false,
    step: kind === "Step" ? "end" : false,
    barMaxWidth: 44,
    barCategoryGap: kind === "Histogram" ? "3%" : "32%",
    itemStyle: {
      borderRadius: 5,
      color:
        bars && kind !== "Histogram"
          ? (p) => colors[p.dataIndex % colors.length]
          : main,
    },
  };
  if (kind === "Area")
    series.areaStyle = {
      color: new graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: main + "99" },
        { offset: 1, color: main + "06" },
      ]),
    };
  return {
    ...base,
    grid: { top: 20, bottom: 35, left: horizontal ? 106 : 48, right: 30 },
    xAxis: horizontal || scatter ? val : cat,
    yAxis: horizontal ? cat : val,
    tooltip: { ...base.tooltip, trigger: scatter ? "item" : "axis" },
    series: [series],
  };
}
export default function Plot({
  rank = false,
  data,
  rows,
  axis,
  metric,
  title,
  dimension,
}) {
  const [kind, choose] = useState(rank ? "Donut" : "Area"),
    [palette, color] = useState("Iris"),
    [wide, expand] = useState(false);
  const node = useRef(),
    chart = useRef();
  const raw = kind === "Histogram" || kind === "Scatter";
  const split = ["Pie", "Donut", "Rose", "Funnel", "Treemap", "Radar"].includes(
    kind,
  );
  let items = rank ? data : data.slice(split ? -8 : -100);
  let note = rank
    ? "Top " + items.length + " groups by total"
    : "Last " + items.length + " of " + data.length + " labels · ascending";
  if (raw) {
    const vals = rows
      .map((r) => [number(r[axis]), metric < 0 ? null : number(r[metric])])
      .filter((a) => a[1] !== null);
    if (kind === "Scatter") {
      const pairs = vals.filter((a) => a[0] !== null);
      items = pairs.slice(0, 5000).map((value) => ({ value }));
      note =
        "X = " +
        dimension +
        " · Y = " +
        title +
        " · " +
        items.length +
        " of " +
        pairs.length +
        " numeric pairs";
    } else {
      items = histogram(vals.map((a) => a[1]));
      note = "Frequency across " + vals.length + " numeric rows";
    }
  }
  const message = !items.length
    ? kind === "Scatter"
      ? "Choose a numeric axis and metric to plot pairs."
      : "Choose a numeric metric."
    : split &&
        (items.some((i) => i.value < 0) || !items.some((i) => i.value > 0))
      ? "This view needs non-negative totals with at least one positive value."
      : kind === "Radar" && items.length < 3
        ? "Radar requires three or more groups."
        : "";
  useEffect(() => {
    if (message) return;
    const plot = init(node.current);
    chart.current = plot;
    const resize = new ResizeObserver(() => plot.resize());
    resize.observe(node.current);
    return () => {
      resize.disconnect();
      plot.dispose();
    };
  }, [message]);
  useEffect(() => {
    if (!message)
      chart.current.setOption(
        config(
          kind,
          items,
          palettes[palette],
          kind === "Histogram" ? "Rows" : title,
        ),
        true,
      );
  }, [message, kind, items, palette, title]);
  function download() {
    const a = document.createElement("a");
    a.download = "SheetPilot-" + kind + ".png";
    a.href = chart.current.getDataURL({
      pixelRatio: 2,
      backgroundColor: "#fff",
    });
    a.click();
  }
  return (
    <article className={"plot " + (wide ? "wide" : "")}>
      <section>
        <h2>
          {kind === "Histogram"
            ? title + " distribution"
            : title + " by " + dimension}
        </h2>
        <div className="tools">
          <button
            aria-label={wide ? "Collapse chart" : "Expand chart"}
            onClick={() => expand(!wide)}
          >
            {wide ? <Minimize2 /> : <Maximize2 />}
          </button>
          <button
            aria-label="Download chart PNG"
            disabled={!!message}
            onClick={download}
          >
            <Download />
          </button>
        </div>
      </section>
      <div className="stylebar">
        <select
          aria-label={rank ? "Group chart type" : "Trend chart type"}
          value={kind}
          onChange={(e) => choose(e.target.value)}
        >
          {styles.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <div className="swatches">
          {Object.entries(palettes).map(([key, c]) => (
            <button
              key={key}
              title={key}
              aria-label={key}
              aria-pressed={palette === key}
              onClick={() => color(key)}
              style={{ background: c[0] }}
            />
          ))}
        </div>
      </div>
      <span>{note}</span>
      {message ? (
        <div className="empty">
          {message}
          <button onClick={() => choose("Bar")}>Show bars</button>
        </div>
      ) : (
        <div
          className="canvas"
          role="img"
          aria-label={kind + " chart of " + title + " · " + note}
          ref={node}
        />
      )}
    </article>
  );
}
