import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 36);

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveId('contact');
        return;
      }

      const threshold = 180;
      let current: string = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateNavState();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#858D89]/20 bg-[#080A09]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#080A09]/90 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:pr-32 xl:pr-36"
      >
        {/* Custom H2-inspired angular monogram */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#00C853]"
          aria-label="Aryan Verma — Home"
        >
          <svg viewBox="0 0 36 28" className="h-7 w-9 shrink-0" aria-hidden="true">
            <polygon
              points="2,24 12,4 20,4 10,24"
              fill="#E8EFEB"
              className="transition-colors group-hover:fill-[#00C853]"
            />
            <polygon points="18,4 26,4 34,24 26,24" fill="#00C853" />
            <line x1="12" y1="16" x2="25" y2="16" stroke="#080A09" strokeWidth="2.5" />
          </svg>
          <div className="flex flex-col whitespace-nowrap leading-none">
            <span className="font-display text-lg font-bold tracking-[0.14em] text-[#E8EFEB]">
              ARYAN VERMA
            </span>
            <span className="font-mono text-[9px] tracking-[0.22em] text-[#858D89]">
              AV // NST-30
            </span>
          </div>
        </a>

        {/* Desktop links (lg+ so tablet 768px uses clean drawer) */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 font-mono text-[11px] tracking-[0.16em] transition-colors xl:px-3 ${
                    isActive
                      ? 'text-[#00C853]'
                      : 'text-[#929B96] hover:text-[#E8EFEB]'
                  }`}
                >
                  <span className="text-[9px] text-[#858D89]/70">{item.code}</span>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] bg-[#00C853]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right status + shortcut */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <div className="hidden items-center gap-2 border border-[#858D89]/25 bg-[#111513]/80 px-2.5 py-1 xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00C853] shadow-[0_0_6px_#00C853]" />
            <span className="whitespace-nowrap font-mono text-[10px] tracking-[0.18em] text-[#929B96]">
              SYSTEM: <span className="text-[#E8EFEB]">ONLINE</span>
            </span>
          </div>
          <a
            href="#contact"
            className="chamfer-sm inline-flex items-center gap-1.5 whitespace-nowrap bg-[#00C853] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#080A09] transition-colors hover:bg-[#00E676]"
          >
            <span>CONNECT</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile & Tablet menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#858D89]/30 bg-[#111513] text-[#E8EFEB] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-b border-[#858D89]/25 bg-[#080A09]/98 px-5 pb-6 pt-3 backdrop-blur-lg lg:hidden"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[#858D89]/15 pb-2 font-mono text-[10px] tracking-[0.2em] text-[#929B96]">
            <span>MODE: ENGINEERING</span>
            <span className="flex items-center gap-1.5 text-[#00C853]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00C853]" />
              SYSTEM: ONLINE
            </span>
          </div>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between border-l-2 px-3 py-2.5 font-mono text-xs tracking-[0.18em] ${
                      isActive
                        ? 'border-[#00C853] bg-[#111513] text-[#00C853]'
                        : 'border-transparent text-[#E8EFEB]/85 hover:border-[#858D89]/50 hover:bg-[#111513]/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-[#858D89]">{item.code}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
