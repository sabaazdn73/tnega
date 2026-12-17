// WalletHome.jsx
//
// The connected wallet's Dashboard ("/"; /wallet redirects there). One
// component for both apps; `layout` changes the arrangement, never the
// content. Laid out like getquin's dashboard (owner's reference,
// 05-dashboard-getquin-style), with the cards in dashboard/cards.jsx:
//
// Web
//   left   Portfolio (the valued total), Positions
//   right  Allocation (the donut, one colour per asset class), Dividends (not
//          measured yet) and P/L (the wallet's trades read on chain, by
//          average cost)
//   then   one card per asset class: Stocks, ETFs, Tokens
// Mobile, one column in the same order, Allocation straight after Portfolio.
//
// THE THREE STATES OF THE VISITOR
//   disconnected  a short prompt and a way to connect
//   connected     the figures, labelled "this address"
//   signed        the same figures, labelled "your wallet"
// Signing changes the words and nothing else; the reads are the same public
// reads either way, and a connected but unsigned wallet triggers them too.
//
// WHAT IS READ, AND WHERE THE ADDRESS GOES
// Two requests to our server, each with the address in the POST body, never
// the URL: /api/wallet/holdings (stocks, ETFs and tokens on six chains, read
// on chain by the server) and /api/wallet/trades (its buys and sells of them,
// read on chain by the server, and the P/L). Nothing else is read with the
// address from this page. Each read is shown on its own: a failed or busy one
// never hides the other.

import React, { useMemo, useState } from 'react';
import { ShieldCheck, Wallet } from 'lucide-react';
import { useSignIn } from './SignInProvider';
import { useEquityHoldings } from './useEquityHoldings';
import { useWalletTrades } from './useWalletTrades';
import { derive } from '../dashboard/portfolio';
import {
  AllocationCard, ClassCard, DividendsCard, PnlCard, PortfolioCard, PositionsCard, Tip,
} from '../dashboard/cards';

// With no wallet connected. On the Dashboard (`embedded`) the page title is
// already the h1, so this card's heading is an h2.
function Intro({ onSignIn, embedded = false }) {
  const Heading = embedded ? 'h2' : 'h1';
  return (
    <section className="card p-4 md:p-6 max-w-3xl" aria-labelledby="wallet-intro-title">
      <Heading id="wallet-intro-title" className={`${embedded ? 'text-title' : 'text-h1'} font-bold text-fg`}>Your wallet</Heading>
      <p className="text-body text-muted mt-1">Connect one to see its stocks, ETFs and tokens, read on chain.</p>
      <button type="button" onClick={onSignIn} className="mt-4 h-10 px-4 rounded-md bg-accent text-accent-fg text-body font-semibold hover:opacity-90 inline-flex items-center gap-2">
        <Wallet size={16} aria-hidden="true" /> Connect a wallet
      </button>
    </section>
  );
}

function shortAddr(a) {
  return a && a.length > 12 ? `${a.slice(0, 6)}…${a.slice(-4)}` : a;
}

function Header({ status, address, openSignIn, embedded }) {
  const signed = status === 'signed';
  const Heading = embedded ? 'h2' : 'h1';
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4 md:mb-5">
      <div className="min-w-0 flex items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-inset text-[12px] font-semibold text-fg">
          {signed ? <ShieldCheck size={13} className="text-pos" aria-hidden="true" /> : <Wallet size={13} aria-hidden="true" />}
          {signed ? 'Your wallet' : 'This address'}
        </span>
        <Heading className="figure text-[15px] font-semibold text-fg" title={address}>{shortAddr(address)}</Heading>
        <Tip label="About this address" align="left">
          <span className="block break-all">{address}</span>
          <span className="block">Its public balances, read without signing anything. Signing in changes only what the page calls it.</span>
        </Tip>
      </div>
      {!signed && (
        <button type="button" onClick={openSignIn} className="text-[13px] font-semibold text-fg hover:underline">Sign in</button>
      )}
    </div>
  );
}

