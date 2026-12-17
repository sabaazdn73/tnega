import React, { useEffect, useState } from 'react';
import { Menu, Search } from 'lucide-react';
import { useNavSync } from './useViewHistory';
import SiteLinks from './SiteLinks';
import WalletIdentity from './wallet/WalletIdentity';
import ThemeToggle from './theme/ThemeToggle';
import Brand from './shell/Brand';
import TopSearch from './shell/TopSearch';
import { PRODUCT_NAV, isLive, SEARCH_LIVE, DOCS_NAV, GUIDE_NAV, isDocsPath } from './shell/productNav';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Stocks from './pages/Stocks';
import MyEtfs from './pages/MyEtfs';
import UseWithAi from './pages/UseWithAi';
import IssuerControls from './pages/IssuerControls';
import Guide from './pages/Guide';

// The menu sheet: the wallet, the theme, Docs, the guide and the footer
// links. Every product page is in the bottom bar; Docs and the guide are not
// (shell/productNav.js DOCS_NAV, GUIDE_NAV), so the sheet carries them.
function MenuSheet({ onClose, onNavigate, path }) {
  const DocsIcon = DOCS_NAV.icon;
  const docsOn = isDocsPath(path);
  const GuideIcon = GUIDE_NAV.icon;
  const guideOn = (path || '').split('#')[0] === GUIDE_NAV.path;
  const follow = (href) => (e) => {
    if (!onNavigate || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); onClose(); onNavigate(href);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-h-[90dvh] overflow-y-auto bg-surface text-fg border-t border-line rounded-t-xl p-5 pb-10" onClick={(e) => e.stopPropagation()}>
        <div className="w-10 h-1 bg-line-strong rounded-full mx-auto mb-5" />
        <div className="mb-5">
          <h3 className="text-micro font-semibold uppercase tracking-wider text-muted mb-2 px-1">Wallet</h3>
          <WalletIdentity
            layout="sheet"
            onBeforeOpen={onClose}
            onOpenSignInPage={onNavigate ? () => onNavigate('/signin') : undefined}
          />
        </div>
        <div className="mb-4">
          <h3 className="text-micro font-semibold uppercase tracking-wider text-muted mb-2 px-1">Theme</h3>
          <ThemeToggle labels />
        </div>
        <a
          href={DOCS_NAV.href}
          onClick={follow(DOCS_NAV.href)}
          aria-current={docsOn ? 'page' : undefined}
          className={`mt-2 flex items-center gap-2.5 h-11 px-3 rounded border border-line text-body font-medium ${docsOn ? 'text-fg bg-inset' : 'text-fg hover:bg-inset'}`}
        >
          <DocsIcon size={18} aria-hidden="true" className="text-muted shrink-0" />
          <span>{DOCS_NAV.label}</span>
        </a>
        <a
          href={GUIDE_NAV.href}
          onClick={follow(GUIDE_NAV.href)}
          aria-current={guideOn ? 'page' : undefined}
          className={`mt-2 flex items-center gap-2.5 h-11 px-3 rounded border border-line text-body font-medium ${guideOn ? 'text-fg bg-inset' : 'text-fg hover:bg-inset'}`}
        >
          <GuideIcon size={18} aria-hidden="true" className="text-muted shrink-0" />
          <span>Read before you start</span>
        </a>
        <SiteLinks
          onNavigate={onNavigate ? (to) => { onClose(); onNavigate(to); } : undefined}
          activePath={path}
          variant="sheet"
          className="mt-6 pt-5 border-t border-line"
        />
      </div>
    </div>
  );
}

