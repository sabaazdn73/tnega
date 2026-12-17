# Deployed contracts

The contracts and programs Tnega Finance uses, in one place.

## Written for this project

| Contract | Chain | Address | Deployed |
|---|---|---|---|
| [`TnegaSwapProbe`](https://github.com/sabaazdn73/tnega/blob/main/contracts/src/TnegaSwapProbe.sol) | Any EVM chain read | None | Never. The cost engine (`backend/core/te/probe.py`) injects its runtime into an `eth_call` with a state override, runs each venue's own swap code at a pinned block, and reverts before any token moves |
| Tnega Receipt (Anchor, version 2) | Solana devnet | [`6Nzn82QGVZTiU3iv26ZT9UKQFfyYyjyCoWqUZJ5LLrxP`](https://explorer.solana.com/address/6Nzn82QGVZTiU3iv26ZT9UKQFfyYyjyCoWqUZJ5LLrxP?cluster=devnet) | Yes, on devnet only. Source and tests in [`solana/tnega-receipt/`](https://github.com/sabaazdn73/tnega/tree/main/solana/tnega-receipt). See [Tnega Receipt on Solana](receipt.md) |

The probe's runtime and its hashes are committed in
`backend/core/te/probe_bytecode.py`, and `backend/scripts/te_cost_selfcheck.py`
checks them against the source. The `probe` profile in `contracts/foundry.toml`
builds it reproducibly (EVM paris, no metadata).

## Not ours

Every tokenized stock and ETF is the issuer's own contract on its own chain,
and every pool is the venue's. Tnega reads them and deploys nothing beside
them. Which contracts each version was read from, and at which block, is in
[Tokenized equity measurements and their provenance](tokenized-equity-measurements.md).
