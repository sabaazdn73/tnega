// mcpServer.jsx
//
// The MCP server's content, one copy shown in two places: the Use with AI
// page (pages/UseWithAi.jsx) and the guide's section (guide/useWithAi.jsx).
// The endpoint, the install, the tools and how to call it.

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import HowItWorksFlow from './HowItWorksFlow';
import { MCP_CLIENTS } from './connectMarks';

// The deployed backend, which is also where the MCP server is mounted
// (backend/mcp_server/router.py mounts it into the same process). Written out
// rather than derived from VITE_API_BASE_URL: a local dev build would
// otherwise print http://localhost:8000/mcp on a page whose whole job is to
// give a reader an address they can paste.
export const MCP_ENDPOINT = 'https://mcp.tnega.app/mcp';

// ADDING THE SERVER, and the correction that produced this shape.
//
// An earlier version of this told the reader to open ~/.claude/mcp.json on
// macOS and Linux and the same under %USERPROFILE% on Windows. That file does
// not exist and nothing reads it. Checked on a machine with three MCP servers
// already configured: Claude Code keeps them in ~/.claude.json, under
// projects.<path>.mcpServers, written by its own CLI. A page that tells
// somebody to create an empty file in a location nothing reads has sent them
// somewhere worse than nowhere.
//
// So the supported route is the command, which is one line and the same on all
// three systems. The file locations below are where the result lands, for a
// reader who wants to see what changed, not somewhere to type into.
// One line, no continuation character. It was written across two lines with a
// trailing backslash, which is POSIX: cmd.exe wants a caret and PowerShell a
// backtick, so on Windows the second line would have run as its own command
// and the add would have been malformed. A command introduced as identical on
// three systems has to actually be identical on three systems.
// The package, published 2026-09-23 as tnega-mcp@0.1.0. Three files, no
// dependencies, and it starts no server: this server is hosted over HTTP, so
// there is nothing to run locally and the package only writes a config entry.
// It asks the client's own CLI to write it rather than editing ~/.claude.json
// itself, because this page once told people to edit ~/.claude/mcp.json, a
// file that does not exist and nothing reads.
export const MCP_NPX_COMMAND = 'npx tnega-mcp';

export const MCP_ADD_COMMAND =
  'claude mcp add --transport http tnega https://mcp.tnega.app/mcp';

const MCP_CONFIG_HOMES = [
  { os: 'macOS', path: '~/.claude.json' },
  { os: 'Linux', path: '~/.claude.json' },
  { os: 'Windows', path: '%USERPROFILE%\\.claude.json' },
];

// The eight tools, one line each, in the order a caller meets them. Taken from
// the manifest in backend/mcp_server/tools.py, shortened to what a reader
// needs to decide whether to call one. The last three prepare an order, or
// read a wallet's holdings for one; none of them signs or sends anything.
export const MCP_TOOLS = [
  {
    name: 'tnega_catalogue',
    line: 'Every dataset this server holds, what each one measures, the keys it accepts and how current it is. Takes no arguments. Call it first.',
  },
  {
    name: 'tnega_resolve',
    line: 'Turns one string, a stock or ETF ticker, a company name, a token address or a basket code, into the datasets that accept it. Up to 12 candidates, from stored data only.',
  },
  {
    name: 'tnega_get',
    line: 'One record in full from one dataset: one tokenized version of a stock or ETF, every version of one underlying side by side, or one basket.',
  },
  {
    name: 'tnega_list',
    line: 'A filtered page of compact rows from one dataset, up to 50 at a time, with a cursor for the next page. Rows, not whole records.',
  },
  {
    name: 'tnega_summary',
    line: 'One aggregate over one dataset, counts and totals by chain, with the coverage behind it. Never a list of records.',
  },
  {
    name: 'tnega_prepare_buy',
    line: 'Prepares a buy of a tokenized stock for a dollar amount and a wallet: the version with the lowest measured all-in cost, a LI.FI quote, an approval for the exact amount, and a tnega.app/sign link. Nothing is signed or sent.',
  },
  {
    name: 'tnega_prepare_sell',
    line: 'Prepares a sale of a tokenized stock the wallet holds: a LI.FI quote checked against our measured pool price, an approval for the exact amount, and a tnega.app/sign link. Nothing is signed or sent.',
  },
  {
    name: 'tnega_wallet_holdings',
    line: 'Which listed tokenized stocks one wallet holds on Ethereum, Base, Arbitrum, BNB Chain, Robinhood Chain and HyperEVM, read from the chains, with the chains that could not be read.',
  },
];

const MCP_CONFIG_SNIPPET = `{
  "mcpServers": {
    "tnega": {
      "type": "http",
      "url": "${MCP_ENDPOINT}"
    }
  }
}`;

const MCP_CURL_SNIPPET = `curl -s ${MCP_ENDPOINT} \\
  -H 'Content-Type: application/json' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`;

/** A copyable block. The address and the config are things a reader has to
 *  move somewhere else, and retyping an endpoint by hand is how a wrong one
 *  ends up in a config file. */
