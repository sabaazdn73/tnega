import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Loader2 } from 'lucide-react';
import FinanceApp from './FinanceApp.web.jsx';
import FinanceAppMobile from './FinanceApp.mobile.jsx';
import StatusPage from './StatusPage.jsx';
import SignInPage from './pages/SignInPage.jsx';
import DataSourcesPage from './DataSourcesPage.jsx';
import PrivacyPage from './PrivacyPage.jsx';
import DocsPage from './DocsPage.jsx';
import { NAV_TO_PATH, resolvePath, tabForPath, isSignPath, isReceiptPath } from './routePaths.js';
import { updatePageMeta } from './seoMeta.js';
import { appPathname, stripBase } from './basePath.js';
import { SITE_COPY } from './siteCopy.js';
import MobileWelcome, { shouldWelcome } from './shell/MobileWelcome.jsx';

// Real, page-specific title/description per route, used by the
// per-route <title>/meta-description/canonical fix (seoMeta.js). Kept
// here rather than inside each page component since App.jsx already
// owns every route's pathname. Docs pages set their own per-doc
// title from inside DocsPage.jsx instead, since only that component
// knows which doc is open.
const PAGE_META = {
  // Must say the same thing as index.html's static title, description and
  // og:/twitter: tags. Social scrapers read the raw HTML and never run this;
  // search crawlers run it and see this instead. If the two disagree, a
  // shared link and a search result describe the site differently.
  // The one copy of the site's title and description, which also goes into
  // index.html and the manifest at build time (siteCopy.js).
  '/': { ...SITE_COPY },
  '/stocks': { title: 'Stocks & ETFs', description: 'Tokenized stocks and ETFs from every issuer we read, on every chain, and every version of each.' },
  '/my-etfs': { title: 'My ETFs', description: 'Baskets of up to five tokenized stocks and ETFs, with the all-in cost and the largest size their thinnest leg allows.' },
  '/dashboard': { title: 'Dashboard', description: "Your wallet's tokenized equities, their value, cost and allocation, read from the chain." },
  '/issuer-controls': { title: 'Issuer controls', description: 'Who can pause, freeze, burn or seize, and upgrade each tokenized stock and ETF we list, read on chain with the evidence for each, and who may hold it in the issuer\'s own words.' },
  '/guide': { title: 'Read before you start', description: 'What each part of Tnega Finance means: the stock lists and pages, how costs are measured, what is checked before a trade, issuer controls, My ETFs, the dashboard and signing.' },
  '/ai': { title: 'Use with AI', description: "Point your own assistant at Tnega's MCP server: the endpoint, the one-line install, and the tools it serves today: measurements to read, and orders it prepares for you to sign in your own wallet." },
  '/signin': { title: 'Sign in', description: 'Connect a wallet and sign one message to show the wallet is yours. No account, no password, no funds moved.' },
  '/status': { title: 'Status', description: 'How fresh the cost measurements are, chain by chain, and which build is answering.' },
  '/data-sources': { title: 'Data Sources', description: 'Every external data provider Tnega uses, and what each one is used for.' },
  '/privacy': { title: 'Privacy', description: 'What the Tnega website reads, what it sends, and what it stores.' },
  // Every /sign/<id> takes this entry, with /sign as its canonical: the id
  // is one order for one wallet, so it is never published as the page's
  // address. The page also sets noindex, and vercel.json sends
  // X-Robots-Tag: noindex for these paths; none is in the sitemap.
  '/sign': { title: 'Sign an order', description: 'An order prepared through Tnega, shown in full and signed in your own wallet.' },
};

// Lazy too: the signing page brings its own wallet config for the buy
// chains (sign/signWagmi.js), which must not be created for any other page.
const SignOrderPage = lazy(() => import('./sign/SignOrderPage.jsx'));
// Lazy as well: a receipt page loads @solana/web3.js and the Solana wallet
// adapter for itself (receipt/ReceiptPage.jsx).
const ReceiptPage = lazy(() => import('./receipt/ReceiptPage.jsx'));

/** No router library: a plain window.location.pathname check, kept in step
 * with the address bar through pushState and popstate. */
