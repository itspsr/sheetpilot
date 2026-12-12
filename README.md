<div align="center">

<img src="public/favicon.svg" width="76" alt="SheetPilot logo" />

# SheetPilot

### Spreadsheet intelligence. Clearer decisions.

**Turn raw CSV files into a business dashboard you can understand at a glance.**

<p>
  <a href="https://itspsr.github.io/sheetpilot/"><strong>Live Demo</strong></a> ·
  <a href="https://github.com/itspsr/sheetpilot"><strong>Source Code</strong></a> ·
  <a href="https://github.com/itspsr/sheetpilot/issues"><strong>Report an Issue</strong></a>
</p>

![GitHub repo stars](https://img.shields.io/github/stars/itspsr/sheetpilot?style=flat&color=84334f)
![GitHub last commit](https://img.shields.io/github/last-commit/itspsr/sheetpilot?color=84334f)
![GitHub repo size](https://img.shields.io/github/repo-size/itspsr/sheetpilot?color=84334f)
![License](https://img.shields.io/badge/license-MIT-84334f)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)

</div>

---

## Product preview

### See SheetPilot in action

![SheetPilot animated product walkthrough](https://raw.githubusercontent.com/itspsr/sheetpilot/main/assets/sheetpilot-demo.gif)

### Dashboard overview

![SheetPilot dashboard interface](https://raw.githubusercontent.com/itspsr/sheetpilot/main/assets/sheetpilot-dashboard.svg)

> The dashboard image and animated walkthrough are illustrative product visuals. The app itself uses a live, interactive sample dataset and lets you import your own CSV.

---

## Why SheetPilot?

Spreadsheets contain useful business information, but finding the signal often takes time. SheetPilot gives you a quick visual overview without requiring a BI setup.

- **Upload a CSV** and start exploring.
- **Track key metrics** such as revenue, orders and average order value.
- **Compare categories** to see where revenue is coming from.
- **Find leading products** with a ranked revenue table.
- **Spot basic data issues** such as missing dates or non-positive revenue.

## Features

| Capability | What it does |
| --- | --- |
| CSV import | Reads a CSV file directly in your browser |
| Smart column matching | Detects common date, revenue, product, category and order headers |
| KPI cards | Calculates revenue, orders, average order value and unique products |
| Revenue trend | Groups revenue by month and visualizes the trend |
| Category analysis | Compares revenue across product categories |
| Product leaderboard | Ranks products by revenue and shows order totals |
| Search | Filters the visible data by product, category or date |
| Quick insight | Highlights the top revenue category and its share |
| Data quality snapshot | Counts zero/negative revenue and undated records |
| Sample dataset | Download a CSV template and explore the dashboard immediately |

## How to use SheetPilot

The quickest way to try it is with the built-in sample dataset.

![How SheetPilot works](https://raw.githubusercontent.com/itspsr/sheetpilot/main/assets/how-sheetpilot-works.svg)

1. **Open the app:** visit the [SheetPilot live demo](https://itspsr.github.io/sheetpilot/).
2. **Explore the sample:** the dashboard loads with illustrative ecommerce data.
3. **Download the template (optional):** use the sample CSV option to see the expected structure.
4. **Upload your file:** choose a `.csv` file from your device using **Upload a file** or **Upload CSV**.
5. **Review the KPIs:** check total revenue, orders, average order value and products tracked.
6. **Explore the charts:** compare revenue over time and revenue by category.
7. **Find top products:** use the product table and search field to narrow down records.
8. **Start over:** refresh the page to return to the sample dataset.

### CSV format

SheetPilot accepts comma-separated CSV files with a header row and at least one data row. A revenue/sales/amount column is required.

```csv
date,product,category,revenue,orders
2026-07-03,Wireless Headphones,Electronics,4280,32
2026-07-08,Desk Lamp,Home,2160,24
2026-07-12,Wireless Headphones,Electronics,5120,38
2026-07-17,Yoga Mat,Fitness,1840,23
```

**Recognized column names**

| Field | Example headers | Required |
| --- | --- |:---:|
| Revenue | `revenue`, `sales`, `amount`, `total`, `price` | Yes |
| Date | `date`, `day`, `time` | No |
| Product | `product`, `item`, `service`, `name` | No |
| Category | `category`, `type`, `segment` | No |
| Orders / quantity | `orders`, `quantity`, `qty`, `units`, `count` | No |

*Tip: use clear, unique column names. If your revenue column is not detected, rename it to `revenue` and upload again.*

## Run locally

### Requirements

- Node.js **20.19+** or **22.12+**
- npm (included with Node.js)
- Git

### Installation

```bash
git clone https://github.com/itspsr/sheetpilot.git
cd sheetpilot
npm install
npm run dev
```

Open the local address printed in your terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

Vite writes the production-ready static site to the `dist/` directory.

## Deployment

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

To publish with GitHub Pages:

1. Open **Settings → Pages** in the repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push changes to the `main` branch.
4. Check the **Actions** tab for the build and deployment result.
5. When the workflow succeeds, open [itspsr.github.io/sheetpilot](https://itspsr.github.io/sheetpilot/).

GitHub Pages project sites use the `https://<owner>.github.io/<repository>/` URL pattern. See the [GitHub Pages deployment guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Privacy and limitations

- **Local processing:** CSV parsing and calculations happen in the browser. The current demo does not send your uploaded file to a SheetPilot backend.
- **Session-only data:** imported data is kept in the current browser session. Refreshing resets the dashboard to sample data.
- **No account system:** sign-in, saved workspaces and multi-user access are not included.
- **No external integrations:** Google Sheets, Excel cloud sync, Shopify and accounting integrations are not implemented.
- **Basic analytics:** insights are descriptive calculations, not AI forecasts or financial recommendations.
- **Sample currency:** sample figures are illustrative USD values. Imported currency is displayed with the current demo's USD formatter.

Do not use this MVP as the sole source for financial, tax or operational decisions. Validate source data before acting on it.

## Tech stack

- **React 19** — UI
- **Vite** — development and production build
- **Tailwind CSS** — styling
- **Recharts** — charts and data visualization
- **Lucide React** — interface icons
- **GitHub Actions + GitHub Pages** — static hosting workflow

## Project structure

```text
sheetpilot/
├── .github/workflows/deploy.yml
├── assets/
│   ├── how-sheetpilot-works.svg
│   ├── sheetpilot-dashboard.svg
│   └── sheetpilot-demo.gif
├── public/
│   ├── favicon.svg
│   └── og-cover.svg
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Roadmap

- [ ] Excel workbook import (`.xlsx`)
- [ ] Date-range filters and custom currency selection
- [ ] Export charts and reports
- [ ] Saved dashboards and persistent workspaces
- [ ] Multiple dataset comparison
- [ ] Secure accounts and team workspaces
- [ ] Connectors for common business data sources

## Contributing

Issues, suggestions and pull requests are welcome.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feat/your-feature`.
3. Commit your changes: `git commit -m "feat: add your feature"`.
4. Push your branch and open a pull request.

For bugs, include the CSV header names, expected behavior and steps to reproduce. Never attach confidential business data.

## License

Distributed under the [MIT License](LICENSE).

---

<div align="center">

**Built with care by [Pratik Kumar](https://github.com/itspsr)**

If SheetPilot is useful, consider giving the repository a ⭐

[Back to top](#sheetpilot)

</div>