export function CodeBlock({ text, label }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    // clipboard is unavailable on an insecure origin and in some embedded
    // browsers. Failing quietly leaves the text on screen to select by hand,
    // which still works.
    navigator.clipboard?.writeText(text)
      .then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); })
      .catch(() => {});
  };
  return (
    <div className="relative rounded border border-line bg-inset pr-10">
      {/* The copy button lives in a gutter OUTSIDE the scroll box, not on top
          of it. It was absolutely positioned over a `pre` whose `pr-*` padding
          sits at the end of the scrollable content, so at rest the button
          covered the middle of a long line: the endpoint rendered as
          "…onrender." [button] "/m" on a phone. The gutter is on the wrapper,
          so nothing can scroll under it at any width. */}
      <pre className="overflow-x-auto p-3 text-[11px] leading-relaxed text-fg font-mono whitespace-pre">
{text}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Copied' : `Copy ${label}`}
        title={copied ? 'Copied' : `Copy ${label}`}
        className="absolute top-2 right-2 p-1.5 rounded border border-line bg-surface text-muted hover:text-fg transition-colors"
      >
        {copied ? <Check size={13} /> : <Copy size={13} />}
      </button>
    </div>
  );
}

/** One client's mark, with its name beside it.
 *
 *  The image is the vendor's own asset from the vendor's own domain, which is
 *  the footing every mark on this site sits on; connectMarks.js carries each
 *  one's provenance and the terms it is shown under. If it fails to load the
 *  name stays: a missing image must not take a client off the list, because
 *  the list is the claim and the picture is decoration. */
