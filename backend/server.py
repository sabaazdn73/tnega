"""
server.py

The API behind Tnega Finance (tnega.app/finance): what a tokenized stock or
ETF costs to buy on each chain, its issuer controls, baskets of tokenized
stocks, a wallet's holdings, signing links for orders prepared through MCP,
and the MCP server itself at POST /mcp.

Every figure is read from what the worker's cost refresh stored
(core/te/cost_worker.py); no route makes a chain call to answer a list.

Run locally: uvicorn server:app --reload --port 8000
"""

import json
import os
import sys

from fastapi import FastAPI, Request
from fastapi.responses import Response
from fastapi.middleware.cors import CORSMiddleware
from starlette.requests import ClientDisconnect
from dotenv import load_dotenv

# Before the core imports, so a value that exists only in backend/.env is in
# the environment when they read it. load_dotenv never overrides a variable
# already set.
load_dotenv()

# Render's stdout is not a terminal, so print() is block-buffered by default
# and log lines arrive late and in clusters. Flush every line.
sys.stdout.reconfigure(line_buffering=True)


app = FastAPI(title="Tnega API")

# Origins allowed to read responses in a browser: the site, its apex and the
# Vite dev server. CORS binds browsers only; it is not access control.

_DEFAULT_ORIGINS = [
    "https://www.tnega.app",
    "https://tnega.app",
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
]
_extra = os.environ.get("CORS_ALLOWED_ORIGINS", "")
ALLOWED_ORIGINS = _DEFAULT_ORIGINS + [
    o.strip() for o in _extra.split(",") if o.strip()
]

from core.env_caps import cap_from_env

# A cap on every request body, 256 KB by default (API_MAX_BODY_BYTES). A
# declared Content-Length over it is refused with 413 before a byte is read; a
# chunked body is counted as it arrives. /mcp keeps its own smaller cap.

API_MAX_BODY_BYTES = cap_from_env("API_MAX_BODY_BYTES", 262_144)
BODY_CAP_PER_PATH: dict[str, int] = {}


class _BodyOverCap(Exception):
    """Raised from receive() once the running count passes the cap."""


class BodyCap:
    """Pure ASGI, so nothing is buffered on the way through: the body reaches
    the handler chunk by chunk exactly as it would without this."""

    def __init__(self, app, default_cap: int, per_path: dict[str, int] | None = None):
        self.app = app
        self.default_cap = default_cap
        self.per_path = dict(per_path or {})

    @staticmethod
    async def _refuse(send, status: int, body: dict) -> None:
        raw = json.dumps(body).encode()
        await send({"type": "http.response.start", "status": status, "headers": [
            (b"content-type", b"application/json"),
            (b"content-length", str(len(raw)).encode()),
            (b"connection", b"close"),
        ]})
        await send({"type": "http.response.body", "body": raw})

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return
        path = scope.get("path") or ""
        method = scope.get("method") or ""
        cap = self.per_path.get(path, self.default_cap)
        too_large = {"detail": f"Request body is larger than {cap} bytes.",
                     "error": "too_large", "limit_bytes": cap}

        declared = [v for k, v in scope.get("headers") or [] if k == b"content-length"]
        if declared:
            try:
                lengths = {int(v) for v in declared}
            except ValueError:
                lengths = None
            if not lengths or len(lengths) != 1 or min(lengths) < 0:
                await self._refuse(send, 400, {"detail": "Invalid Content-Length header.",
                                                "error": "bad_content_length"})
                return
            if lengths.pop() > cap:
                await self._refuse(send, 413, too_large)
                return

        state = {"received": 0, "over": False, "started": False, "refused": False,
                 "gone": False}

        async def capped_receive():
            if state["over"]:
                raise _BodyOverCap
            message = await receive()
            if message["type"] == "http.disconnect":
                state["gone"] = True
            elif message["type"] == "http.request":
                state["received"] += len(message.get("body") or b"")
                if state["received"] > cap:
                    state["over"] = True
                    raise _BodyOverCap
            return message

        async def guarded_send(message):
            if state["refused"]:
                return
            if message["type"] == "http.response.start" and not state["started"]:
                if state["over"]:
                    state["refused"] = True
                    await self._refuse(send, 413, too_large)
                    return
                state["started"] = True
            await send(message)

        try:
            await self.app(scope, capped_receive, guarded_send)
        except _BodyOverCap:
            pass
        except ClientDisconnect:
            state["gone"] = True
        if state["gone"]:
            if not scope.get("body_cap.disconnect_logged"):
                print(f"[body] client disconnected mid-body: {method} {path} "
                      f"after {state['received']} bytes", flush=True)
            return
        if state["over"] and not state["refused"]:
            if state["started"]:
                print(f"[body] {method} {path} passed the {cap}-byte cap after its "
                      f"response had started; the connection is closed unfinished",
                      flush=True)
            else:
                await self._refuse(send, 413, too_large)


