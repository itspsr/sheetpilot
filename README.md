# SheetPilot

**Turn spreadsheets into clear business decisions.**

SheetPilot is a lightweight spreadsheet analytics dashboard. Import a CSV and quickly explore revenue, orders, average order value, product performance, category mix, and basic data-quality signals.

![SheetPilot dashboard preview](https://raw.githubusercontent.com/itspsr/sheetpilot/main/public/og-cover.svg)

## Live demo

- **GitHub repository:** https://github.com/itspsr/sheetpilot
- **Try the app:** https://itspsr.github.io/sheetpilot/

## Features

- CSV upload with automatic column detection for date, revenue, product, category, and order/quantity fields.
- Revenue, orders, average order value, and product KPIs.
- Revenue trend and category performance charts.
- Top-performing products table.
- Search across product, category, and date.
- Downloadable sample sales CSV.
- Basic data-quality checks and a calculated category insight.
- Responsive layout with a burgundy visual identity.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/itspsr/sheetpilot.git
cd sheetpilot
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

The included GitHub Actions workflow builds the Vite app and publishes the `dist` folder whenever code is pushed to `main`.

In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

## CSV format

The importer looks for recognizable header names. A simple example:

```csv
date,product,category,revenue,orders
2026-07-03,Wireless Headphones,Electronics,4280,32
2026-07-08,Desk Lamp,Home,2160,24
```

At minimum, include a revenue/sales/amount column. Other fields are optional. Rename columns to common labels such as `date`, `product`, `category`, `revenue`, and `orders` for best detection.

## Privacy and current limitations

- CSV files are parsed in the browser; this demo does not upload them to a server.
- Imported data is held in the current browser session and is not persisted.
- The sample dataset uses illustrative USD values.
- This is an MVP/demo, not a production multi-user SaaS. Authentication, persistent workspaces, integrations, exports, and billing are not implemented.

## Tech stack

React · Vite · Tailwind CSS · Recharts · Lucide

## License

MIT
