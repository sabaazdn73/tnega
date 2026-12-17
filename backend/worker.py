"""
worker.py

Entrypoint for the Render background worker. Two loops in one process:

  te_cost_loop     every 15 minutes, the cost of buying each tokenized stock
                   and ETF on each EVM chain (core/te/cost_worker.run_cycle)
  te_solana_loop   the same for Solana, one pass after another with a pause
                   (core/te/cost_worker.run_solana_cycle)

Both are off unless TE_COST_ENABLED=1; TE_SOLANA_ENABLED=0 turns the Solana
loop off on its own. What they store is what /api/te/* and the MCP server read.
"""

import asyncio
import logging
import os
import time

from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("worker")
logging.getLogger("httpx").setLevel(logging.WARNING)


TE_COST_INTERVAL_SECONDS = 15 * 60


async def te_cost_loop() -> None:
    if os.environ.get("TE_COST_ENABLED") != "1":
        log.info("[te-cost] TE_COST_ENABLED is not 1, cost refresh loop idle.")
        return
    from core.te.cost_store import get_store
    from core.te.cost_worker import run_cycle
    log.info("[te-cost] cost refresh loop starting, every %ss.", TE_COST_INTERVAL_SECONDS)
    while True:
        started = time.time()
        try:
            summary = await run_cycle(get_store())
            log.info("[te-cost] cycle done: %s", summary)
        except Exception:
            log.exception("[te-cost] cycle failed")
        await asyncio.sleep(max(60.0, TE_COST_INTERVAL_SECONDS - (time.time() - started)))


TE_SOLANA_PAUSE_SECONDS = 120


async def te_solana_loop() -> None:
    if os.environ.get("TE_COST_ENABLED") != "1" or os.environ.get("TE_SOLANA_ENABLED") == "0":
        log.info("[te-cost] Solana cost loop idle (needs TE_COST_ENABLED=1, and TE_SOLANA_ENABLED not 0).")
        return
    from core.te.cost_store import get_store
    from core.te.cost_worker import run_solana_cycle
    log.info("[te-cost] Solana cost loop starting.")
    while True:
        try:
            summary = await run_solana_cycle(get_store())
            log.info("[te-cost] solana pass done: %s", summary)
        except Exception:
            log.exception("[te-cost] solana pass failed")
        await asyncio.sleep(TE_SOLANA_PAUSE_SECONDS)


async def main() -> None:
    log.info("Worker starting: tokenized-equity cost refresh (EVM chains and Solana), if enabled.")
    await asyncio.gather(te_cost_loop(), te_solana_loop())


if __name__ == "__main__":
    start = time.time()
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        log.info("Worker stopped after %.0fs.", time.time() - start)
