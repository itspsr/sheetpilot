<div align="center">

<img src="public/favicon.svg" width="60" alt="">

# SheetPilot

**Turn CSV, TSV and Excel files into interactive charts in your browser.**

[Open SheetPilot](https://itspsr.github.io/sheetpilot/) · [Quick start](#quick-start) · [Chart guide](#chart-guide) · [Install locally](#installation) · [Support](#support-sheetpilot)

[![SheetPilot landing page with Open spreadsheet and Explore dashboard controls](assets/home.png)](https://itspsr.github.io/sheetpilot/)

</div>

SheetPilot lets you answer questions about a spreadsheet without writing formulas. Compare sales across categories, check stock by region or explore the relationship between orders and revenue. The app reads files in your browser and clears the session on refresh. No sign-in or API key is required.

## Quick start

1. [Open the dashboard](https://itspsr.github.io/sheetpilot/#studio) to explore the sample sales data, or choose **Upload file**. For Excel workbooks, select a worksheet.
2. Choose a **Metric** to sum. For survey responses or text records, choose **Count rows**.
3. Set **Group by** to a category and **Trend axis** to a date or another field. Choose a chart and color palette for each panel.
4. Search across all columns to update the cards, charts and records together. Click a table heading to sort.
5. Use the download icon on a chart to save a PNG. **Export CSV** saves all matching rows in their current order. **Print** includes the dashboard and current table page.

<p align="center">
  <img src="assets/sheetpilot-demo.gif" width="864" alt="Six-step demo showing chart selection, palette changes, scatter plots, an inventory import and a search for North">
</p>

### Try a three-row inventory file

Download [inventory.csv](https://itspsr.github.io/sheetpilot/inventory.csv) and open it in SheetPilot. Choose **Stock** as the metric, **Region** as the group and **Date** as the trend axis.

| Search | Matching records | Total stock | Average stock |
| --- | ---: | ---: | ---: |
| All records | 3 | 1,590 | 530 |
| North | 2 | 1,250 | 625 |
| South | 1 | 340 | 340 |

Open **Column quality** to check missing values, distinct entries and numeric ranges. With the North filter active, both rows share one region.

![Column quality for the two North inventory records](assets/quality.png)

## Chart guide

Choose from 14 chart styles and four palettes. Both chart panels have independent controls. Use **Expand chart** for a wider view or **Download chart PNG** to export the plot at double resolution.

| Question | Chart styles | Suggested fields |
| --- | --- | --- |
| How did sales change over time? | Area, line, step | Revenue by date |
| Which products sold the most units? | Column, bar, dots | Units by product |
| How is revenue distributed across categories? | Pie, donut, rose, treemap | Revenue by category |
| How do group totals compare? | Radar, funnel | Orders by product |
| Do larger orders generate more revenue? | Scatter | Use order **quantity** and revenue from individual transactions |
| Which values occur most often? | Histogram | Stock or order amount |

![Sales dashboard with revenue totals, order metrics, an area chart and category shares](public/dashboard.png)

**Reading the results**

- The average card divides the total by the number of numeric entries. For sales data with a complete numeric orders column, average order value divides total revenue by total orders.
- The group chart shows the six largest totals. The trend chart displays up to 100 sorted labels, or eight for pie, donut, rose, treemap, radar and funnel. Shares refer to the displayed groups. Summary cards include all matching records.
- Scatter uses the first 5,000 valid numeric pairs. Histogram uses all matching numeric values. Both use individual rows.
- Use bars for negative totals. Radar needs at least three groups. Use dates in YYYY-MM-DD format for chronological sorting.

## Browsers and devices

![Browser options including Chrome, Firefox, Edge, Safari, Brave and Opera](assets/browsers.png)

Open the web app on a laptop, desktop, tablet or phone. On mobile, choose **Open spreadsheet** and select a file from your device. For a shortcut, use **Add to Home Screen** where available.

The dashboard, file import, filtering and export have been tested in Chromium, including a 360 px viewport. Other browsers shown are intended targets. File pickers, downloads and print options vary by browser and device.

<sub>Icons from [Browser Logos](https://github.com/alrra/browser-logos). Browser trademarks belong to their respective owners.</sub>

## Installation

The [hosted app](https://itspsr.github.io/sheetpilot/) needs no installation. For local development, install Git and Node.js 22.12 or newer with npm.

```bash
git clone https://github.com/itspsr/sheetpilot.git
cd sheetpilot
npm ci
npm run dev
```

Open [localhost:5173/sheetpilot/](http://localhost:5173/sheetpilot/) or follow the URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm test` | Run parser and aggregation tests |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview` | Serve the production build locally |

The [GitHub Pages workflow](.github/workflows/deploy.yml) tests and builds changes pushed to `main`. To deploy under another path, update the Vite base and the URLs in `index.html`.

## File requirements

| Input | Requirements |
| --- | --- |
| CSV and TSV | UTF-8, one header row and consistent field counts. Quote values containing the delimiter. Semicolon and pipe delimiters are also detected. |
| Excel | XLSX with one table per worksheet. Save calculated values before importing. Convert legacy XLS files to XLSX first. |
| Size | Up to 10 MB per file. Each selected sheet can contain up to 50,000 data rows, 200 columns and one million data cells. |
| Numbers | Use decimal points. SheetPilot strips leading ₹, $, £ and € symbols without converting currencies. Keep currencies separate. Blank and invalid amounts are excluded from sums and averages. |
| CSV export | Cell text is trimmed, duplicate headers receive suffixes and formula prefixes are escaped. Formatting and workbook formulas are omitted. |

If an import fails, the previous dashboard stays visible. Check the displayed filename, headers and field counts before retrying. Export results before refreshing or closing the tab.

## Contributing

[Report a bug](https://github.com/itspsr/sheetpilot/issues/new) with your browser, the steps to reproduce it and a small synthetic dataset. Leave private spreadsheets out of public issues. For calculation changes, include a test in [data.test.js](src/data.test.js).

Built by [Pratik Kumar](https://github.com/itspsr) with React, Apache ECharts, Papa Parse, read-excel-file and Vite.

## Support SheetPilot

If SheetPilot saved you time, you can support development with an optional Bitcoin donation. All features are free to use.

<p align="center">
  <img src="public/bitcoin.png" width="235" height="235" alt="Bitcoin mainnet donation address for SheetPilot">
  <br>
  <strong>Bitcoin · Mainnet</strong>
  <br>
  <code>bc1qgragphxhay3882rktetftvtkwejewskmaxtj64</code>
</p>

Scan the QR code with your wallet or use **Donate → Copy address** on the [website](https://itspsr.github.io/sheetpilot/). Check that the wallet displays the address above before sending.
