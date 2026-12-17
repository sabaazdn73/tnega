# Contracts

Solidity 0.8.24, built with Foundry. One contract, and it is never deployed.

| Contract | Used by |
|---|---|
| [`TnegaSwapProbe`](src/TnegaSwapProbe.sol) | The cost engine (`backend/core/te/probe.py`). Its runtime is injected by an `eth_call` state override: it runs each venue's own swap code at a pinned block and reverts before any token moves, so no balance, approval or key is needed. Covers concentrated-liquidity pools (Uniswap V3 and its forks, Aerodrome Slipstream, Algebra), Uniswap V4 and PancakeSwap Infinity CL |

## The probe's bytecode

The backend carries the probe's runtime and its hashes in
`backend/core/te/probe_bytecode.py`; `backend/scripts/te_cost_selfcheck.py`
checks them against the source. The `probe` profile in `foundry.toml` builds it
reproducibly (EVM paris, no metadata):

```
FOUNDRY_PROFILE=probe forge build src/TnegaSwapProbe.sol
```
