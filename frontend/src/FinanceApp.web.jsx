import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useNavSync } from './useViewHistory';
import SiteLinks from './SiteLinks';
import ThemeToggle from './theme/ThemeToggle';
import HeaderNav from './shell/HeaderNav';
import Brand from './shell/Brand';
import TopSearch from './shell/TopSearch';
import { HEADER_NAV, isLive, SEARCH_LIVE, isDocsPath } from './shell/productNav';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Stocks from './pages/Stocks';
import MyEtfs from './pages/MyEtfs';
import UseWithAi from './pages/UseWithAi';
import IssuerControls from './pages/IssuerControls';
import Guide from './pages/Guide';
import WalletIdentity from './wallet/WalletIdentity';

// The Tnega Finance shell on a wide screen: the header (wordmark, search, the
// product pages, theme and wallet), the page, and the footer links. The pages
// are the same components the phone shell renders; `layout` changes spacing
// and never content. Which page a URL opens is settled in App.jsx
// (routePaths.js) and arrives here as `initialNav`.
export default function FinanceApp({ onNavigate, path = '/', query = '', initialNav, onNavChange } = {}) {
  const [nav, setNav] = useState(initialNav || 'home');
  useEffect(() => {
    if (initialNav && initialNav !== nav) setNav(initialNav);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialNav]);
  // Back and Forward change the URL from outside; the page follows it.
  useNavSync(initialNav, nav, setNav);

  const goTo = (id) => { setNav(id); onNavChange?.(id); };
  // Docs is a path of its own (App.jsx renders DocsPage outside this shell).
  const onHeaderSelect = (id) => {
    if (id === 'docs') { onNavigate?.('/docs'); return; }
    goTo(id);
  };

  return (
    <div className="min-h-screen font-sans flex flex-col bg-page page-glow text-fg">
      {/* The header: 64px, sticky, capped at the same 1440 width and gutters
          as the content. Tabs that do not fit go into a More menu
          (shell/HeaderNav.jsx); under 1280px the search becomes an icon that
          opens Stocks & ETFs. */}
      <header className="sticky top-0 z-30 bg-surface border-b border-line">
        <div className="max-w-[1440px] mx-auto h-16 px-6 xl:px-14 flex items-center gap-2">
          <a
            href="/"
            onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); goTo('home'); }}
            className="shrink-0 self-stretch flex items-center text-fg"
          >
            <Brand markClassName="w-[44px] h-[44px]" wordClassName="text-[21px]" />
          </a>

          <div className="flex-1 min-w-0 xl:min-w-[186px] flex justify-center px-2">
            {SEARCH_LIVE && (
              <>
                <TopSearch
                  key={query}
                  initial={query}
                  onSearch={(to) => onNavigate?.(to)}
                  className="hidden xl:flex w-full max-w-[380px] min-w-[170px]"
                />
                <button
                  type="button"
                  onClick={() => goTo('stocks')}
                  aria-label="Search stocks and ETFs"
                  title="Search stocks and ETFs"
                  className="xl:hidden w-8 h-8 shrink-0 rounded flex items-center justify-center text-muted hover:text-fg hover:bg-inset"
                >
                  <Search size={16} />
                </button>
              </>
            )}
          </div>

          <div className="flex min-w-[120px] shrink" style={{ width: 616 }}>
            <HeaderNav items={HEADER_NAV} active={isDocsPath(path) ? 'docs' : nav} onSelect={onHeaderSelect} align="end" />
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <ThemeToggle />
            <div className="ml-1">
              {/* "Sign in" opens /signin with no wallet connected, and the
                  sign-in modal once one is (wallet/WalletIdentity.jsx). */}
              <WalletIdentity layout="bar" onOpenSignInPage={() => onNavigate?.('/signin')} />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col w-full max-w-[1440px] mx-auto px-6 xl:px-14 pt-6 pb-8 overflow-x-hidden">
        <div className="w-full flex-1">
          {nav === 'home' && <Home layout="web" onNavigate={onNavigate} />}
          {nav === 'dashboard' && <Dashboard layout="web" onSignIn={() => onNavigate?.('/signin')} />}
          {nav === 'stocks' && isLive('stocks') && <Stocks layout="web" path={path} query={query} onNavigate={onNavigate} />}
          {nav === 'my-etfs' && isLive('my-etfs') && <MyEtfs layout="web" path={path} onNavigate={onNavigate} />}
          {nav === 'ai' && <UseWithAi layout="web" onNavigate={onNavigate} />}
          {nav === 'issuer-controls' && isLive('issuer-controls') && <IssuerControls layout="web" onNavigate={onNavigate} />}
          {nav === 'guide' && <Guide layout="web" path={path} onNavigate={onNavigate} />}
        </div>
      </main>

      <div className="bg-surface border-t border-line mt-12">
        <div className="max-w-[1440px] mx-auto px-6 xl:px-14 py-12">
          <SiteLinks onNavigate={onNavigate} activePath={path} />
        </div>
      </div>
    </div>
  );
}