function useRoute() {
  // The address is settled before anything renders (routePaths.js,
  // resolvePath): the trailing slash goes, an old path takes its new one, and
  // a path that is none of the site's pages becomes "/". The address bar is
  // replaced, not pushed, so the old page never flashes, Back does not return
  // to a URL that only bounces, and the canonical is never a junk URL. The
  // query and the hash travel with it.
  const settle = () => {
    const { search, hash } = window.location;
    // The in-app path: the address bar's, with /finance taken off (basePath.js).
    const pathname = appPathname();
    const { path, changed } = resolvePath(pathname);
    if (changed) {
      try { window.history.replaceState(window.history.state, '', `${path}${search}${hash}`); } catch { /* non-fatal */ }
    }
    return { path, search };
  };
  const [loc, setLoc] = useState(settle);
  useEffect(() => {
    const onPop = () => setLoc(settle());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  // `to` may carry a query (/stocks?q=nvda) and a hash (/docs/x#part). The
  // path is resolved on its own; the query is kept separately for the page
  // that reads it, and the hash stays on the routed path, which is where
  // DocsPage.jsx reads it from.
  const navigate = (rawTo, { replace = false } = {}) => {
    // A link may hand over the address as the browser shows it.
    const to = stripBase(rawTo);
    const h = to.indexOf('#');
    const hash = h >= 0 ? to.slice(h) : '';
    const beforeHash = h >= 0 ? to.slice(0, h) : to;
    const q = beforeHash.indexOf('?');
    const query = q >= 0 ? beforeHash.slice(q) : '';
    const { path } = resolvePath(q >= 0 ? beforeHash.slice(0, q) : beforeHash);
    const target = `${path}${query}${hash}`;
    if (replace) window.history.replaceState({}, '', target);
    else window.history.pushState({}, '', target);
    setLoc({ path: `${path}${hash}`, search: query });
    window.scrollTo(0, 0);
  };
  return [loc.path, navigate, loc.search];
}

const MOBILE_BREAKPOINT = 768; // matches Tailwind's `md` breakpoint

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < MOBILE_BREAKPOINT : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return isMobile;
}

// wagmi's own reconnectOnMount restores a previously connected wallet after a
// reload; nothing here needs to re-run it. See main.jsx.

// THE PHONE WELCOME (shell/MobileWelcome.jsx) sits over whatever page the
// address opens, once per session, on phones only. Decided once, when the
// app mounts: a desktop window narrowed later does not get it.
// `tree` is which providers the page load mounted (main.jsx): 'site', the
// site's; 'sign', a signing link's own (sign/SignRoot.jsx); 'site-fallback',
// the site's after the signing providers failed to load.
export default function App({ tree = 'site' }) {
  // Not over a signing link: someone arriving to sign one order, with ten
  // minutes on the clock, is not shown the welcome first.
  const [welcome, setWelcome] = useState(() => shouldWelcome(typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT)
    && !(typeof window !== 'undefined' && isSignPath(appPathname().replace(/\/+$/, ''))));
  return (
    <>
      <AppRoutes tree={tree} />
      {welcome && <MobileWelcome onEnter={() => setWelcome(false)} />}
    </>
  );
}

function AppRoutes({ tree }) {
  const isMobile = useIsMobile();
  const [path, navigate, search] = useRoute();

  // Per-route title, description and canonical (seoMeta.js). Docs pages set
  // their own, per document, in DocsPage.jsx.
  useEffect(() => {
    if (path.startsWith('/docs')) return;
    // Every path reaching here is one of the site's pages (useRoute replaced
    // the rest with "/").
    const bare = path.split('#')[0];
    if (isSignPath(bare)) { updatePageMeta({ ...PAGE_META['/sign'], path: '/sign' }); return; }
    if (isReceiptPath(bare)) return; // receipt/ReceiptPage.jsx sets its own
    const known = Object.prototype.hasOwnProperty.call(PAGE_META, bare);
    const detailParent = bare.startsWith('/stocks/') ? '/stocks' : bare.startsWith('/my-etfs/') ? '/my-etfs' : null;
    const meta = known ? PAGE_META[bare] : PAGE_META[detailParent || '/'];
    // Spread rather than naming each field, so a field added to PAGE_META
    // later is not silently dropped. The canonical is the page's own path.
    updatePageMeta({ ...meta, path: bare });
  }, [path]);

  // ONE PROVIDER TREE PER PAGE LOAD. The site's pages need the site's wallet
  // providers (SignInProvider above all), and a signing link needs its own
  // (sign/SignRoot.jsx). When the address moves from one to the other inside
  // a page load (Back, Forward, a pushed address), the page is loaded again
  // for the new address rather than drawn under the wrong providers.
  const signHere = isSignPath(path.split('#')[0]);
  const wrongTree = (tree === 'sign' && !signHere) || (tree === 'site' && signHere);
  useEffect(() => {
    if (wrongTree) window.location.reload();
  }, [wrongTree, path]);
  if (wrongTree) return null;

  // Sign-in renders outside the app shell: a split screen of its own, one
  // component for every width (pages/SignInPage.jsx).
  if (path === '/signin') {
    return <SignInPage navigate={navigate} />;
  }

  // A signing link (sign/SignOrderPage.jsx): one component for every width,
  // with its own wallet providers, so it works while the site's Buy switch
  // is off.
  if (signHere && tree === 'site-fallback') {
    return (
      <div className="min-h-screen bg-page text-fg flex items-center justify-center p-6">
        <div className="max-w-[480px] text-[14px]">
          <h1 className="text-[20px] font-semibold">This page did not load fully</h1>
          <p className="mt-2 text-muted">The part of the page that talks to your wallet did not load, so nothing is offered for signing. The link itself may be fine: reload the page.</p>
          <button type="button" className="mt-4 h-10 px-4 rounded border border-line-strong text-[13px] font-semibold" onClick={() => window.location.reload()}>Reload the page</button>
        </div>
      </div>
    );
  }
  if (signHere) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-page flex items-center justify-center"><Loader2 size={28} className="animate-spin text-accent" /></div>}>
        <SignOrderPage id={path.split('#')[0].slice('/sign/'.length)} />
      </Suspense>
    );
  }

  // Where "Back" goes from a standalone page, in one place.
  const backHome = () => navigate('/');

  // A Tnega Receipt (receipt/ReceiptPage.jsx): standalone, its own Solana
  // wallet providers, outside the app shell.
  if (isReceiptPath(path.split('#')[0])) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-page flex items-center justify-center"><Loader2 size={28} className="animate-spin text-accent" /></div>}>
        <ReceiptPage hash={path.split('#')[0].slice('/receipt/'.length)} onBack={backHome} />
      </Suspense>
    );
  }

  if (path === '/status') {
    return <StatusPage onBack={backHome} />;
  }

  if (path === '/data-sources') {
    return <DataSourcesPage onBack={backHome} />;
  }

  // The footer links to /privacy#website; the hash travels on `path`.
  if (path === '/privacy' || path.startsWith('/privacy#')) {
    return <PrivacyPage onBack={backHome} />;
  }

  if (path === '/docs' || path.startsWith('/docs/') || path.startsWith('/docs#')) {
    return <DocsPage path={path} navigate={navigate} onBack={backHome} isMobile={isMobile} />;
  }

  // Which tab a path opens: routePaths.js. A path the site does not serve
  // never gets this far, because useRoute has already replaced it with "/".
  // The hash is not part of the path that names a tab: /guide#costs opens
  // the guide.
  const initialNav = tabForPath(path.split('#')[0]);
  const onNavChange = (id) => navigate(NAV_TO_PATH[id] || '/');
  const query = new URLSearchParams(search).get('q') || '';
  const shellProps = {
    onNavigate: navigate,
    path,
    query,
    initialNav,
    onNavChange,
  };

  // Two shells, not one with responsive CSS: the phone has its own layout (a
  // bottom bar and a menu sheet), not a shrunk desktop grid.
  return isMobile
    ? <FinanceAppMobile {...shellProps} />
    : <FinanceApp {...shellProps} />;
}

