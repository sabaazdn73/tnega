# Backend

FastAPI. Two processes on Render: the web service (`server.py`) answers the
site, the signing page and the MCP server; the background worker (`worker.py`)
refreshes what the web service reads. The web service makes no chain call for
the cost figures inside a request: it serves what the worker stored.

## Routes

| Route | Served from |
|---|---|
| `GET /api/te/summary`, `/api/te/search`, `/api/te/controls` | `data/te_universe.json.gz`, built by `scripts/te_build_universe.py` from chain reads (`te_api/router.py`) |
| `GET /api/te/list`, `/api/te/underlying/<ticker>`, `/api/te/curve/<ticker>`, `/api/te/status` | The cost store written by the worker (`te/router.py`, `core/te/`) |
| `GET /api/te/aave-v4` | Aave V4 Equities Hub reads on Base (`core/te/aave_v4.py`) |
| `GET /api/baskets/curated`, `/api/baskets/<code>`, `/api/baskets/evaluate` | Baskets of tokenized stocks priced from the same stored costs (`te/baskets_router.py`) |
| `GET /api/sign/<id>`, `POST /api/sign/<id>/done` | The signing page's read of an order prepared through MCP; the order is in the id, nothing is signed here (`te/sign_router.py`) |
| `POST /api/wallet/holdings`, `/api/wallet/trades` | A wallet's listed tokenized stocks and ETFs and its trades in them, read on chain (`te/wallet_router.py`, `core/te/holdings.py`, `core/te/trades.py`) |
| `POST /mcp` | The MCP server: eight tools over two datasets (`mcp_server/`); see [docs/mcp-tools.md](../docs/mcp-tools.md) |
| `GET /api/health` | A constant, for uptime monitors |

## Worker loops

`worker.py` runs two loops in one process, both only with `TE_COST_ENABLED=1`:
`te_cost_loop`, the cost refresh on the EVM chains every 15 minutes, and
`te_solana_loop`, the same for Solana (off with `TE_SOLANA_ENABLED=0`). A
GitHub Actions workflow (`../.github/workflows/te-cost-refresh.yml`) runs one
cycle every eight hours as well.

## Layout

| Path | What it holds |
|---|---|
| `server.py`, `worker.py` | The two entry points |
| `core/te/` | Tokenized equities: universe, pools, the swap probe and cost engine, LI.FI quotes, order preparation, signing links, holdings, trades, Aave V4 |
| `core/` (other modules) | The Mongo client, the BNB/USD price read for gas costs, rate limits, error text without credentials |
| `te/`, `te_api/` | The routers above |
| `mcp_server/` | The MCP server: protocol, tools, dataset registry, response envelope |
| `data/` | Static data files served by the web service |
| `scripts/` | Selfchecks and build scripts, each with its usage in its first lines |

## Running and checking

See [Running it locally](../README.md#running-tnega-finance-locally) in the
root README. `.env.example` lists the variables; keys are never committed.
`scripts/api_selfcheck.py` checks the body cap, the rate limit and the MCP
surface offline.
