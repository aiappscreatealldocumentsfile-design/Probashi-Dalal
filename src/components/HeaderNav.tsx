import { useMemo, useState } from 'react';
import { ChevronDown, Menu, Search, ShieldAlert, X } from 'lucide-react';
import { CONTINENTS, COUNTRIES, getCountriesByContinent } from '../utils/geography';
import { ISSUE_CATEGORIES } from '../utils/categories';
import { localizeDigits } from '../utils/calendars';
import { TRANSLATIONS } from '../utils/i18n';
import type { ContinentId, IssueCategoryId, Language } from '../types/portal';

export type PortalRoute =
  | { view: 'home' }
  | { view: 'archive'; continent?: ContinentId; countryCode?: string; category?: IssueCategoryId }
  | { view: 'submit'; preselectedCountry?: string; preselectedCategory?: IssueCategoryId }
  | { view: 'contact' }
  | { view: 'admin' };

interface HeaderNavProps {
  lang: Language;
  route: PortalRoute;
  countsByCountry: Record<string, number>;
  countsByCategory: Record<string, number>;
  onNavigate: (route: PortalRoute) => void;
}

export function HeaderNav({
  lang,
  route,
  countsByCountry,
  countsByCategory,
  onNavigate,
}: HeaderNavProps) {
  const t = TRANSLATIONS[lang];
  const [openMenu, setOpenMenu] = useState<'continents' | 'categories' | null>(null);
  const [activeContinent, setActiveContinent] = useState<ContinentId>('asia');
  const [countryFilter, setCountryFilter] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleCountries = useMemo(() => {
    const q = countryFilter.trim().toLowerCase();
    const list = q ? COUNTRIES : getCountriesByContinent(activeContinent);
    if (!q) return list;
    return list.filter(
      (c) =>
        c.name.en.toLowerCase().includes(q) ||
        c.name.bn.toLowerCase().includes(q) ||
        (c.name.ar ?? '').toLowerCase().includes(q) ||
        c.code.toLowerCase() === q
    );
  }, [activeContinent, countryFilter]);

  const navigateAndClose = (next: PortalRoute) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark + Uploaded Logo */}
        <button
          type="button"
          onClick={() => navigateAndClose({ view: 'home' })}
          className="flex items-center gap-3 text-start cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0B2D59]"
        >
          <img
            src="/assets/aistudio/1795555637807_74616383.jpg"
            alt="Probashi Dalal Emblem"
            referrerPolicy="no-referrer"
            className="h-10 w-10 rounded-full border border-stone-300 object-cover"
          />
          <span className="text-lg font-bold tracking-tight text-[#0B2D59] sm:text-xl whitespace-nowrap shrink-0">
            {t.siteTitle}
          </span>
        </button>

        {/* Zone 2: Single-line Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => navigateAndClose({ view: 'home' })}
            className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              route.view === 'home'
                ? 'border-[#0B2D59] text-[#0B2D59] font-semibold'
                : 'border-transparent hover:text-[#0B2D59]'
            }`}
          >
            {t.navHome}
          </button>

          <button
            type="button"
            aria-expanded={openMenu === 'continents'}
            onClick={() => setOpenMenu((cur) => (cur === 'continents' ? null : 'continents'))}
            className={`inline-flex items-center gap-1 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              openMenu === 'continents' || (route.view === 'archive' && (route.continent || route.countryCode))
                ? 'border-[#0B2D59] text-[#0B2D59] font-semibold'
                : 'border-transparent hover:text-[#0B2D59]'
            }`}
          >
            <span>{t.navContinents}</span>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-expanded={openMenu === 'categories'}
            onClick={() => setOpenMenu((cur) => (cur === 'categories' ? null : 'categories'))}
            className={`inline-flex items-center gap-1 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              openMenu === 'categories' || (route.view === 'archive' && route.category)
                ? 'border-[#0B2D59] text-[#0B2D59] font-semibold'
                : 'border-transparent hover:text-[#0B2D59]'
            }`}
          >
            <span>{t.navCategories}</span>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose({ view: 'contact' })}
            className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              route.view === 'contact'
                ? 'border-[#0B2D59] text-[#0B2D59] font-semibold'
                : 'border-transparent hover:text-[#0B2D59]'
            }`}
          >
            {t.navContact}
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose({ view: 'admin' })}
            className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
              route.view === 'admin'
                ? 'border-[#0B2D59] text-[#0B2D59] font-semibold'
                : 'border-transparent hover:text-[#0B2D59]'
            }`}
          >
            {t.navAdmin}
          </button>
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigateAndClose({ view: 'submit' })}
            className="inline-flex items-center gap-2 rounded bg-[#B91C1C] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            <span>{t.submitCta}</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-stone-300 text-stone-700 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop 7-Continents & Countries Mega Dropdown */}
      {openMenu === 'continents' && (
        <div className="hidden lg:block border-t border-stone-200 bg-white shadow-lg">
          <div className="mx-auto max-w-7xl px-6 py-6">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-stone-200 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                {CONTINENTS.map((cont) => (
                  <button
                    key={cont.id}
                    type="button"
                    onClick={() => {
                      setActiveContinent(cont.id);
                      setCountryFilter('');
                    }}
                    className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      activeContinent === cont.id && !countryFilter
                        ? 'bg-[#0B2D59] text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {cont.name[lang]}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute start-3 top-2.5 h-4 w-4 text-stone-400" />
                  <input
                    type="search"
                    value={countryFilter}
                    onChange={(e) => setCountryFilter(e.target.value)}
                    placeholder={t.allCountries + '...'}
                    className="w-60 rounded border border-stone-300 bg-[#FBF9F5] py-1.5 ps-9 pe-3 text-xs text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => navigateAndClose({ view: 'archive', continent: activeContinent })}
                  className="rounded border border-[#0B2D59] px-3 py-1.5 text-xs font-semibold text-[#0B2D59] hover:bg-[#0B2D59] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  {CONTINENTS.find((c) => c.id === activeContinent)?.name[lang]}
                </button>
              </div>
            </div>

            <div className="grid max-h-72 grid-cols-4 gap-2 overflow-y-auto pe-1">
              {visibleCountries.map((country) => {
                const count = countsByCountry[country.code] ?? 0;
                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() =>
                      navigateAndClose({
                        view: 'archive',
                        continent: country.continent,
                        countryCode: country.code,
                      })
                    }
                    className="flex items-center justify-between rounded border border-stone-200 px-3 py-2 text-start text-xs hover:border-[#0B2D59] hover:bg-[#F4F0E8] transition-colors cursor-pointer"
                  >
                    <span className="truncate font-medium text-stone-800">
                      {country.name[lang]}
                    </span>
                    {count > 0 && (
                      <span className="ms-2 font-mono-tabular text-[11px] font-semibold text-[#B91C1C]">
                        {localizeDigits(count, lang)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Issue Categories Dropdown */}
      {openMenu === 'categories' && (
        <div className="hidden lg:block border-t border-stone-200 bg-white shadow-lg">
          <div className="mx-auto grid max-w-7xl grid-cols-4 gap-3 px-6 py-6">
            {ISSUE_CATEGORIES.map((cat, index) => {
              const count = countsByCategory[cat.id] ?? 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => navigateAndClose({ view: 'archive', category: cat.id })}
                  className="flex flex-col justify-between rounded border border-stone-200 p-4 text-start hover:border-[#0B2D59] hover:bg-[#FBF9F5] transition-colors cursor-pointer"
                >
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs text-stone-500">
                      <span className="font-mono-tabular">0{index + 1}.</span>
                      <span className="font-mono-tabular font-semibold text-[#0B2D59]">
                        {localizeDigits(count, lang)}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-stone-900">{cat.name[lang]}</div>
                    <p className="mt-1 line-clamp-2 text-xs text-stone-600">{cat.shortDesc[lang]}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => navigateAndClose({ view: 'home' })}
              className="rounded px-3 py-2.5 text-start text-sm font-medium text-stone-800 hover:bg-stone-100 cursor-pointer"
            >
              {t.navHome}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ view: 'archive', continent: 'asia' })}
              className="rounded px-3 py-2.5 text-start text-sm font-medium text-stone-800 hover:bg-stone-100 cursor-pointer"
            >
              {t.navContinents}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ view: 'archive', category: 'visa_fraud' })}
              className="rounded px-3 py-2.5 text-start text-sm font-medium text-stone-800 hover:bg-stone-100 cursor-pointer"
            >
              {t.navCategories}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ view: 'submit' })}
              className="rounded px-3 py-2.5 text-start text-sm font-medium text-[#B91C1C] hover:bg-stone-100 cursor-pointer"
            >
              {t.navSubmit}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ view: 'contact' })}
              className="rounded px-3 py-2.5 text-start text-sm font-medium text-stone-800 hover:bg-stone-100 cursor-pointer"
            >
              {t.navContact}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ view: 'admin' })}
              className="rounded px-3 py-2.5 text-start text-sm font-medium text-stone-800 hover:bg-stone-100 cursor-pointer"
            >
              {t.navAdmin}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
