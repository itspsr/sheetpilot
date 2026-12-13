<div align="center">
<img src="public/favicon.svg" width="56" alt="">

# SheetPilot

**Explore Excel and CSV files in your browser.**

[Open SheetPilot](https://itspsr.github.io/sheetpilot/) · [Try inventory data](public/inventory.csv) · [Install locally](#installation) · [Report an issue](https://github.com/itspsr/sheetpilot/issues)

![SheetPilot showing sales totals, order value, a revenue trend and category rankings](public/dashboard.png)
</div>

Upload a spreadsheet to see totals, trends and missing values. Choose the fields you want to compare. Files are processed in your tab and cleared on refresh. No account or API key is required.

## Chart studio

Choose a chart and color palette independently on each panel. Use **Expand chart** for more space and **Download chart PNG** to save the plot at double resolution.

| Question | Chart styles |
| --- | --- |
| How does a total change over time? | Area, line, step |
| Which groups stand out? | Column, horizontal bar, dots |
| What share does each group contribute? | Pie, donut, rose, treemap |
| How do magnitudes compare? | Radar, funnel |
| Are two numeric columns related? | Scatter |
| How are individual values distributed? | Histogram |

For a scatter plot in the demo, choose **revenue** as the metric and **orders** as the trend axis. Scatter uses the first 5,000 valid numeric pairs. Histogram uses all valid values of the selected metric. Both use matching records directly.

## How to use

1. Open [the dashboard](https://itspsr.github.io/sheetpilot/) and select **Upload file** or drop a file on the page. For Excel, select a worksheet.
2. Pick a **Metric** to sum, or use **Count rows** for survey answers and other text. Check the suggested metric before interpreting the chart.
3. Choose **Group by** for the ranking and **Trend axis** for the line chart. Use YYYY-MM-DD dates so labels sort chronologically.
4. Search any column. Totals, charts, quality checks and records update together. Clear the search to restore all rows.
5. Open **Column quality** to see missing, distinct and numeric counts with minimum and maximum values. Click table headers to sort.
6. **Export CSV** downloads all matching rows in the current order. **Print** opens the browser print dialog for the dashboard and current table page. Select Save as PDF where available.

### Verify with inventory

Download [inventory.csv](https://itspsr.github.io/sheetpilot/inventory.csv). Select Stock, Region and Date respectively. You should see **1,590 units** across three rows. Search North to see **1,250 units** across two rows.

For sales sheets, use revenue as the metric and category or product for grouping. With a numeric orders column, average order value is total revenue divided by total orders. The average card instead divides by the number of numeric rows.

## Installation

The hosted version runs directly in a browser. On mobile, use **Add to Home Screen** if available. For local development, install Git and Node.js 22.12+ with npm.

```bash
git clone https://github.com/itspsr/sheetpilot.git
cd sheetpilot
npm ci
npm run dev
```

Open [localhost:5173/sheetpilot/](http://localhost:5173/sheetpilot/) or the URL printed by Vite. Run `npm test` for parser and aggregation checks, then `npm run build` and `npm run preview` to inspect the production site. For deployment under another path, update the Vite base and metadata in index.html.

## File requirements and limits

| Input | What to expect |
| --- | --- |
| CSV or TSV | UTF-8, one header row, equal field counts. Quote commas inside values. Semicolon and pipe delimiters are also detected. |
| Excel | XLSX with one table per sheet. Use saved values for formulas. Convert legacy XLS to XLSX first. |
| Size | Up to 10 MB per file and 50,000 data rows, 200 columns or one million data cells per selected sheet, whichever limit comes first. |
| Numbers | Use decimal points. Currency symbols ₹, $, £ and € are stripped for calculation. Separate currencies before import. Blank and invalid values are excluded from sums and averages. |
| Charts | Trend charts show up to 100 sorted labels, or eight for pie, donut, rose, treemap, funnel and radar. Rankings show the six largest sums. Shares refer to displayed groups only. Summary cards use all matches. |
| Export | Values are trimmed, duplicate headers get suffixes and spreadsheet formula prefixes are escaped. Formatting and workbook formulas are not preserved. |

If an import fails, the previous dashboard stays visible. Check the filename, headers and field counts before retrying. For bug reports, share a small synthetic example without private data.

Built by [Pratik Kumar](https://github.com/itspsr) with React, Apache ECharts, Papa Parse, read-excel-file and Vite. [More projects](https://itspsr.github.io/projects.html#start-here)

## Support SheetPilot

If SheetPilot saved you time, you can support development with an optional Bitcoin donation.

<img src="public/bitcoin.svg" width="150" alt="Bitcoin donation QR code">

`bc1qgragphxhay3882rktetftvtkwejewskmaxtj64`
