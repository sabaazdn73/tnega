"""Offline checks of the API's own surface: no network, no database.

Run: ./venv/bin/python scripts/api_selfcheck.py

  1. The body cap: a declared Content-Length over API_MAX_BODY_BYTES is
     refused with 413 before the body is read.
  2. The rate limit: past RATE_LIMIT_PER_IP_PER_MINUTE requests from one
     address get 429 with Retry-After; /api/health is exempt.
  3. MCP: initialize answers, tools/list names exactly the eight tools, the
     catalogue lists the two datasets, and resolve finds NVIDIA from the
     stored universe.

Exits 1 on the first failure.
"""

import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

# Small limits, set before server.py reads them at import.
os.environ["API_MAX_BODY_BYTES"] = "1024"
os.environ["RATE_LIMIT_PER_IP_PER_MINUTE"] = "5"
os.environ["RATE_LIMIT_IP_HEADER"] = "true-client-ip"

from fastapi.testclient import TestClient  # noqa: E402

import server  # noqa: E402

TOOLS = {"tnega_catalogue", "tnega_resolve", "tnega_get", "tnega_list", "tnega_summary",
         "tnega_prepare_buy", "tnega_prepare_sell", "tnega_wallet_holdings"}
DATASETS = {"tokenized_equities", "baskets.curated"}


def check(ok: bool, what: str) -> None:
    print(("ok    " if ok else "FAIL  ") + what)
    if not ok:
        sys.exit(1)


def main() -> None:
    c = TestClient(server.app)

    r = c.post("/api/sign/x/done", content=b"x" * 2048,
               headers={"content-type": "application/json", "true-client-ip": "10.0.0.1"})
    check(r.status_code == 413, f"body over the cap is refused with 413 (got {r.status_code})")

    codes = [c.get("/api/te/summary", headers={"true-client-ip": "10.0.0.2"}).status_code
             for _ in range(7)]
    last = c.get("/api/te/summary", headers={"true-client-ip": "10.0.0.2"})
    check(last.status_code == 429 and last.headers.get("retry-after"),
          f"the sixth request from one address gets 429 with Retry-After (got {codes + [last.status_code]})")
    check(all(c.get("/api/health", headers={"true-client-ip": "10.0.0.2"}).status_code == 200
              for _ in range(3)), "/api/health is not rate limited")

    h = {"content-type": "application/json", "accept": "application/json, text/event-stream"}

    def rpc(method, params=None):
        body = {"jsonrpc": "2.0", "id": 1, "method": method, "params": params or {}}
        return c.post("/mcp", headers=h, content=json.dumps(body)).json()

    init = rpc("initialize", {"protocolVersion": "2025-06-18", "capabilities": {},
                              "clientInfo": {"name": "selfcheck", "version": "0"}})
    check(init.get("result", {}).get("serverInfo", {}).get("name") == "tnega", "MCP initialize answers")

    names = {t["name"] for t in rpc("tools/list")["result"]["tools"]}
    check(names == TOOLS, f"tools/list names the eight tools (got {sorted(names)})")

    cat = json.loads(rpc("tools/call", {"name": "tnega_catalogue", "arguments": {}})
                     ["result"]["content"][0]["text"])
    ids = {row.get("id") for row in cat.get("value") or []}
    check(ids == DATASETS, f"the catalogue lists the two datasets (got {sorted(ids)})")

    res = json.loads(rpc("tools/call", {"name": "tnega_resolve", "arguments": {"query": "NVDA"}})
                     ["result"]["content"][0]["text"])
    keys = [v.get("key") for v in res.get("value") or []]
    check("underlying/NVDA" in keys, f"resolve finds NVIDIA in the stored universe (got {keys})")

    print("all checks passed")


if __name__ == "__main__":
    main()