app.add_middleware(BodyCap, default_cap=API_MAX_BODY_BYTES, per_path=BODY_CAP_PER_PATH)


import time

from core import rate_limit as rate_limit_mod

RATE_LIMIT_PER_MINUTE = rate_limit_mod.per_minute_from_env()
RATE_LIMIT_IP_RULE, _rate_rule_warning = rate_limit_mod.ip_rule_from_env()
RATE_LIMIT_EXEMPT = rate_limit_mod.exempt_from_env()
RATE_LIMITER = (rate_limit_mod.PerKeyLimiter(
    RATE_LIMIT_PER_MINUTE,
    max_keys=cap_from_env("RATE_LIMIT_MAX_IPS", rate_limit_mod.DEFAULT_MAX_KEYS))
    if RATE_LIMIT_PER_MINUTE else None)


class RateLimit:
    """Pure ASGI. A request that passes is handed on untouched."""

    def __init__(self, app, limiter, rule, exempt):
        self.app = app
        self.limiter = limiter
        self.rule = rule
        self.exempt = exempt
        self._logged_at = 0.0
        self._refused_since_log = 0
        self._unknown_logged_at = 0.0
        self._unknown_since_log = 0

    def _log_refusal(self) -> None:
        self._refused_since_log += 1
        now = time.monotonic()
        if now - self._logged_at >= 60:
            print(f"[ratelimit] refused {self._refused_since_log} request(s) in the "
                  f"last minute or so; {len(self.limiter)} addresses held, "
                  f"{self.limiter.evicted} evicted since start", flush=True)
            self._logged_at = now
            self._refused_since_log = 0

    def _log_unknown(self, source: str) -> None:
        self._unknown_since_log += 1
        now = time.monotonic()
        if now - self._unknown_logged_at >= 60:
            print(f"[ratelimit] {self._unknown_since_log} request(s) in the last minute "
                  f"or so had no usable {self.rule.describe()} and shared the "
                  f"'{rate_limit_mod.UNKNOWN_KEY}' bucket (latest: {source})", flush=True)
            self._unknown_logged_at = now
            self._unknown_since_log = 0

    def _pace(self) -> str:
        n = self.limiter.per_minute
        if n % 60 == 0:
            return f"{n // 60} a second"
        return f"one every {60 / n:.2f} s"

    async def __call__(self, scope, receive, send):
        if (self.limiter is None or scope["type"] != "http"
                or scope.get("method") == "OPTIONS"
                or (scope.get("path") or "") in self.exempt):
            await self.app(scope, receive, send)
            return
        client = scope.get("client")
        key, source = rate_limit_mod.client_key(scope.get("headers") or [],
                                                client[0] if client else None, self.rule)
        if key == rate_limit_mod.UNKNOWN_KEY:
            self._log_unknown(source)
        wait = self.limiter.take(key)
        if not wait:
            await self.app(scope, receive, send)
            return
        self._log_refusal()
        seconds = self.limiter.retry_after(wait)
        raw = json.dumps({
            "detail": f"Too many requests from this address: bursts of "
                      f"{self.limiter.per_minute}, then {self._pace()}. "
                      f"Retry in {seconds} s.",
            "error": "rate_limited",
            "retry_after_seconds": seconds,
        }).encode()
        headers = [(b"content-type", b"application/json"),
                   (b"content-length", str(len(raw)).encode()),
                   (b"retry-after", str(seconds).encode())]
        if any(k in (b"content-length", b"transfer-encoding") and v not in (b"0",)
               for k, v in scope.get("headers") or []):
            headers.append((b"connection", b"close"))
        await send({"type": "http.response.start", "status": 429, "headers": headers})
        await send({"type": "http.response.body", "body": raw})


app.add_middleware(RateLimit, limiter=RATE_LIMITER, rule=RATE_LIMIT_IP_RULE,
                   exempt=RATE_LIMIT_EXEMPT)

if _rate_rule_warning:
    print(f"[ratelimit] {_rate_rule_warning}", flush=True)
if RATE_LIMITER is None:
    print("[ratelimit] off (RATE_LIMIT_PER_IP_PER_MINUTE=0)", flush=True)