/** The later of two holdings answers, by when each read began. */
export function newestHoldings(own, viaTrades) {
  if (!viaTrades || typeof viaTrades !== 'object' || !viaTrades.chains) return own;
  if (!own) return viaTrades;
  const t = (x) => Date.parse(x?.read_started_at || '') || 0;
  return t(viaTrades) > t(own) ? viaTrades : own;
}

const HIDE_KEY = 'tnega_dashboard_hide_amounts';

/** The eye on the Portfolio card: amounts shown or dotted out, remembered in
 *  this browser only. */
function useHideAmounts() {
  const [hidden, setHidden] = useState(() => {
    try { return window.localStorage.getItem(HIDE_KEY) === '1'; } catch { return false; }
  });
  const toggle = () => setHidden((h) => {
    const next = !h;
    try { window.localStorage.setItem(HIDE_KEY, next ? '1' : '0'); } catch { /* storage off: this visit only */ }
    return next;
  });
  return [hidden, toggle];
}

// `embedded` is set when the Dashboard shows this under its own page title,
// so the address is a second-level heading there rather than a second h1.
// `onConnect`, when given, is what the connect button does with no wallet
// connected (the Dashboard opens /signin); without it, the sign-in modal.
export default function WalletHome({ layout = 'web', embedded = false, onConnect = null }) {
  const { status, address, openSignIn } = useSignIn();
  const equities = useEquityHoldings(status === 'disconnected' ? null : address);
  const trades = useWalletTrades(status === 'disconnected' ? null : address);
  const [hidden, toggleHidden] = useHideAmounts();
  // One holdings read for every card: the trades answer carries the holdings
  // read its P/L was valued with, which can be newer than the one this page
  // asked for itself (the server re-reads holdings at most once a minute).
  // Whichever began later is shown everywhere, so the Positions values and
  // the P/L come from the same read, except after "Read again" on a
  // finished trades read: the P/L stays on the earlier read until trades are
  // read again.
  const holdings = newestHoldings(equities.status === 'ok' ? equities.data : null, trades.data?.holdings);
  const d = useMemo(() => derive(holdings), [holdings]);

  if (status === 'disconnected') return <Intro embedded={embedded} onSignIn={onConnect || (() => openSignIn())} />;

  const mobile = layout === 'mobile';
  const common = { d, data: holdings, read: equities, hidden };
  const classes = (
    <section aria-label="By asset class" className={`grid grid-cols-1 sm:grid-cols-2 ${mobile ? '' : 'xl:grid-cols-3'} gap-4 items-start`}>
      <ClassCard k="stocks" {...common} />
      <ClassCard k="etfs" {...common} />
      <ClassCard k="tokens" {...common} />
      {d && d.rows.untyped.length > 0 && <ClassCard k="untyped" {...common} />}
    </section>
  );
  if (mobile) {
    return (
      <div>
        <Header status={status} address={address} openSignIn={() => openSignIn()} embedded={embedded} />
        <div className="space-y-3">
          <PortfolioCard {...common} trades={trades} onToggleHidden={toggleHidden} />
          <AllocationCard {...common} />
          {classes}
          <PositionsCard {...common} trades={trades} compact />
          <PnlCard trades={trades} hidden={hidden} />
          <DividendsCard />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header status={status} address={address} openSignIn={() => openSignIn()} embedded={embedded} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-8 space-y-4 min-w-0">
          <PortfolioCard {...common} trades={trades} onToggleHidden={toggleHidden} />
          <PositionsCard {...common} trades={trades} />
        </div>
        <div className="lg:col-span-4 space-y-4 min-w-0">
          <AllocationCard {...common} />
          <PnlCard trades={trades} hidden={hidden} />
          <DividendsCard />
        </div>
      </div>
      <div className="mt-6">{classes}</div>
    </div>
  );
}
