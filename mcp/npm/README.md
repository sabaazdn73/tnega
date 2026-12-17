<img src="https://www.tnega.app/fendi-head-512.png" alt="" width="112" align="right" />

# tnega-mcp

Adds [Tnega](https://www.tnega.app)'s MCP server to your client.

```
npx tnega-mcp
```

That is the whole install. No key, no account, no sign-up.

## What it does

Writes one config entry, by asking Claude Code's own CLI to write it. It starts
no server, installs no dependency, and runs nothing afterwards. Tnega's MCP
server is hosted and reached over HTTP, so there is nothing to run on your
machine. `bin/tnega-mcp.js` has no dependencies and is short enough to read
before you run it.

```
npx tnega-mcp --print         the config, to paste yourself
npx tnega-mcp --scope user    every project, not just this one
```

Run it twice and it says the server is already configured and changes nothing.
For a client other than Claude Code, `--print` gives you the entry and the
endpoint; where that entry belongs differs per client, and this package only
claims the path it has checked.

## What it connects you to

Eight tools. Five read the two datasets below: `tnega_catalogue`,
`tnega_resolve`, `tnega_get`, `tnega_list` and `tnega_summary`. Two prepare an
order for you to sign, `tnega_prepare_buy` and `tnega_prepare_sell`, and one
reads a wallet's holdings, `tnega_wallet_holdings`. Start with
`tnega_catalogue`, which lists every dataset, the keys each accepts, and its
live coverage.

| | |
|---|---|
| `tokenized_equities` | tokenized stocks and ETFs, every issuer's version on each chain side by side, with what a 1,000 or 10,000 USD buy costs, simulated on the pools at a stated block on the EVM chains and quoted through Jupiter at a stated slot on Solana; transfer controls and who may hold each, in the issuer's own words |
| `baskets.curated` | fixed example baskets of tokenized stocks and ETFs, each leg priced from the same measurements; not recommendations |

No counts are printed here on purpose. They move, a README cannot re-read
itself, and a figure that cannot be refreshed is the thing this project exists
to argue against. `tnega_catalogue` carries the current ones.

## Preparing an order, which you sign yourself

`tnega_prepare_buy` and `tnega_prepare_sell` prepare an order for a tokenized
stock on Ethereum, Base, Arbitrum, BNB Chain, Robinhood Chain or HyperEVM, or
on Solana: the version with the lowest measured all-in cost (or the one you
name), a route quoted by LI.FI (or by Jupiter on Solana, paid in USDC) and
labelled with its source and the time it was taken, an approval for the exact
amount where one is needed and never an unlimited one, and a link to
tnega.app/sign. That page shows the whole order, quotes again, checks the
transaction before offering it, and asks your own wallet to sign; nothing
happens unless you sign.
The link expires after ten minutes. `tnega_wallet_holdings` reads which
listed tokenized stocks a wallet holds, on chain.

## It reads, and the protocol says so

Every tool declares `readOnlyHint: true` and `destructiveHint: false`, so a
client can establish that this server writes nothing before it calls anything,
rather than taking the claim from a page. The server holds no user's key and
no wallet, signs no transaction, and cannot spend or hire. The keys it does
hold are its own: one that signs the order links so they cannot be edited,
and optionally a LI.FI API key. The order tools prepare; only your wallet
signs.

`openWorldHint` is set per tool: false on `tnega_resolve`, which reads stored
data only, and true on the rest.

## Every answer carries its coverage

A measurement with nothing behind it returns a stated reason rather than a
zero. Each dataset carries its own caveats: what a figure does not mean, how it
was counted, and where it has been wrong before. Some of those caveats record
findings this project published and then withdrew, because a withdrawal is
worth more than a clean number.

## The rest of Tnega Finance

This package adds the MCP server to a client. The site is
[tnega.app/finance](https://www.tnega.app/finance): tokenized stocks and ETFs
with what each version costs to buy, issuer controls, baskets (My ETFs), and a
dashboard of a wallet's holdings. [Use with AI](https://www.tnega.app/finance/ai)
covers this server.

## Licence

MIT
