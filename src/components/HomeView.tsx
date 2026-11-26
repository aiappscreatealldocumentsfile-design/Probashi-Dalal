import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Globe2, Lock, Search, ShieldAlert } from 'lucide-react';
import { CONTINENTS, COUNTRIES, getContinentInfo, getCountriesByContinent, getCountryByCode } from '../utils/geography';
import { getCategoryById, ISSUE_CATEGORIES } from '../utils/categories';
import { localizeDigits } from '../utils/calendars';
import { TRANSLATIONS } from '../utils/i18n';
import type { ContinentId, IssueCategoryId, Language, PublicReport } from '../types/portal';
import type { PortalRoute } from './HeaderNav';

interface HomeViewProps {
  lang: Language;
  reports: PublicReport[];
  countsByCountry: Record<string, number>;
  countsByCategory: Record<string, number>;
  countsByContinent: Record<string, number>;
  onNavigate: (route: PortalRoute) => void;
  onOpenReport: (report: PublicReport) => void;
}

export function HomeView({
  lang,
  reports,
  countsByCountry,
  countsByCategory,
  countsByContinent,
  onNavigate,
  onOpenReport,
}: HomeViewProps) {
  const t = TRANSLATIONS[lang];
  const [selectedContinent, setSelectedContinent] = useState<ContinentId>('asia');
  const [countrySearch, setCountrySearch] = useState('');

  const leadReport = reports[0];
  const secondaryReports = reports.slice(1, 7);

  const displayedCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    const base = q ? COUNTRIES : getCountriesByContinent(selectedContinent);
    const filtered = q
      ? base.filter(
          (c) =>
            c.name.en.toLowerCase().includes(q) ||
            c.name.bn.toLowerCase().includes(q) ||
            (c.name.ar ?? '').toLowerCase().includes(q) ||
            c.code.toLowerCase() === q
        )
      : base;

    // Sort active-case countries to the top within the continent so hotspots are immediately visible
    return [...filtered].sort((a, b) => {
      const ca = countsByCountry[a.code] ?? 0;
      const cb = countsByCountry[b.code] ?? 0;
      if (cb !== ca) return cb - ca;
      return a.name[lang].localeCompare(b.name[lang]);
    });
  }, [selectedContinent, countrySearch, countsByCountry, lang]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Editorial Hero + Lead Investigation Split */}
      <section className="grid grid-cols-1 gap-8 border-b border-stone-200 pb-10 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wide text-[#9A3412]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.heroKicker}</span>
            </div>

            <h1
              className="mt-3 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl lg:text-[2.65rem]"
              style={{ textWrap: 'balance' }}
            >
              {t.heroHeadline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700">
              {t.heroSubhead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'submit' })}
                className="inline-flex items-center gap-2 rounded bg-[#B91C1C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#991B1B] transition-colors cursor-pointer"
              >
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>{t.heroActionPrimary}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ view: 'archive', continent: 'asia' })}
                className="inline-flex items-center gap-2 rounded border border-[#0B2D59] bg-white px-5 py-3 text-sm font-semibold text-[#0B2D59] hover:bg-[#0B2D59] hover:text-white transition-colors cursor-pointer"
              >
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.heroActionSecondary}</span>
              </button>
            </div>
          </div>

          {/* Institutional Trust & Crest Strip */}
          <div className="mt-8 flex flex-col gap-4 border-t border-stone-200 pt-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <img
                src="/assets/aistudio/1795555637807_74616383.jpg"
                alt="Amiprobashi Dalal Official Seal"
                referrerPolicy="no-referrer"
                className="h-12 w-12 shrink-0 rounded-full border border-stone-300 object-cover sm:h-14 sm:w-14"
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-[#0B2D59]">proboshidalal.com</div>
                <div className="text-xs leading-snug text-stone-600">{t.noLoginBadge}</div>
              </div>
            </div>
            <div className="flex items-center gap-6 border-t border-stone-200 pt-3 text-xs sm:border-t-0 sm:border-s sm:pt-0 sm:ps-6 shrink-0">
              <div>
                <div className="font-mono-tabular text-lg font-bold text-[#0B2D59]">
                  {localizeDigits(reports.length, lang)}
                </div>
                <div className="text-stone-500">{t.casesCountSuffix}</div>
              </div>
              <div>
                <div className="font-mono-tabular text-lg font-bold text-[#9A3412]">
                  {localizeDigits(CONTINENTS.length, lang)}
                </div>
                <div className="text-stone-500">{t.navContinents}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Lead Dossier Spotlight */}
        {leadReport && (
          <article className="flex flex-col justify-between rounded border border-stone-200 bg-white p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-3 text-xs text-stone-600">
                <span className="font-semibold text-[#B91C1C]">{t.leadDossierLabel}</span>
                <span className="font-mono-tabular font-medium text-stone-500">{leadReport.caseNumber}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="font-semibold text-[#0B2D59]">
                  {getCountryByCode(leadReport.countryCode)?.name[lang] ?? leadReport.countryCode}
                </span>
                <span aria-hidden="true">·</span>
                <span>{getCategoryById(leadReport.category).name[lang]}</span>
              </div>

              <h2
                className="mt-2 text-xl font-bold leading-snug text-stone-900 sm:text-2xl"
                style={{ textWrap: 'balance' }}
              >
                {leadReport.title[lang] || leadReport.title.bn || leadReport.title.en}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                {leadReport.summary[lang] || leadReport.summary.bn || leadReport.summary.en}
              </p>

              {leadReport.financialLoss && (
                <div className="mt-4 border-t border-stone-100 pt-3 text-xs">
                  <span className="text-stone-500">{t.financialLossLabel}: </span>
                  <span className="font-mono-tabular font-semibold text-[#B91C1C]">
                    {leadReport.financialLoss}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-4">
              {leadReport.verifiedEvidence ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {t.verifiedLabel}
                </span>
              ) : (
                <span className="text-xs text-stone-500">{leadReport.locationDetail}</span>
              )}

              <button
                type="button"
                onClick={() => onOpenReport(leadReport)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2D59] hover:text-[#9A3412] cursor-pointer"
              >
                <span>{t.readDossier}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        )}
      </section>

      {/* 8 Issue-Based Categories Section */}
      <section className="border-b border-stone-200 py-10">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">{t.issueCategoriesTitle}</h2>
            <p className="mt-1 text-sm text-stone-600">{t.issueCategoriesSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ISSUE_CATEGORIES.map((cat, idx) => {
            const count = countsByCategory[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate({ view: 'archive', category: cat.id as IssueCategoryId })}
                className="group flex flex-col justify-between rounded border border-stone-200 bg-white p-5 text-start transition-colors hover:border-[#0B2D59] hover:bg-[#F4F0E8] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-mono-tabular font-semibold text-[#9A3412]">
                      {localizeDigits(String(idx + 1).padStart(2, '0'), lang)}.
                    </span>
                    <span className="font-mono-tabular font-semibold text-[#0B2D59]">
                      {localizeDigits(count, lang)} {lang === 'en' ? 'cases' : ''}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-stone-900 group-hover:text-[#0B2D59]">
                    {cat.name[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{cat.shortDesc[lang]}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 7 Continents & Country-Wise Automated Filing Explorer */}
      <section className="border-b border-stone-200 py-10">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">{t.continentsTitle}</h2>
            <p className="mt-1 text-sm text-stone-600">{t.continentsSubtitle}</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute start-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="search"
              value={countrySearch}
              onChange={(e) => setCountrySearch(e.target.value)}
              placeholder={t.allCountries + '...'}
              aria-label={t.allCountries}
              className="w-full rounded border border-stone-300 bg-white py-2 ps-9 pe-3 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
            />
          </div>
        </div>

        {/* Continent Tabs */}
        <div className="mb-5 flex flex-wrap gap-2 border-b border-stone-200 pb-4" role="tablist">
          {CONTINENTS.map((cont) => {
            const count = countsByContinent[cont.id] ?? 0;
            const active = selectedContinent === cont.id && !countrySearch.trim();
            return (
              <button
                key={cont.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedContinent(cont.id);
                  setCountrySearch('');
                }}
                className={`inline-flex items-center gap-2 rounded px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0B2D59] text-white'
                    : 'border border-stone-200 bg-white text-stone-700 hover:border-[#0B2D59]'
                }`}
              >
                <span>{cont.name[lang]}</span>
                <span
                  className={`font-mono-tabular text-xs ${
                    active ? 'text-[#F59E0B]' : 'text-stone-500'
                  }`}
                >
                  ({localizeDigits(count, lang)})
                </span>
              </button>
            );
          })}
        </div>

        {/* Country Folder Grid */}
        <div className="grid max-h-80 grid-cols-2 gap-2.5 overflow-y-auto pe-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {displayedCountries.map((country) => {
            const count = countsByCountry[country.code] ?? 0;
            return (
              <button
                key={country.code}
                type="button"
                onClick={() =>
                  onNavigate({
                    view: 'archive',
                    continent: country.continent,
                    countryCode: country.code,
                  })
                }
                className={`flex items-center justify-between rounded border px-3 py-2.5 text-start text-xs sm:text-sm transition-colors cursor-pointer ${
                  count > 0
                    ? 'border-[#0B2D59]/30 bg-white font-semibold text-stone-900 hover:border-[#0B2D59]'
                    : 'border-stone-200 bg-[#FBF9F5] text-stone-700 hover:border-stone-400 hover:bg-white'
                }`}
              >
                <span className="truncate">{country.name[lang]}</span>
                <span
                  className={`ms-2 font-mono-tabular text-xs shrink-0 ${
                    count > 0 ? 'font-bold text-[#B91C1C]' : 'text-stone-400'
                  }`}
                >
                  {localizeDigits(count, lang)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Latest Published Exposés */}
      <section className="py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">{t.latestExposesTitle}</h2>
            <p className="mt-1 text-sm text-stone-600">{t.latestExposesSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'archive' })}
            className="text-sm font-semibold text-[#0B2D59] hover:text-[#9A3412] whitespace-nowrap cursor-pointer"
          >
            {t.allCountries} →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondaryReports.map((rep) => {
            const country = getCountryByCode(rep.countryCode);
            const continent = getContinentInfo(rep.continent);
            const cat = getCategoryById(rep.category);
            return (
              <article
                key={rep.id}
                className="flex flex-col justify-between rounded border border-stone-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="font-mono-tabular font-semibold text-[#0B2D59]">{rep.caseNumber}</span>
                    <span>{continent.name[lang]} · {country?.name[lang] ?? rep.countryCode}</span>
                  </div>

                  <div className="mt-2 text-xs font-medium text-[#9A3412]">{cat.name[lang]}</div>

                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-stone-900">
                    {rep.title[lang] || rep.title.bn || rep.title.en}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600">
                    {rep.summary[lang] || rep.summary.bn || rep.summary.en}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3">
                  {rep.verifiedEvidence ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.verifiedLabel}
                    </span>
                  ) : (
                    <span className="text-xs text-stone-400">{rep.locationDetail || ''}</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenReport(rep)}
                    className="text-xs font-semibold text-[#0B2D59] hover:text-[#9A3412] cursor-pointer"
                  >
                    {t.readDossier} →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
