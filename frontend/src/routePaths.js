// routePaths.js
//
// Which URL opens which tab of the Tnega Finance shell, and which old URLs now
// land somewhere else. A plain module with no JSX or React import, so a
// headless check can read it without bundling the app (wagmi, RainbowKit). Its
// one import, shell/productNav.js, is plain too (lucide-react only).
//
// These are in-app paths: the browser shows each under /finance (basePath.js).
//
// A product page that is not live yet (shell/productNav.js, `live: false`)
// keeps its entry here so its id still maps to its path, but the path itself
// redirects to "/" (REDIRECTS below) until the flag turns on.
//
// Order matters: NAV_TO_PATH is built with Object.fromEntries over these
// pairs, so if two paths ever share one id the LAST one wins.
import { HIDDEN_PRODUCT_PATHS } from './shell/productNav.js';

export const MAIN_TAB_PATHS = {
  '/': 'home',
  '/stocks': 'stocks',
  '/my-etfs': 'my-etfs',
  '/dashboard': 'dashboard',
  '/ai': 'ai',
  // Reached from the home page, the footer and each stock page, not from the
  // header (shell/productNav.js ALL_EXTRA_PAGES); redirects while not live.
  '/issuer-controls': 'issuer-controls',
  // "Read before you start" (pages/Guide.jsx): every page's explanations,
  // one section per topic, opened at /guide#<section>. Always served.
  '/guide': 'guide',
};

export const NAV_TO_PATH = Object.fromEntries(Object.entries(MAIN_TAB_PATHS).map(([p, id]) => [id, p]));

// OLD PATHS, AND WHERE THEY LAND NOW. Each is in someone's bookmarks or in a
// search engine's index, so it is a redirect, not a 404, and a replace, so
// Back does not return to a URL that only bounces. /connect and /how-it-works
// led to the MCP section, which is on /ai.
export const REDIRECTS = {
  '/connect': '/ai',
  '/how-it-works': '/ai',
  '/home': '/',
  '/wallet': '/dashboard',
  '/vaults': '/',
  '/market': '/',
  '/my-agents': '/',
};

// The product pages that are not live yet: each goes to "/", replaced in the
// address bar like the old paths above, so no placeholder page is ever shown.
for (const p of HIDDEN_PRODUCT_PATHS) REDIRECTS[p] = '/';

// STANDALONE ROUTES: pages App.jsx renders outside the app shell. Listed
// here so that "is this a page we serve" has one answer. /docs/<slug> is
// matched by prefix below; DocsPage.jsx handles a slug it does not know.
export const STANDALONE_PATHS = ['/signin', '/status', '/data-sources', '/privacy', '/docs'];

// Product detail pages: one stock or ETF (/stocks/<ticker>, every tokenized
// version of it) and one public basket (/my-etfs/<code>). Each opens its
// product tab, and is served only while that tab's page is live.
const PRODUCT_DETAIL = [
  [/^\/stocks\/[A-Za-z0-9][A-Za-z0-9.-]{0,14}$/, 'stocks', '/stocks'],
  [/^\/my-etfs\/[a-z0-9-]{1,40}$/, 'my-etfs', '/my-etfs'],
];

// A signing link, /sign/<id> (sign/SignOrderPage.jsx). Any id is served,
// so a link cut short or changed shows the page's own "not valid" state
// instead of the Dashboard; the page and the server check the id.
export const SIGN_PATH = /^\/sign\/[^/]+$/;
export const isSignPath = (pathname) => SIGN_PATH.test(pathname);

// A Tnega Receipt, /receipt/<content_hash> (receipt/ReceiptPage.jsx): the
// SHA-256 of its public record, 64 lowercase hex characters.
export const RECEIPT_PATH = /^\/receipt\/[0-9a-f]{64}$/;
export const isReceiptPath = (pathname) => RECEIPT_PATH.test(pathname);

/** The product tab a detail path belongs to, or null. */
export function productDetail(pathname) {
  const hit = PRODUCT_DETAIL.find(([re]) => re.test(pathname));
  return hit ? { tab: hit[1], parent: hit[2] } : null;
}

/** "/stocks/" and "/stocks" are one page. The root keeps its slash. */
export function stripTrailingSlash(pathname) {
  const p = pathname.replace(/\/+$/, '');
  return p || '/';
}

function isServed(p) {
  const d = productDetail(p);
  if (d) return !HIDDEN_PRODUCT_PATHS.includes(d.parent);
  return Object.prototype.hasOwnProperty.call(MAIN_TAB_PATHS, p)
    || STANDALONE_PATHS.includes(p)
    || p.startsWith('/docs/')
    || isSignPath(p)
    || isReceiptPath(p);
}

/** The path a pathname should be served at: itself, or its redirect target.
 *  A trailing slash is ignored ("/wallet/" redirects like "/wallet"). */
export function redirectTarget(pathname) {
  const p = stripTrailingSlash(pathname);
  return Object.prototype.hasOwnProperty.call(REDIRECTS, p) ? REDIRECTS[p] : null;
}

/** Where a pathname is served, and whether the address bar has to change.
 *
 *  In order: the trailing slash goes ("/ai/" is "/ai"); an old path takes
 *  its redirect; a page name typed in capitals ("/Stocks") takes its
 *  lowercase form; and a path that is none of the site's pages goes to "/".
 *  The address itself is replaced, so the canonical is always one of the
 *  site's real pages and Back does not return to a URL that only bounces. */
export function resolvePath(pathname) {
  const p = stripTrailingSlash(pathname || '/');
  const redirected = redirectTarget(p);
  if (redirected) return { path: redirected, changed: true };
  if (isServed(p)) return { path: p, changed: p !== pathname };
  const lower = p.toLowerCase();
  if (lower !== p && isServed(lower)) return { path: redirectTarget(lower) || lower, changed: true };
  return { path: '/', changed: true, unknown: true };
}

/** The tab a pathname opens. Expects a path already through resolvePath.
 *  "/" is the home page; a detail page opens its product's tab. */
export function tabForPath(pathname) {
  if (Object.prototype.hasOwnProperty.call(MAIN_TAB_PATHS, pathname)) return MAIN_TAB_PATHS[pathname];
  const d = productDetail(pathname);
  if (d) return d.tab;
  return 'home';
}
