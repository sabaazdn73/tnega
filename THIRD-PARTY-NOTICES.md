# Third-party notices

What this project depends on, under what terms, and the one question that is
still open. Checked against the installed licence texts and the npm registry on
2026-09-16 rather than from memory.

## The open question: ua-parser-js

`ua-parser-js@2.0.10` is AGPL-3.0-or-later. It is not a direct dependency: it
arrives through `@rainbow-me/rainbowkit@2.2.11`, which requires `^2.0.9`, and
through `react-device-detect`. It reaches the browser in the built bundle.

AGPL section 13 extends the source obligation to people who interact with the
software over a network, so a hosted site has no internal-use exemption. This
is recorded here as unresolved rather than described as satisfied.

The routes, in the order they cost least:

1. An npm `overrides` entry pinning `ua-parser-js` to `1.0.x`, which is MIT.
   The relicence happened at the 2.x boundary. RainbowKit's declared range is
   `^2.0.9`, so this is an override against a stated requirement and the
   RainbowKit paths that use it need testing.
2. The author sells permissive editions, which is the intended alternative to
   the AGPL edition.
3. License this project under AGPL.

Whichever is chosen should be recorded here as a decision, with its date.

## Everything else

Frontend: React, viem, wagmi, RainbowKit, TanStack Query, the Solana wallet
adapter and web3.js, mermaid and the rest are MIT or Apache-2.0, except
lucide-react and qrcode.react, which are ISC. The code town's vendored
three.js (`frontend/public/town/vendor/`) is MIT.

Backend: FastAPI, pydantic, python-dotenv, eth-abi, eth-utils and eth-hash
are MIT; uvicorn, starlette and httpx are BSD-3-Clause; motor and pymongo are
Apache-2.0; certifi is MPL-2.0. The weak copyleft one runs server side and is
never conveyed to a user, so MPL section 3.2 is not triggered by serving an
HTTP API from it.

Fonts: Hanken Grotesk and Newsreader are under the SIL Open Font License 1.1;
each licence text sits beside its font files (`frontend/public/fonts/` and
`frontend/public/photography/fonts/`).

Contracts: this project's own `TnegaSwapProbe.sol` carries an MIT SPDX
header.

## Other people's work that is not a dependency

Every tokenized stock and ETF Tnega reads is its issuer's contract, and every
pool is its venue's. Company and fund issuer logos are from Wikimedia Commons
under the licences listed on the Data sources page; xStocks' token images are
xStocks'. Each is shown to identify its owner.
