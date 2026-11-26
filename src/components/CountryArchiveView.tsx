import { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, FolderOpen, Search, ShieldAlert } from 'lucide-react';
import { CONTINENTS, COUNTRIES, getContinentInfo, getCountryByCode } from '../utils/geography';
import { getCategoryById, ISSUE_CATEGORIES } from '../utils/categories';
import { localizeDigits } from '../utils/calendars';
import { TRANSLATIONS } from '../utils/i18n';
import type { ContinentId, IssueCategoryId, Language, PublicReport } from '../types/portal';
import type { PortalRoute } from './HeaderNav';

interface CountryArchiveViewProps {
  lang: Language;
  reports: PublicReport[];
  continent?: ContinentId;
  countryCode?: string;
  category?: IssueCategoryId;
  onNavigate: (route: PortalRoute) => void;
  onOpenReport: (report: PublicReport) => void;
}

export function CountryArchiveView({
  lang,
  reports,
  continent,
  countryCode,
  category,
  onNavigate,
  onOpenReport,
}: CountryArchiveViewProps) {
  const t = TRANSLATIONS[lang];
  const [searchQuery, setSearchQuery] = useState('');

  const selectedCountry = countryCode ? getCountryByCode(countryCode) : undefined;
  const selectedContinent = continent ? getContinentInfo(continent) : selectedCountry ? getContinentInfo(selectedCountry.continent) : undefined;
  const selectedCategory = category ? getCategoryById(category) : undefined;

  const countriesForFilter = useMemo(() => {
    if (!continent) return COUNTRIES;
    return COUNTRIES.filter((c) => c.continent === continent);
  }, [continent]);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reports.filter((r) => {
      if (countryCode && r.countryCode.toUpperCase() !== countryCode.toUpperCase()) return false;
      if (!countryCode && continent && r.continent !== continent) return false;
      if (category && r.category !== category) return false;
      if (q) {
        const hay = [
          r.caseNumber,
          r.title.bn,
          r.title.en,
          r.title.ar ?? '',
          r.summary.bn,
          r.summary.en,
          r.accusedEntity ?? '',
          r.locationDetail ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [reports, countryCode, continent, category, searchQuery]);

  const heading = selectedCountry
    ? `${selectedCountry.name[lang]} — ${selectedContinent?.name[lang]}`
    : selectedContinent
    ? selectedContinent.name[lang]
    : selectedCategory
    ? selectedCategory.name[lang]
    : t.allCountries;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#0B2D59] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.backToHome}</span>
          </button>

          <h1 className="text-2xl font-bold text-stone-900 sm:text-3xl">{heading}</h1>
          <p className="mt-1 text-sm text-stone-600">
            <span className="font-mono-tabular font-semibold text-[#0B2D59]">
              {localizeDigits(filteredReports.length, lang)}
            </span>{' '}
            {t.casesCountSuffix}
            {selectedCategory ? ` · ${selectedCategory.name[lang]}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onNavigate({
              view: 'submit',
              preselectedCountry: countryCode,
              preselectedCategory: category,
            })
          }
          className="inline-flex items-center gap-2 rounded bg-[#B91C1C] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#991B1B] cursor-pointer"
        >
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          <span>{t.reportInCountryCta}</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="mb-8 grid grid-cols-1 gap-3 rounded border border-stone-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="archive-continent" className="mb-1 block text-xs font-medium text-stone-600">
            {t.navContinents}
          </label>
          <select
            id="archive-continent"
            value={continent ?? ''}
            onChange={(e) => {
              const nextCont = (e.target.value || undefined) as ContinentId | undefined;
              onNavigate({ view: 'archive', continent: nextCont, category });
            }}
            className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
          >
            <option value="">{t.allCountries}</option>
            {CONTINENTS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="archive-country" className="mb-1 block text-xs font-medium text-stone-600">
            {t.fieldCountry}
          </label>
          <select
            id="archive-country"
            value={countryCode ?? ''}
            onChange={(e) => {
              const nextCode = e.target.value || undefined;
              const info = nextCode ? getCountryByCode(nextCode) : undefined;
              onNavigate({
                view: 'archive',
                continent: info?.continent ?? continent,
                countryCode: nextCode,
                category,
              });
            }}
            className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
          >
            <option value="">{t.allCountries}</option>
            {countriesForFilter.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="archive-category" className="mb-1 block text-xs font-medium text-stone-600">
            {t.fieldCategory}
          </label>
          <select
            id="archive-category"
            value={category ?? ''}
            onChange={(e) => {
              const nextCat = (e.target.value || undefined) as IssueCategoryId | undefined;
              onNavigate({ view: 'archive', continent, countryCode, category: nextCat });
            }}
            className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
          >
            <option value="">{t.allCategories}</option>
            {ISSUE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="archive-search" className="mb-1 block text-xs font-medium text-stone-600">
            {t.searchPlaceholder}
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute start-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              id="archive-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded border border-stone-300 bg-[#FBF9F5] py-2 ps-9 pe-3 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Results List */}
      {filteredReports.length === 0 ? (
        <div className="rounded border border-stone-200 bg-white p-12 text-center">
          <FolderOpen className="mx-auto h-10 w-10 text-stone-400" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-bold text-stone-900">{t.noReportsFound}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">{t.noReportsHint}</p>
          <button
            type="button"
            onClick={() =>
              onNavigate({
                view: 'submit',
                preselectedCountry: countryCode,
                preselectedCategory: category,
              })
            }
            className="mt-6 inline-flex items-center gap-2 rounded bg-[#0B2D59] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163D70] cursor-pointer"
          >
            {t.reportInCountryCta}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredReports.map((rep) => {
            const cInfo = getCountryByCode(rep.countryCode);
            const catInfo = getCategoryById(rep.category);
            return (
              <article
                key={rep.id}
                className="flex flex-col justify-between rounded border border-stone-200 bg-white p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="font-mono-tabular font-semibold text-[#0B2D59]">{rep.caseNumber}</span>
                    <span>
                      {cInfo?.name[lang] ?? rep.countryCode} · {catInfo.name[lang]}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold leading-snug text-stone-900">
                    {rep.title[lang] || rep.title.bn || rep.title.en}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {rep.summary[lang] || rep.summary.bn || rep.summary.en}
                  </p>

                  {rep.accusedEntity && (
                    <div className="mt-3 text-xs text-stone-600">
                      <span className="font-medium text-stone-500">{t.accusedLabel}: </span>
                      <span className="font-semibold text-stone-800">{rep.accusedEntity}</span>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                  {rep.verifiedEvidence ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {t.verifiedLabel}
                    </span>
                  ) : (
                    <span className="text-xs text-stone-500">{rep.locationDetail}</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenReport(rep)}
                    className="text-sm font-semibold text-[#0B2D59] hover:text-[#9A3412] cursor-pointer"
                  >
                    {t.readDossier} →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