// The Tnega Finance shell on a phone: a header with the wordmark, search,
// theme and menu; the page; and a bottom bar with every live product page.
// The pages are the same components the wide shell renders.
export default function FinanceAppMobile({ onNavigate, path = '/', query = '', initialNav, onNavChange } = {}) {
  const [nav, setNav] = useState(initialNav || 'home');
  useEffect(() => {
    if (initialNav && initialNav !== nav) setNav(initialNav);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialNav]);
  useNavSync(initialNav, nav, setNav);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const goTo = (id) => { setNav(id); onNavChange?.(id); };

  return (
    <div className="relative flex flex-col h-[100dvh] font-sans bg-page page-glow text-fg">
      <header className="shrink-0 bg-surface border-b border-line z-20 pt-safe">
        <div className="h-[68px] flex items-center justify-between gap-2 pl-4 pr-2">
          <a
            href="/"
            onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); goTo('home'); }}
            className="min-w-0 self-stretch flex items-center text-fg"
          >
            <Brand markClassName="w-[44px] h-[44px]" wordClassName="text-[21px]" gapClassName="gap-2" />
          </a>
          <div className="flex items-center gap-0.5 shrink-0">
            {SEARCH_LIVE && (
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search stocks and ETFs"
                aria-expanded={searchOpen}
                className={`w-11 h-11 flex items-center justify-center rounded ${searchOpen ? 'text-fg bg-inset' : 'text-fg hover:bg-inset'}`}
              >
                <Search size={20} />
              </button>
            )}
            <ThemeToggle className="mr-1" />
            <button onClick={() => setSheetOpen(true)} aria-label="Menu and wallet" className="w-11 h-11 flex items-center justify-center rounded text-fg hover:bg-inset">
              <Menu size={20} />
            </button>
          </div>
        </div>
        {SEARCH_LIVE && searchOpen && (
          <div className="px-4 pb-3">
            <TopSearch
              key={query}
              initial={query}
              autoFocus
              onSearch={(to) => { setSearchOpen(false); onNavigate?.(to); }}
            />
          </div>
        )}
      </header>

      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-32">
        {nav === 'home' && <Home layout="mobile" onNavigate={onNavigate} />}
        {nav === 'dashboard' && <Dashboard layout="mobile" onSignIn={() => onNavigate?.('/signin')} />}
        {nav === 'stocks' && isLive('stocks') && <Stocks layout="mobile" path={path} query={query} onNavigate={onNavigate} />}
        {nav === 'my-etfs' && isLive('my-etfs') && <MyEtfs layout="mobile" path={path} onNavigate={onNavigate} />}
        {nav === 'ai' && <UseWithAi layout="mobile" onNavigate={onNavigate} />}
        {nav === 'issuer-controls' && isLive('issuer-controls') && <IssuerControls layout="mobile" onNavigate={onNavigate} />}
        {nav === 'guide' && <Guide layout="mobile" path={path} onNavigate={onNavigate} />}

        <div className="px-4 pb-6">
          <SiteLinks onNavigate={onNavigate} activePath={path} className="mt-4 pt-8 border-t border-line" />
        </div>
      </main>

      {/* The bottom bar overlays the scroll area, so the blur has page
          content behind it; <main> carries pb-32 so the last row clears it. */}
      <nav className="absolute bottom-0 inset-x-0 z-30 pb-safe
        bg-surface/90 supports-[backdrop-filter]:bg-surface/75
        backdrop-blur-xl backdrop-saturate-150
        border-t border-line" aria-label="Main">
        <div className="flex justify-around items-center px-2 pt-2 pb-1">
          {PRODUCT_NAV.map((item) => {
            const Icon = item.icon;
            const active = nav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center flex-1 max-w-[88px] h-14 rounded-md transition-colors ${active ? 'text-accent' : 'text-muted hover:text-fg'}`}
              >
                <Icon size={20} className={`mb-1 transition-transform ${active ? 'scale-110' : ''}`} />
                <span className={`text-micro tracking-wide text-center ${active ? 'font-semibold' : 'font-medium'}`}>{item.barLabel || item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {sheetOpen && (
        <MenuSheet onClose={() => setSheetOpen(false)} onNavigate={onNavigate} path={path} />
      )}

      {/* The bottom bar needs a floor under it even on a phone with no
          safe-area inset, so pb-safe keeps a 20px fallback. */}
      <style dangerouslySetInnerHTML={{ __html: `
        .pb-safe { padding-bottom: env(safe-area-inset-bottom, 20px); }
      ` }} />
    </div>
  );
}
