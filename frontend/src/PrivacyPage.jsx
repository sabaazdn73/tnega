// PrivacyPage.jsx
//
// The privacy policy for Tnega Finance: the website (tnega.app/finance) and
// the MCP server (mcp.tnega.app). Every claim below has a line of code behind
// it; if the site or the server ever does more than this, this page is wrong
// and has to change in the same commit. A policy that claims less than the
// code does is as wrong as one that claims more.
//
// Rendered as a standalone route, like /status and /data-sources, so it is
// reachable without the app shell. Web and mobile share it: App.jsx returns
// this component for /privacy before it picks between the two shells.

import React, { useEffect } from 'react';
import StandaloneBar from './shell/StandaloneBar';
import { BUY_LIVE } from './trade/buyLive';
import { TRADE_CHAIN_IDS } from './trade/tradeLive';
import { BUY_CHAINS } from './trade/chains';

// The buy flow's paragraph, and the three chains it adds to sign-in, exist
// only while the Buy panel is shown (trade/buyLive.js).
const BUY_SHOWN = BUY_LIVE;
// The Buy and Sell tabs on a stock's page, on the chains switched on in
// trade/tradeLive.js, named from the same list.
// In the order the site lists chains elsewhere, not by number.
const TRADE_ORDER = [1, 8453, 42161, 56, 4663, 999];
const TRADE_IDS = TRADE_ORDER.filter((id) => TRADE_CHAIN_IDS.includes(id));
const TRADE_CHAIN_NAMES = TRADE_IDS.map((id) => BUY_CHAINS[id]?.name).filter(Boolean);
// Who the tabs' reads go to on each chain: the endpoint lists in wagmiConfig.js
// (ETHEREUM_RPCS, BASE_READ_RPCS, ARBITRUM_RPCS, the BNB Chain transport in
// rpcTransport.js, ROBINHOOD_RPCS, HYPEREVM_RPCS), in the order they are asked.
const TRADE_RPC_WORDS = {
  1: 'on Ethereum, PublicNode (ethereum-rpc.publicnode.com), with eth.merkle.io as a backup',
  8453: 'on Base, Base\'s public endpoint, then, when it fails or turns a request away (for example when it is rate limited), PublicNode, dRPC (base.drpc.org), 1RPC (1rpc.io) and Blast (base-mainnet.public.blastapi.io) in that order, the whole list tried up to three more times if all five fail',
  42161: 'on Arbitrum, Arbitrum\'s public endpoint (arb1.arbitrum.io), with dRPC (arbitrum.drpc.org) as a backup',
  56: 'on BNB Chain, bloXroute, with Infura as a backup where it is configured',
  4663: 'on Robinhood Chain, Robinhood Chain\'s public endpoint, with PublicNode as a backup',
  999: 'on HyperEVM, Hyperliquid\'s public endpoint (rpc.hyperliquid.xyz), with no backup',
};
const TRADE_RPC_LIST = TRADE_IDS.map((id) => TRADE_RPC_WORDS[id]).filter(Boolean);
/** "a, b and c". */
const listText = (xs, sep = ', ') => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(sep)}${sep === ', ' ? ' and ' : '; and '}${xs[xs.length - 1]}`);

const UPDATED = '17 December 2026';
const API = 'https://agents-marketplace-q3k4.onrender.com';
const CONTACT = 'sabaazad93@gmail.com';

function Section({ title, id, children }) {
  return (
    <section id={id} className="mb-8 scroll-mt-6">
      <h2 className="text-base font-semibold mb-2">{title}</h2>
      <div className="text-sm text-muted space-y-3 leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage({ onBack }) {
  // A link to one section (/privacy#website) opens at that section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return (
    <div className="min-h-screen bg-page text-fg">
      <div className="max-w-[1400px] mx-auto px-6 py-10">
        <StandaloneBar onBack={onBack} />

        <h1 className="text-2xl font-bold mb-1">Privacy</h1>
        <p className="text-sm text-muted mb-8">
          For the website, tnega.app/finance, and the MCP server, mcp.tnega.app. Last updated {UPDATED}.
        </p>

        <Section id="website" title="The website">
          <p>
            There is no account, no email address and no password. The site sets no cookies of its
            own and runs no analytics or advertising script.
          </p>
          <p>
            The pages are served by Vercel, which receives each request as any web host does. The
            figures come from our server at {API}, hosted on Render behind Cloudflare. Your browser
            asks it for lists and measurements; those requests carry nothing about you beyond what
            any request carries (your IP address and browser). Two routes receive your wallet
            address, and only when you connect one. They are described under &quot;Your wallet
            address on the website&quot;, below.
          </p>
          <p>
            Our server limits how often one network address may call it: a burst of 120 requests,
            then two a second. To count, it keeps the address (an IPv6 address by its /64) and one
            number, the time its allowance is full again, in memory only. The table is bounded, the
            least recently seen address is dropped first, and nothing is written to disk or kept
            after a restart.
          </p>
          <p>
            Fonts are served from this site. No page loads a font from a font service: the wallet
            window&apos;s own request for a Google font is removed when the site is built, and it
            uses our font instead.
          </p>
          <p>
            Wallet sign-in uses RainbowKit and WalletConnect. When a page loads, WalletConnect&apos;s
            library asks WalletConnect&apos;s servers (api.web3modal.org) for the list of wallets and
            sends its own usage events (pulse.walletconnect.org); like any request, these carry your
            IP address, and they carry this site&apos;s WalletConnect project identifier. If you
            connect a phone wallet through WalletConnect, the connection between this page and your
            wallet passes through WalletConnect&apos;s relay, which then carries your wallet&apos;s
            address and the requests you approve. Connecting a browser wallet such as MetaMask does
            not use the relay. What the site does with a connected address is under &quot;Your wallet
            address on the website&quot;.
          </p>
          <p>
            Two routes on our server receive your connected wallet&apos;s address, always in the
            body of the request, never in the web address: the holdings read
            (POST /api/wallet/holdings) and the trades read (POST /api/wallet/trades). Each is
            described under &quot;Your wallet address on the website&quot;.
          </p>
          <p>
            Some pages show other companies&apos; logos, loaded from each company&apos;s own site,
            so your browser asks that site for the image and it receives your IP address. Use with
            AI (/ai): cursor.com, code.visualstudio.com, zed.dev and cline.bot. Data sources
            (/data-sources): each listed service&apos;s icon, from that service&apos;s own site.
            Some of these sites answer with a cookie of their own (zed.dev with Cloudflare&apos;s
            __cf_bm); it is theirs, set on their domain. The home page, the Dashboard, sign-in and
            this page load no image from anyone else.
          </p>
          <p>
            What is kept in your browser, and by whom. Ours: tnega_theme (the theme you pick),
            tnega_welcomed (on a phone, that the welcome screen was shown, for this session only),
            tnega_signin_v1:&lt;address&gt; (a signed sign-in message, for 24 hours),
            tnega_lifi_q_v1 (the times of the LI.FI quotes this browser asked for in the last two
            hours, to stay inside LI.FI&apos;s limit), on a signing link or a stock page&apos;s Buy and Sell tabs tnega_tokmeta_v2:... in
            this tab&apos;s session storage (a token&apos;s decimals, read once from the chain, gone
            when the tab closes).
            The wallet libraries, as they are written: wagmi.store and wagmi.recentConnectorId
            (wagmi, the wallet you connected), and on a signing link tnega-sign.store and
            tnega-sign.recentConnectorId (the same, for the wallet connected there, kept apart from
            the rest of the site), rk-version (RainbowKit), @appkit/active_namespace,
            @appkit/active_caip_network_id and @appkit/connection_status (WalletConnect&apos;s
            AppKit), base-acc-sdk.store (Coinbase&apos;s Base Account SDK), a key named after this
            site&apos;s address, written when a wallet connects, and two IndexedDB databases,
            WALLET_CONNECT_V2_INDEXED_DB (WalletConnect) and base-acc-sdk. None of it is sent to
            our server. Clearing this site&apos;s data in your browser removes all of it.
          </p>
        </Section>

        <Section id="website-wallet" title="Your wallet address on the website">
          <p>
            Two routes on our server receive the address of a wallet you connect to the website:
            POST /api/wallet/holdings and POST /api/wallet/trades. Both take it in the body of the
            request, never in the web address, so it does not appear in our server&apos;s access
            log, which records the path and not the body. No other request from the website
            carries your connected address to our server.
          </p>
          <p>
            The Dashboard (/dashboard) calls both routes when you open it with a wallet connected,
            for the connected address. A connected wallet that has not signed in triggers them too:
            signing in changes only whether the page calls the address your wallet, not what is
            read. With no wallet connected, the page sends nothing.
          </p>
          <p>
            The holdings route (POST /api/wallet/holdings) is called when you open the Dashboard
            with a wallet connected, and again when you
            press Read again. That route reads which of the tokenized stocks and ETFs Tnega lists the
            address holds on Ethereum, Base, Arbitrum, BNB Chain, Robinhood Chain and HyperEVM, and on
            the same chains its balance of each chain&apos;s own coin and of a named list of
            stablecoins (USDC, USDT, USDG, USD1, U, USD₮0 and USDe). To do that our server sends the
            address, inside each balance request, to each chain&apos;s RPC provider: PublicNode, with MEV Blocker as a backup, on Ethereum; on Base, the Base
            endpoint set in our server&apos;s configuration when there is one, then Base&apos;s
            public endpoint, Blast API, Tenderly, dRPC and PublicNode; Arbitrum&apos;s public
            endpoint, with PublicNode as a backup; bloXroute, with PublicNode as a backup, on BNB
            Chain; Robinhood Chain&apos;s public endpoint; and dRPC on HyperEVM. The address is not written to any database or to any log by our
            code, and it is not returned in the answer. The answer is kept in the server&apos;s memory
            for up to one minute, looked up by the address, so that a second view in that time does
            not read the chains again; it is not written to disk, and it is gone when the server
            restarts. To share its limited reads fairly, the route also counts, in memory for one
            minute, how many new reads each network address started (the same key as the request
            limit above); that count holds no wallet address. The coin prices it uses are read from
            on-chain pools and carry no address. The Dashboard reads no balance from
            your browser directly and sends your address nowhere else than these routes.
          </p>
          <p>
            The trades route (POST /api/wallet/trades) is called when you open the Dashboard with a
            wallet connected, again while that
            read is still going on, and when you press Read trades again. That route finds the
            address&apos;s buys and sells of the tokenized stocks and ETFs Tnega lists, to show the
            buy-in and profit or loss. To do that our server sends the address to each chain&apos;s
            RPC provider: as a filter in requests for the token transfers to and from it, and in
            requests for its balances and its count of sent transactions at past blocks. The
            providers are MEV Blocker on Ethereum; on Base, the Base endpoint set in our
            server&apos;s configuration when there is one, then Base&apos;s public endpoint, Blast
            API, Tenderly and dRPC; Arbitrum&apos;s public endpoint; Robinhood Chain&apos;s public
            endpoint; and dRPC on HyperEVM. Trades on BNB Chain are not read. The address is not
            written to any database or to any log by our code, and it is not returned in the answer.
            What the read has found so far (the transfers, their transactions and how far back it has
            read) is kept in the server&apos;s memory for at most thirty minutes after your last
            request, looked up by the address (a timer clears it every minute, whether or not
            anyone asks again), so that the read can go on where it stopped and a second view does
            not read the chains again; it is not written to disk, and it is gone when the server
            restarts. Like the holdings route, it counts in memory for one minute how many new reads
            each network address started, which holds no wallet address, and how many steps each
            wallet&apos;s read started, so that one long history cannot take the whole budget. That
            count is filed under a keyed digest of the address: the key is random, made when the
            server starts, and never stored or sent anywhere, so the digest cannot be matched
            against an address from outside the server; a timer clears each count once it is a
            minute old, checking every fifteen seconds. A wallet with more than 2,000 transfers of
            listed tokens on one chain (a pool or a router, not an ordinary wallet) is not read on
            that chain, and what was read there is dropped at once.
          </p>
          {/* Shown while the Buy panel is (home/sections.js, dataLive.js). */}
          {BUY_SHOWN && (<p>
            Buying a tokenized stock, from the Buy panel on a stock&apos;s page, happens between your
            browser, your wallet and LI.FI (li.quest). When you press the button for a quote, your
            browser sends LI.FI your wallet address, the chains, the two tokens and the amount; LI.FI
            answers with a route and the transaction for your wallet to sign. Nothing is sent to
            LI.FI before you press it. Before the quote, your browser reads your stablecoin balances,
            and after it your allowance to LI.FI&apos;s contract, from the chain&apos;s public RPC
            provider named below. After you sign, your browser asks LI.FI for the transaction&apos;s
            status by its hash. None of this goes to our server. Your browser keeps a count of the
            quotes it asked for in the last two hours (to stay inside LI.FI&apos;s limit) and a list
            of the buys it sent (the transaction hash, the chains, the token and the time), in its
            own storage only.
          </p>)}
          {TRADE_CHAIN_NAMES.length > 0 && (<p>
            Buying or selling a tokenized stock from the Buy and Sell tabs on a stock&apos;s page
            (on {listText(TRADE_CHAIN_NAMES)}) happens between your browser, your wallet and
            LI.FI (li.quest). When you press the button for a quote, your browser first reads our
            own stored measurements for that stock from our server, which sends no address, then
            sends LI.FI your wallet address, the chain, the two tokens and the amount; LI.FI answers
            with a route and the transaction for your wallet to sign. Nothing is sent to LI.FI
            before you press it. Your browser reads both tokens&apos; decimals, which sends no
            address, and your balance and your allowance to LI.FI&apos;s contract, which send your
            wallet address, from the public RPC providers of the stock&apos;s chain, and only while
            a Buy or Sell tab for that chain is open: {listText(TRADE_RPC_LIST, '; ')}. A backup
            receives the same request when the ones before it do not answer. The stock
            token&apos;s decimals are read a second time to check the first reading (and the
            stablecoin&apos;s, when its first reading disagrees with this site&apos;s list), which
            sends no address: where a chain has a backup, that request starts at the second
            provider and goes down the same list, with the first one last; on BNB Chain and
            HyperEVM it goes where the first reading went. A version with no measured pool price
            reads nothing and asks LI.FI nothing. After you sign, your browser asks LI.FI for the
            transaction&apos;s status by its hash. None of this goes to our server. Your browser
            keeps a count of the quotes it asked for in the last two hours, in its own storage only.
          </p>)}
          {/* The signing page (sign/SignOrderPage.jsx) is live whatever the
              Buy switch says, so this paragraph always shows. */}
          <p>
            A signing link (tnega.app/sign/...) is made by Tnega&apos;s MCP server when a tool you use
            prepares an order there. The link itself carries the order: the token, the chain, the
            amount, the wallet address and when it expires, signed by our server so it cannot be
            changed. It is encoded, not hidden: anyone who has the link can read the wallet address
            in it. Opening it sends the link to our server, which checks it and answers with the
            order. Unlike the routes above, the address is in the web address itself, so our
            server&apos;s access log records it with the path; the server writes the order nowhere
            else. From there, when you press the button for a quote, your browser sends LI.FI
            (li.quest) the wallet address, the chain, the two tokens and the amount. It reads both
            tokens&apos; decimals, which sends no address, and the wallet&apos;s balance and
            allowance, which sends the wallet address, from the chain&apos;s RPC provider: PublicNode on Ethereum, with eth.merkle.io as
            a backup; Base&apos;s public endpoint on Base, with PublicNode, dRPC
            (base.drpc.org), 1RPC (1rpc.io) and Blast (base-mainnet.public.blastapi.io) as
            backups, in that order, each asked only when the ones before it do not answer;
            Arbitrum&apos;s public endpoint on Arbitrum, with dRPC as a backup; bloXroute on BNB
            Chain, with Infura as a backup where it is configured; Robinhood Chain&apos;s public
            endpoint, with PublicNode as a backup; and Hyperliquid&apos;s public endpoint on
            HyperEVM; and your
            wallet signs; after you sign, it asks LI.FI for the transaction&apos;s status by its hash.
            None of that goes to our server. After you sign the swap, your
            browser sends our server the transaction hash with the link, so the link cannot be used
            twice; the server keeps that in memory only, and forgets it when it restarts.
          </p>
          <p>
            A signing link for an order on Solana works the same way, with Jupiter in place of LI.FI.
            When you press the button for a quote, your browser sends Jupiter (lite-api.jup.ag, and
            api.jup.ag if the first does not answer) the two token mints and the amount, and then the
            wallet address so Jupiter can build the transaction. It reads both tokens&apos; mints, which
            sends no address, and the wallet&apos;s token and SOL balances, which sends the wallet
            address, from Solana&apos;s public RPC provider: PublicNode (solana-rpc.publicnode.com), with
            api.mainnet-beta.solana.com as a backup. Your Solana wallet signs and sends the
            transaction itself, through its own connection, and your browser then asks the same RPC
            providers for the transaction&apos;s status by its signature. None of that goes to our
            server, which receives only the transaction signature with the link, so the link cannot be
            used twice. Connecting a Solana wallet to the signing page stores the name of the wallet
            you picked in your browser&apos;s own storage and nothing else.
          </p>
          <p>
            Signing in on the website is a signature from your wallet over a short message that
            moves no funds and approves nothing. For an ordinary wallet, such as MetaMask, it is
            checked in your browser and the signature is not sent anywhere. A contract wallet (a
            smart account or a multisig) can only be checked by its contract, so for one of those the
            address, the message and the signature are sent to the public RPC provider of the chain
            the message names: bloXroute on BNB Chain, with Infura as a backup where it is
            configured; Arbitrum&apos;s public endpoint on Arbitrum, with dRPC as a backup; and
            Robinhood Chain&apos;s public endpoint on Robinhood Chain, with PublicNode as a
            backup{BUY_SHOWN ? <>; PublicNode on Ethereum, with eth.merkle.io as a backup;
            Base&apos;s public endpoint on Base, with PublicNode as a backup; and Hyperliquid&apos;s
            public endpoint on HyperEVM</> : null}. A backup receives the same request when the first provider does not answer. If a signature
            does not match, the browser asks that provider whether the address is a contract,
            sending the address alone.
          </p>
          <p>
            The signed message is kept in your browser&apos;s own storage for 24 hours, or until you
            sign out, disconnect or switch account. It is not sent to our server, and there is no
            account, email address or password, and no login provider holding anything about you.
            Signing changes only how the site describes the address, as your wallet rather than this
            address; everything it shows for an address is public and readable without signing.
          </p>
        </Section>

        <Section id="mcp" title="The MCP server (mcp.tnega.app)">
          <p>
            Tnega&apos;s MCP server lets an AI assistant such as Claude call Tnega&apos;s tools. It
            asks for no account, sign-in, key or cookie. It receives only the arguments the assistant
            sends with each tool call: a ticker, a token or version key, a dataset name, an amount, a
            wallet address. It never receives your conversation, the assistant&apos;s memory, your
            files or anything else from your chat, and it does not ask the assistant for them.
          </p>
          <p>
            A wallet address is used only for the call it came with. To read holdings
            (tnega_wallet_holdings) the server reads the wallet&apos;s balances on the public RPC
            endpoints of each chain it covers. To prepare an order (tnega_prepare_buy,
            tnega_prepare_sell) it reads the wallet&apos;s balance on that chain&apos;s RPC
            provider, asks LI.FI (li.quest) for a quote with the wallet as sender and receiver on an
            EVM chain, or Jupiter for a route on Solana, and writes the order into a signed
            tnega.app/sign link, described above. Tnega signs nothing, sends nothing and never holds
            funds or keys: every transaction is signed in your own wallet.
          </p>
          <p>
            Nothing from a tool call is written to a database or to disk. A holdings answer is kept in
            the server&apos;s memory for 60 seconds so a repeated question is not read twice, and is
            gone when the server restarts. The server&apos;s own log notes a few unusual
            requests (an unsupported protocol version, an unknown web origin, a dropped connection)
            with the method or path, the origin and the client&apos;s user agent, never a tool&apos;s
            arguments. Our host, Render, keeps a standard access log of
            each request (time, path, status and connecting address; arguments travel in the request
            body, not the path) for its own log retention period, and we do not copy it anywhere.
            Nothing is sold, shared for advertising or used to train a model.
          </p>
        </Section>

        <Section title="Coin prices">
          <p>
            The US dollar value shown beside a chain&apos;s own coin is read on chain by our server:
            the 30-minute average price of one pool, taken from the pool&apos;s own oracle (for ETH,
            Uniswap V3 USDC/WETH on Ethereum; for BNB, PancakeSwap v3 WBNB/USDT on BNB Chain; for
            HYPE, WHYPE/USDC on HyperEVM), with the stablecoin counted as one US dollar. It arrives
            with the holdings answer; no market data provider is involved.
          </p>
        </Section>

        <Section title="Children">
          <p>
            The site is not directed at children. It asks nobody for a name, an email, an account
            or a password. What reaches our server with each request is described under &quot;The
            website&quot; and &quot;Your wallet address on the website&quot;.
          </p>
        </Section>

        <Section title="Changes">
          <p>
            If the site or the MCP server starts doing something this page does not describe, this
            page changes in the same release. The date at the top says when it was last edited.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions about this policy, or about what the site does, go to{' '}
            <a href={`mailto:${CONTACT}`} className="text-accent hover:underline">
              {CONTACT}
            </a>
            . The site&apos;s source is in the public repository linked in the site footer, so
            any claim here can be checked against the code rather than taken on trust.
          </p>
        </Section>
      </div>
    </div>
  );
}