export function ClientMark({ client, compact }) {
  const [failed, setFailed] = useState(false);
  const size = compact ? 15 : 17;
  const box = { width: size, height: size };
  // A vendor that publishes a pair gets both, swapped by the theme the way the
  // vendor swaps them itself. Nothing is inverted or recoloured: a mark shown
  // in a colour its owner did not publish is an altered mark.
  const pair = Boolean(client.markDark);
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${client.mark ? 'pl-1.5' : 'pl-2'} pr-2 py-1 rounded border border-line bg-inset`}
      title={client.support}
    >
      {client.mark && !failed && (
        <>
          <img
            src={client.mark}
            alt=""
            width={size}
            height={size}
            loading="lazy"
            onError={() => setFailed(true)}
            className={`shrink-0 object-contain ${pair ? 'dark:hidden' : ''}`}
            style={box}
          />
          {pair && (
            <img
              src={client.markDark}
              alt=""
              width={size}
              height={size}
              loading="lazy"
              className="shrink-0 object-contain hidden dark:block"
              style={box}
            />
          )}
        </>
      )}
      <span className={`${compact ? 'text-[10px]' : 'text-[11px]'} font-medium text-fg whitespace-nowrap`}>
        {client.name}
      </span>
    </span>
  );
}

function Label({ children }) {
  return (
    <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
      {children}
    </div>
  );
}

export const MCP_TITLE = 'The MCP server';
export const MCP_LINE = 'Point your own assistant at this site and it can read every measurement here, '
  + 'with the coverage behind each one. No key, no account, no sign-up.';

export function McpFront({ small, flush = false, note = true }) {
  return (
    <div className={small || flush ? '' : 'pl-[52px]'}>
      <div className="flex flex-wrap gap-1.5">
        {MCP_CLIENTS.map((c) => <ClientMark key={c.name} client={c} compact={small} />)}
      </div>
      {note && <p className={`${small ? 'text-[10px]' : 'text-[11px]'} text-muted mt-1.5`}>
        Each one checked against its own documentation for remote servers over HTTP, because
        supporting MCP and reaching a server on the internet are not the same thing. A client
        missing from this list was either not checked or could not be confirmed against a
        server shaped like this one, and the two are not distinguished here. Some appear by
        name without a mark: either their trademark terms do not permit showing it here, or no
        asset of theirs could be verified.
      </p>}
    </div>
  );
}

export function McpDetails({ compact }) {
  return (
    <>
      <p>
        MCP is the protocol an assistant uses to call somebody else&apos;s tools. Pointing one at
        this server gives it the measurements behind this site, so it answers from them instead
        of guessing. The model stays yours: this server holds data and runs no model of its own.
      </p>

      <div>
        <Label>Endpoint</Label>
        <CodeBlock text={MCP_ENDPOINT} label="the endpoint" />
        <p className="mt-2 text-[12px] text-muted">
          Every tool declares <code className="font-mono">readOnlyHint: true</code> and{' '}
          <code className="font-mono">destructiveHint: false</code> in the protocol itself,
          so a client can establish that this server writes nothing before it calls anything,
          rather than taking the claim from this page.
          It speaks JSON-RPC over POST, with no authentication and no sign-up. There is no
          server-initiated stream: a GET returns 405 and says to POST instead. Every reply
          carries the coverage behind its number, and returns a stated reason rather than a
          figure when there is nothing worth stating.
        </p>
      </div>

      <div>
        <Label>The eight tools</Label>
        <ul className="space-y-2">
          {MCP_TOOLS.map((t) => (
            <li key={t.name} className="border-l-2 border-line-strong pl-3">
              <code className="text-[12px] font-mono font-semibold text-fg">{t.name}</code>
              <div className="text-[12px] text-muted">{t.line}</div>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[12px] text-muted">
          A new measurement becomes a row in
          {' '}<code className="font-mono">tnega_catalogue</code>, not a new tool. The two prepare
          tools return a tnega.app/sign link; on that page you sign every transaction in your own
          wallet, or nothing happens. Tnega never signs, and never holds funds or keys.
        </p>
      </div>

      <div>
        {/* ONE COMMAND FIRST, AND THE CONFIG SHAPES UNDER IT.
            The config block led this section while the shortest path to a
            working server was three lines further down. Someone who can run
            one command should not have to read a JSON shape to find that
            out, and someone whose client is not Claude Code still needs the
            shapes, so both stay and the order changed. */}
        <Label>The one command</Label>
        <p className="mb-2 text-[12px] text-muted">
          If you use Claude Code, this is the whole install. No key, no account,
          no sign-up.
        </p>
        <CodeBlock text={MCP_NPX_COMMAND} label="the install command" />
        <p className="mt-2 text-[12px] text-muted">
          It writes one config entry by asking Claude Code&apos;s own CLI to write it,
          and does nothing else: no server is started, no dependency is installed,
          nothing runs afterwards. It prints the command it ran, then tells you to
          start a new session and ask for <code className="font-mono">tnega_catalogue</code>.
          Run it twice and it says the server is already configured and changes nothing.
          Add <code className="font-mono">--scope user</code> for every project rather than
          this one, or <code className="font-mono">--print</code> to see the config and paste
          it yourself.
        </p>
        <p className="mt-2 text-[12px] text-muted">
          Three files and no dependencies, so you can read it before you run it:{' '}
          <a
            href="https://www.npmjs.com/package/tnega-mcp"
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline"
          >
            tnega-mcp on npm
          </a>.
        </p>
      </div>

      <div>
        <Label>Or the config entry, for any other client</Label>
        {/* The shapes differ between clients by more than they look, and a
            key in the wrong place fails quietly. So the copyable block is
            labelled with the one client it is exactly right for, and every
            other client's own shape is in the list under it rather than
            left for the reader to assume. */}
        <p className="mb-2 text-[12px] text-muted">
          Most clients read a config file, and they do not agree on its shape. This is the
          entry Claude Code takes:
        </p>
        <CodeBlock text={MCP_CONFIG_SNIPPET} label="the Claude Code config entry" />
        <p className="mt-2 text-[12px] text-muted">
          The others differ, sometimes by one word. Each line below is that client&apos;s own
          shape, from its own documentation, with the date it was read.
        </p>

        <div className="mt-3">
          {/* What npx tnega-mcp runs underneath, for anyone who would rather
              run it themselves or does not want to run an npm package. */}
          <Label>What that command runs</Label>
          <p className="mb-2 text-[12px] text-muted">
            The installer shells out to this, and you can run it yourself instead.
            The same on macOS, Windows and Linux:
          </p>
          <CodeBlock text={MCP_ADD_COMMAND} label="the command" />
          <p className="mt-2 text-[12px] text-muted">
            It lands in{' '}
            {MCP_CONFIG_HOMES.map((h, i) => (
              <span key={h.os}>
                <code className="font-mono">{h.path}</code> on {h.os}
                {i < MCP_CONFIG_HOMES.length - 1 ? ', ' : ''}
              </span>
            ))}
            , under the project you ran it in. Restart the client afterwards so it reads the
            config again.
          </p>
        </div>
        <ul className="mt-3 space-y-1.5">
          {MCP_CLIENTS.map((c) => (
            <li key={c.name} className="text-[12px] text-muted">
              <span className="font-semibold text-fg">{c.name}</span>
              {': '}{c.howTo}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <Label>Calling it without a client</Label>
        <p className="mb-2 text-[12px] text-muted">
          Anything that can POST JSON can call it. This asks the server what tools it has:
        </p>
        <CodeBlock text={MCP_CURL_SNIPPET} label="the request" />
      </div>

      <div>
        <Label>The sequence</Label>
        <HowItWorksFlow compact={compact} steps={[
          {
            title: 'Add the server',
            body: 'One command in Claude Code, or the entry above pasted into whichever '
              + 'config file your client reads. One server, one URL, no key.',
          },
          {
            title: 'Restart the client',
            body: 'Most read the config once at start. Until it restarts, the server is '
              + 'configured and not connected.',
          },
          {
            title: 'Ask it for the catalogue first',
            body: 'tnega_catalogue lists every dataset, what each measures, and how current '
              + 'it is. It is the call that tells the assistant what it may ask next.',
          },
          {
            title: 'Read the coverage, not just the number',
            body: 'Every reply carries what it was measured over, and returns a stated reason '
              + 'rather than a figure when there is nothing worth stating.',
          },
        ]} />
      </div>
    </>
  );
}
