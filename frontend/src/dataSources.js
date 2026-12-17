// dataSources.js
//
// The external services Tnega Finance depends on, read by the attribution
// page (DataSourcesPage.jsx), web and mobile. Every entry is wired into code
// that is in this repository, not listed because it sounds plausible:
//   - LI.FI:         backend/core/te/lifi_quote.py, the quote for a prepared
//                    order, and the Buy and Sell tabs (trade/)
//   - Jupiter:       backend/core/te/solana_cost.py and prepare_solana.py,
//                    Solana costs and orders
//   - PancakeSwap v3: the BNB/USD price, read on BNB Chain by the backend
//                    (backend/core/bnb_usd.py): the 30-minute average of the
//                    WBNB/USDT pool's own oracle
//   - bloXroute and Infura: the BNB Chain RPC behind that read, and its
//                    failover (backend/core/rpc.py)
//   - MongoDB Atlas: the cost store (backend/core/te/cost_store.py)
//   - Render, Vercel: where the API and the site run
//   - the block explorers: the links beside each token
//   - xStocks and Wikimedia Commons: the instrument logos
//                    (frontend/scripts/build_logos.py)
//
// Logos: each provider's own favicon, fetched from its own domain.
//
// `status` is one of: live, partial, inactive, analysis. See DataSourcesPage
// for what each means.
export const DATA_SOURCES = [
  {
    name: 'LI.FI',
    status: 'live',
    statusNote: 'Public API; a key, when set, only raises the rate limit.',
    url: 'https://li.fi',
    logo: 'https://li.fi/favicon.ico',
    description: 'The route and quote for an order on an EVM chain: the one an MCP order is prepared with, and the one the Buy and Sell tabs ask for.',
  },
  {
    name: 'Jupiter',
    status: 'live',
    statusNote: 'Public quote API.',
    url: 'https://jup.ag',
    logo: 'https://jup.ag/favicon.ico',
    description: 'Quotes on Solana: the cost of buying a Solana version, and the route of a Solana order.',
  },
  {
    name: 'PancakeSwap v3',
    status: 'live',
    statusNote: 'Read on BNB Chain by our server; no API key needed.',
    url: 'https://pancakeswap.finance',
    logo: 'https://pancakeswap.finance/favicon.ico',
    description: 'The BNB/USD price used for BNB Chain gas costs and BNB balances: the 30-minute average of the WBNB/USDT pool, read from the pool on chain, in USDT taken at one US dollar.',
  },
  {
    name: 'bloXroute',
    status: 'live',
    statusNote: '',
    url: 'https://bloxroute.com',
    logo: 'https://bloxroute.com/favicon.ico',
    description: 'The BNB Chain RPC behind the BNB/USD read.',
  },
  {
    name: 'Infura',
    url: 'https://infura.io',
    logo: 'https://www.infura.io/favicon.ico',
    description: 'Backup blockchain connection, used only when the primary one fails.',
    status: 'live',
    statusNote: 'Failover only.',
  },
  {
    name: 'MongoDB Atlas',
    url: 'https://www.mongodb.com/atlas',
    logo: 'https://www.mongodb.com/favicon.ico',
    description: 'Where the cost measurements are stored.',
    status: 'live',
    statusNote: 'Its freshness is on /status.',
  },
  {
    name: 'Render',
    url: 'https://render.com',
    logo: 'https://render.com/favicon.ico',
    description: 'Runs the API, the MCP server and the cost refresh.',
    status: 'live',
    statusNote: '',
  },
  {
    name: 'Vercel',
    url: 'https://vercel.com',
    logo: 'https://vercel.com/favicon.ico',
    description: 'Serves this site.',
    status: 'live',
    statusNote: '',
  },
  {
    name: 'Etherscan',
    url: 'https://etherscan.io',
    logo: 'https://etherscan.io/favicon.ico',
    description: 'Explorer links for Ethereum.',
    status: 'live',
    statusNote: '',
  },
  {
    name: 'BscScan',
    url: 'https://bscscan.com',
    logo: 'https://bscscan.com/favicon.ico',
    description: 'Explorer links for BNB Chain.',
    status: 'live',
    statusNote: '',
  },
  {
    name: 'Arbiscan',
    url: 'https://arbiscan.io',
    logo: 'https://arbiscan.io/favicon.ico',
    description: 'Explorer links for Arbitrum.',
    status: 'live',
    statusNote: '',
  },
  {
    name: 'Basescan',
    url: 'https://basescan.org',
    logo: 'https://basescan.org/favicon.ico',
    description: 'Explorer links for Base.',
    status: 'live',
    statusNote: '',
  },
  {
    name: 'HyperEVMScan',
    url: 'https://hyperevmscan.io',
    logo: 'https://hyperevmscan.io/favicon.ico',
    description: 'Explorer links for HyperEVM.',
    status: 'live',
    statusNote: '',
  },
  {
    name: 'Solscan and Solana Explorer',
    url: 'https://solscan.io',
    logo: 'https://solscan.io/favicon.ico',
    description: 'Explorer links for Solana, and the receipt program on Solana devnet.',
    status: 'live',
    statusNote: '',
  },
  {
    name: 'Blockscout',
    url: 'https://robinhoodchain.blockscout.com',
    logo: 'https://robinhoodchain.blockscout.com/favicon.ico',
    description: "Robinhood Chain's block explorer, used for its links.",
    status: 'live',
    statusNote: '',
  },
  // Fetched once by frontend/scripts/build_logos.py and served from this
  // site; a visitor's browser calls neither for a logo.
  {
    name: 'xStocks token images',
    url: 'https://api.xstocks.fi/api/v2/public/assets',
    logo: 'https://xstocks.fi/favicon.ico',
    description: 'The token image xStocks publishes for each of its own tokens, shown for an xStocks version only.',
    status: 'live',
    statusNote: 'From the issuer\u2019s public asset list, field `logo`. Not shown for another issuer\u2019s version of the same stock. Display during the proof-of-concept phase; written permission is to be asked before commercial launch.',
  },
  {
    name: 'Wikimedia Commons, through Wikidata',
    url: 'https://commons.wikimedia.org',
    logo: 'https://commons.wikimedia.org/static/favicon/commons.ico',
    description: 'Company logos for the stocks listed, found through each company\u2019s Wikidata item (its US stock-exchange listing and its logo, property P154), a few matched by hand; for an ETF, its fund issuer\u2019s mark (State Street, iShares by BlackRock, Vanguard, ProShares).',
    status: 'live',
    statusNote: 'Only files Commons marks as public domain or under a free licence are used; each file\u2019s licence, author and trademark note are listed below. Logos are trademarks of their owners and shown only to identify the company or fund issuer. Invesco and USCF have no freely licensed logo file, so their funds show initials.',
  },
];
