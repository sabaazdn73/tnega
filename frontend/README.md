# Frontend

The site at [www.tnega.app](https://www.tnega.app): Vite and React, deployed on
Vercel (`vercel.json` carries the headers, including the Content-Security-Policy
whose script hash `npm run check:csp` verifies).

## Two products, one domain

`/` is the structural engineering home (`src/engineering/`), loaded on its own
with no wallet code. The static engineering pages are under `public/`: the town
(`public/town/`), the Review Gauntlet (`public/gauntlet/`), the eval pipeline
(`public/eval/`), the notebook (`public/notebook/`), the bridge study
(`public/bridge/`) and the BIM practice (`public/bim/`).

Everything under `/finance` is Tnega Finance, the tokenized-stock product.
`src/basePath.js` adds and removes the prefix, so the pages below use their
in-app paths.

## Tnega Finance pages

The header's pages are defined in `src/shell/productNav.js`; paths and
redirects in `src/routePaths.js`. The shells are `src/FinanceApp.web.jsx` and
`src/FinanceApp.mobile.jsx`.

| Path | Code |
|---|---|
| `/` | `src/pages/Home.jsx`, `src/home/` |
| `/stocks`, `/stocks/<ticker>` | `src/pages/Stocks.jsx`, `src/stocks/`; the Buy and Sell tabs in `src/trade/` (LI.FI quote, approval and swap, signed in the user's wallet) |
| `/issuer-controls` | `src/pages/IssuerControls.jsx`, `src/controls/` |
| `/my-etfs` | `src/pages/MyEtfs.jsx`, `src/etfs/`, `src/baskets/` (the basket encoded in the link) |
| `/dashboard` | `src/pages/Dashboard.jsx`, `src/dashboard/`, `src/wallet/` |
| `/ai` | `src/pages/UseWithAi.jsx`, `src/mcpServer.jsx` |
| `/guide` | `src/pages/Guide.jsx`, `src/guide/` |
| `/sign/<id>` | `src/sign/`: the signing page for an order prepared through MCP |
| `/receipt/<hash>` | `src/receipt/`: a Tnega Receipt on Solana |
| `/docs` | `src/DocsPage.jsx`, which renders `../docs/*.md` |
| `/status`, `/data-sources`, `/privacy` | `src/StatusPage.jsx`, `src/DataSourcesPage.jsx`, `src/PrivacyPage.jsx` |

The tokenized-equity API calls and their response shapes are in `src/te/api.js`.

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

- `VITE_API_BASE_URL` defaults to `http://localhost:8000` (the backend run locally).
- `TE_API=<API origin> npm run dev` points the tokenized-equity reads at a
  running API, in the dev server only.
- `VITE_TE_FIXTURES=1` serves recorded API answers from `src/te/fixtures/`, in
  the dev server only.
- `VITE_WALLETCONNECT_PROJECT_ID` is needed for wallet connection.

`npm run build` runs `check:csp` (the CSP script hash) and `check:solana` (the
Solana signing path) before `vite build`. Other checks are in `scripts/` and
run with `node scripts/<name>.mjs`.