else:
    print(f"[ratelimit] pid {os.getpid()}: bursts of {RATE_LIMITER.per_minute} per "
          f"address, refilled over a minute; address from "
          f"{RATE_LIMIT_IP_RULE.describe()} (the shared '{rate_limit_mod.UNKNOWN_KEY}' "
          f"bucket when that is absent or unreadable); at most {RATE_LIMITER.max_keys} "
          f"addresses held; exempt: {RATE_LIMIT_EXEMPT.describe()}. This table is this "
          f"process's own: with N worker processes the real limit is N x "
          f"{RATE_LIMITER.per_minute}, and N is the number of distinct pids on this "
          f"line in the log", flush=True)

if os.environ.get("RATE_LIMIT_IP_DEBUG", "").strip().lower() in ("1", "true", "yes", "on"):
    @app.get("/api/debug/client-ip", include_in_schema=False)
    async def debug_client_ip(request: Request):
        return rate_limit_mod.explain(request.scope.get("headers") or [],
                                      request.client.host if request.client else None,
                                      RATE_LIMIT_IP_RULE)
    print("[ratelimit] RATE_LIMIT_IP_DEBUG is set: GET /api/debug/client-ip is "
          "mounted", flush=True)


app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["Retry-After"],
)


@app.get("/api/health")
async def health():
    return {"ok": True}


# The MCP host (mcp.tnega.app) serves its own icons and a one-page answer at
# "/", so a client that shows a server's favicon has one to show.
_ICON_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets")
_ICONS = {
    "/favicon.ico": ("favicon.ico", "image/x-icon"),
    "/icon-192.png": ("icon-192.png", "image/png"),
    "/icon-512.png": ("icon-512.png", "image/png"),
}


def _icon_route(path: str, fname: str, mime: str) -> None:
    try:
        with open(os.path.join(_ICON_DIR, fname), "rb") as fh:
            body = fh.read()
    except OSError:
        return

    async def serve() -> Response:
        return Response(content=body, media_type=mime,
                        headers={"Cache-Control": "public, max-age=86400"})

    app.add_api_route(path, serve, methods=["GET"], include_in_schema=False)


for _p, (_f, _m) in _ICONS.items():
    _icon_route(_p, _f, _m)


_ROOT_HTML = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Tnega MCP server</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Tnega's hosted MCP server: what a tokenized stock really costs to buy, on every chain. Read only, no key, no account.">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png">
<link rel="apple-touch-icon" href="/icon-192.png">
</head><body style="font:16px/1.5 system-ui;max-width:34rem;margin:4rem auto;padding:0 1rem">
<img src="/icon-192.png" width="96" height="96" alt="Tnega" style="border-radius:20px">
<h1>Tnega MCP server</h1>
<p>Endpoint: <code>https://mcp.tnega.app/mcp</code>. Free, read only, no key and no account.</p>
<p><a href="https://www.tnega.app/finance/ai">How to use it with your assistant</a></p>
</body></html>"""


@app.get("/", include_in_schema=False)
async def _mcp_host_root() -> Response:
    return Response(content=_ROOT_HTML, media_type="text/html; charset=utf-8",
                    headers={"Cache-Control": "public, max-age=3600"})


# ── tokenized equities ───────────────────────────────────────────────────────
# /api/te/list, /underlying, /curve, /aave-v4, /status: the stored costs.
# /api/baskets/*: baskets of tokenized stocks, priced from the same costs.
from te.router import router as te_router  # noqa: E402
from te.baskets_router import router as baskets_router  # noqa: E402

app.include_router(te_router)
app.include_router(baskets_router)

# /api/sign/*: the signing page's read of an order prepared through MCP
# (tnega_prepare_buy / tnega_prepare_sell). The order is in the id; nothing
# is stored and nothing is signed here.
from te.sign_router import router as sign_router  # noqa: E402

app.include_router(sign_router)

# POST /api/wallet/holdings and /api/wallet/trades: the Dashboard's tokenized
# stocks and ETFs for the connected address, read on chain. The address is in
# the body, so it is not written to access logs.
from te.wallet_router import router as wallet_holdings_router  # noqa: E402

app.include_router(wallet_holdings_router)

# /api/te/summary, /search, /controls: the static, versioned universe
# (data/te_universe.json.gz), loaded once off the event loop.
from te_api.router import build_router as build_te_router  # noqa: E402

app.include_router(build_te_router())


# ── MCP ──────────────────────────────────────────────────────────────────────
# A second transport over the same service layer, mounted here rather than run
# as a service of its own. If it does not import, the rest of the API is
# unaffected.
try:
    from mcp_server.router import build_router as build_mcp_router

    app.include_router(build_mcp_router())
    print("[mcp] mounted at POST /mcp", flush=True)
except Exception as _mcp_error:  # noqa: BLE001
    print(f"[mcp] not mounted ({type(_mcp_error).__name__}: {_mcp_error})", flush=True)
