<div align="center">

<img src="public/favicon.svg" width="64" alt="SheetPilot" />

# SheetPilot

**A lightweight CSV analytics dashboard for clearer business decisions.**

Import a sales CSV. Review the numbers. Understand the trends.

[**Open the demo**](https://itspsr.github.io/sheetpilot/) · [Source](https://github.com/itspsr/sheetpilot) · [Report a bug](https://github.com/itspsr/sheetpilot/issues)

![React](https://img.shields.io/badge/React-19-20232a?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)
![License](https://img.shields.io/badge/license-MIT-84334f)
![GitHub last commit](https://img.shields.io/github/last-commit/itspsr/sheetpilot)

</div>

## Product preview

![SheetPilot dashboard preview](https://raw.githubusercontent.com/itspsr/sheetpilot/main/assets/sheetpilot-dashboard.svg)

![SheetPilot product walkthrough](https://raw.githubusercontent.com/itspsr/sheetpilot/main/assets/sheetpilot-demo.gif)

## What it does

- Imports CSV files locally in your browser.
- Summarizes revenue, orders, average order value and products.
- Visualizes revenue over time and by category.
- Ranks products and highlights basic data-quality issues.

## Try it

1. Open the [live demo](https://itspsr.github.io/sheetpilot/).
2. Explore the included sample dataset or download the CSV template.
3. Select **Upload data** and choose your CSV.
4. Search the records and review the dashboard.

**CSV requirement:** a header row, at least one data row, and a revenue/sales/amount column. Date, product, category and order columns are optional.

```csv
date,product,category,revenue,orders
2026-07-03,Wireless Headphones,Electronics,4280,32
2026-07-08,Desk Lamp,Home,2160,24
```

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/itspsr/sheetpilot.git
cd sheetpilot
npm install
npm run dev
```

Create a production build with `npm run build`.

## Built with

React · Vite · Tailwind CSS · Recharts · Lucide · GitHub Pages

## Data & limitations

CSV parsing and calculations run in the browser. Imported data is not uploaded to a SheetPilot server and is not saved after the session. This MVP has no accounts, database, cloud sync or external integrations. Sample values are illustrative USD; the current display formatter uses USD for imported figures too. Validate source data before using results in business decisions.

## First test

Load a small sales CSV and compare the dashboard’s revenue total with the sum in your spreadsheet before exploring category trends.

[Try it](#try-it) · [Explore more projects by Pratik Kumar](https://itspsr.github.io/projects.html#start-here)

## Project status

SheetPilot is an open-source MVP and learning project. Suggestions and bug reports are welcome through [GitHub Issues](https://github.com/itspsr/sheetpilot/issues).

[MIT License](LICENSE) · Built by [Pratik Kumar](https://github.com/itspsr)
