"""
rpc.py

The BSC mainnet RPC resolver and rpc_post(), used by core/bnb_usd.py to read
the BNB/USD price on chain for gas costs.

rpc_post() tries the primary (BSC_MAINNET_RPC_URL, or a keyless bloXroute
gateway when that is unset) with a short timeout, and on a transport error,
a 5xx, a 429 or a rate-limit or internal-error code in the JSON-RPC body
(-32005, -32603) retries the same request against Infura (INFURA_API_KEY).
A 4xx other than 429 is a rejection of the request itself and is not retried.
"""

import os

import httpx

# Keyless bloXroute BSC gateway, used when BSC_MAINNET_RPC_URL is unset. The
# public bsc-dataseed node rate-limits and is slow beyond single calls.
_FALLBACK_RPC_URL = "https://bsc.rpc.blxrbdn.com"

# A real, short per-attempt timeout, a few seconds, not a stall, so a
# slow/unreachable primary doesn't make every on-chain read wait the
# default 20s+ some callers configure before rpc_post() ever tries the
# backup.
_PRIMARY_TIMEOUT_SECONDS = 5.0


# JSON-RPC error codes that say "this node, now", not "this request":
# -32005 is a rate limit or a range limit (Infura sends it inside a 429),
# -32603 an internal error. Infura BSC answered -32603 intermittently in the
# 2026-09-26 RPC matrix, and a rate limit can also arrive inside HTTP 200.
# Another node may well answer these, so they fail over like a 5xx does.
_TRANSIENT_RPC_CODES = {-32005, -32603, 429}


def _is_transient_error(err) -> bool:
    if not isinstance(err, dict):
        return False
    if err.get("code") in _TRANSIENT_RPC_CODES:
        return True
    msg = str(err.get("message", "")).lower()
    return "rate limit" in msg or "too many requests" in msg


def is_transient_response(resp: httpx.Response) -> bool:
    """True when a different endpoint could plausibly answer this request:
    HTTP 429, any 5xx, or a JSON-RPC error with a transient code inside any
    status (for a batch, any element). A deterministic rejection (a revert,
    a malformed request) is not transient and is returned to the caller."""
    if resp.status_code == 429 or resp.status_code >= 500:
        return True
    try:
        body = resp.json()
    except ValueError:
        return False
    items = body if isinstance(body, list) else [body]
    return any(isinstance(b, dict) and _is_transient_error(b.get("error")) for b in items)


def get_bsc_rpc_url() -> str:
    """The one, real, current BSC mainnet RPC URL every backend on-chain
    read should use. env override takes priority; falls back to a
    real, already-proven-working bloXroute gateway (see module docstring),
    not the public bsc-dataseed node."""
    return os.environ.get("BSC_MAINNET_RPC_URL") or _FALLBACK_RPC_URL


def get_bsc_fallback_rpc_url() -> str | None:
    """The Infura BSC endpoint, or None if INFURA_API_KEY genuinely
    isn't configured (in which case rpc_post() below is just the real
    primary, same as before this upgrade, a missing key never breaks
    anything, it just means no backup exists yet)."""
    key = os.environ.get("INFURA_API_KEY")
    return f"https://bsc-mainnet.infura.io/v3/{key}" if key else None


async def rpc_post(client: httpx.AsyncClient, payload: dict, *, timeout: float = _PRIMARY_TIMEOUT_SECONDS) -> httpx.Response:
    """POST a JSON-RPC payload to BSC mainnet, the primary
    first, with a real, automatic fallback to Infura (if configured) on a
    primary failure. Returns the raw httpx.Response so callers
    keep doing their own real `raise_for_status()` / `.json()` /
    `body.get("error")` handling exactly as before; this only adds real
    URL-level failover underneath, never changes what a caller does with
    a response once it has one.

    A failure that triggers the backup: any httpx-level exception
    (a timeout, connection error, DNS failure) from the primary, a
    HTTP 5xx or 429, or a transient JSON-RPC error code in the body
    (is_transient_response). Any other 4xx is returned immediately, no
    failover, that's the primary node correctly rejecting a malformed
    request, not a reliability problem. If every URL fails, the
    last response (or the last exception, if none of them even
    returned a response) is surfaced, so a caller's own error handling
    sees a genuine, failure, never a silently swallowed one."""
    urls = [get_bsc_rpc_url()]
    backup = get_bsc_fallback_rpc_url()
    if backup:
        urls.append(backup)

    last_resp: httpx.Response | None = None
    last_exc: Exception | None = None
    for url in urls:
        try:
            resp = await client.post(url, json=payload, timeout=timeout)
        except httpx.HTTPError as exc:
            last_exc = exc
            continue
        if is_transient_response(resp):
            last_resp = resp
            continue
        return resp
    if last_resp is not None:
        return last_resp
    raise last_exc
