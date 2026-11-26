import { useCallback, useEffect, useState } from 'react';
import { TopUtilityBar } from './components/TopUtilityBar';
import { HeaderNav, type PortalRoute } from './components/HeaderNav';
import { HomeView } from './components/HomeView';
import { CountryArchiveView } from './components/CountryArchiveView';
import { SubmitReportView } from './components/SubmitReportView';
import { ContactHelplineView } from './components/ContactHelplineView';
import { AdminPortalView } from './components/AdminPortalView';
import { DossierModal } from './components/DossierModal';
import { Footer } from './components/Footer';
import { fetchPublicBootstrap, type BootstrapResponse } from './utils/api';
import type { Language, PublicReport } from './types/portal';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [route, setRoute] = useState<PortalRoute>({ view: 'home' });
  const [selectedReport, setSelectedReport] = useState<PublicReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<BootstrapResponse>({
    reports: [],
    ticker: [],
    countsByCountry: {},
    countsByCategory: {},
    countsByContinent: {},
  });

  const loadData = useCallback(async () => {
    try {
      const res = await fetchPublicBootstrap();
      setData(res);
    } catch {
      // Keep previous state on transient network failure
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleNavigate = (next: PortalRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <TopUtilityBar lang={lang} onChangeLang={setLang} ticker={data.ticker} />

      <HeaderNav
        lang={lang}
        route={route}
        countsByCountry={data.countsByCountry}
        countsByCategory={data.countsByCategory}
        onNavigate={handleNavigate}
      />

      <div className="flex-1">
        {loading && data.reports.length === 0 ? (
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-stone-500">
            Loading Probashi Dalal portal...
          </div>
        ) : (
          <>
            {route.view === 'home' && (
              <HomeView
                lang={lang}
                reports={data.reports}
                countsByCountry={data.countsByCountry}
                countsByCategory={data.countsByCategory}
                countsByContinent={data.countsByContinent}
                onNavigate={handleNavigate}
                onOpenReport={setSelectedReport}
              />
            )}

            {route.view === 'archive' && (
              <CountryArchiveView
                lang={lang}
                reports={data.reports}
                continent={route.continent}
                countryCode={route.countryCode}
                category={route.category}
                onNavigate={handleNavigate}
                onOpenReport={setSelectedReport}
              />
            )}

            {route.view === 'submit' && (
              <SubmitReportView
                lang={lang}
                preselectedCountry={route.preselectedCountry}
                preselectedCategory={route.preselectedCategory}
                onNavigate={handleNavigate}
              />
            )}

            {route.view === 'contact' && (
              <ContactHelplineView lang={lang} onNavigate={handleNavigate} />
            )}

            {route.view === 'admin' && (
              <AdminPortalView lang={lang} onDataChanged={loadData} />
            )}
          </>
        )}
      </div>

      <Footer lang={lang} onNavigate={handleNavigate} />

      <DossierModal
        report={selectedReport}
        lang={lang}
        onClose={() => setSelectedReport(null)}
        onBrowseCountry={(countryCode) =>
          handleNavigate({ view: 'archive', countryCode })
        }
      />
    </div>
  );
}
