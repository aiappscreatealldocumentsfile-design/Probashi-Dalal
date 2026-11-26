import { CheckCircle2, FileText, MapPin, ShieldCheck, X } from 'lucide-react';
import { getCategoryById } from '../utils/categories';
import { getContinentInfo, getCountryByCode } from '../utils/geography';
import { TRANSLATIONS } from '../utils/i18n';
import type { Language, PublicReport } from '../types/portal';

interface DossierModalProps {
  report: PublicReport | null;
  lang: Language;
  onClose: () => void;
  onBrowseCountry: (countryCode: string) => void;
}

export function DossierModal({ report, lang, onClose, onBrowseCountry }: DossierModalProps) {
  if (!report) return null;

  const t = TRANSLATIONS[lang];
  const country = getCountryByCode(report.countryCode);
  const continent = getContinentInfo(report.continent);
  const category = getCategoryById(report.category);

  const title = report.title[lang] || report.title.bn || report.title.en;
  const body = report.body[lang] || report.body.bn || report.body.en;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded border border-stone-300 bg-[#FBF9F5] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
            <span className="font-mono-tabular font-semibold text-[#0B2D59]">{report.caseNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{continent.name[lang]}</span>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseCountry(report.countryCode);
              }}
              className="font-semibold text-[#9A3412] underline decoration-stone-300 underline-offset-4 hover:text-[#0B2D59] cursor-pointer"
            >
              {country?.name[lang] ?? report.countryCode}
            </button>
            <span aria-hidden="true">·</span>
            <span>{category.name[lang]}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="rounded border border-stone-300 p-1.5 text-stone-700 hover:bg-stone-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2
          id="dossier-title"
          className="mt-5 text-2xl font-bold leading-snug text-stone-900 sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h2>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-stone-200 py-3 text-xs text-stone-600">
          {report.verifiedEvidence && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#14532D]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {t.verifiedLabel}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-[#0B2D59]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {t.privacyGuarantee}
          </span>
          {report.publishedAt && (
            <span className="font-mono-tabular">
              {t.publishedOnLabel}: {new Date(report.publishedAt).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* Structured Dossier Metadata */}
        <dl className="mt-5 grid grid-cols-1 gap-3 border-b border-stone-200 pb-5 text-sm sm:grid-cols-2">
          {report.accusedEntity && (
            <div>
              <dt className="text-xs font-medium text-stone-500">{t.accusedLabel}</dt>
              <dd className="mt-0.5 font-semibold text-stone-900">{report.accusedEntity}</dd>
            </div>
          )}
          {report.financialLoss && (
            <div>
              <dt className="text-xs font-medium text-stone-500">{t.financialLossLabel}</dt>
              <dd className="mt-0.5 font-mono-tabular font-semibold text-[#B91C1C]">{report.financialLoss}</dd>
            </div>
          )}
          {report.locationDetail && (
            <div>
              <dt className="text-xs font-medium text-stone-500">{t.locationLabel}</dt>
              <dd className="mt-0.5 inline-flex items-center gap-1 text-stone-800">
                <MapPin className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
                {report.locationDetail}
              </dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-medium text-stone-500">{t.filedUnderLabel}</dt>
            <dd className="mt-0.5 text-stone-800">
              {continent.name[lang]} / {country?.name[lang]} · {category.name[lang]}
            </dd>
          </div>
        </dl>

        {/* Main Narrative */}
        <div className="mt-6 max-w-prose text-base leading-relaxed text-stone-800 whitespace-pre-line">
          {body}
        </div>

        {/* Public Evidence Attachments */}
        {report.attachments.length > 0 && (
          <div className="mt-8 border-t border-stone-200 pt-6">
            <h3 className="mb-3 text-sm font-semibold text-stone-900">{t.evidenceFilesLabel}</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {report.attachments.map((att) => (
                <div key={att.id} className="overflow-hidden rounded border border-stone-200 bg-white">
                  {att.kind === 'image' && (
                    <img
                      src={att.url}
                      alt={att.originalName}
                      referrerPolicy="no-referrer"
                      className="h-52 w-full object-cover"
                    />
                  )}
                  {att.kind === 'video' && (
                    <video src={att.url} controls className="h-52 w-full bg-black" />
                  )}
                  {att.kind === 'document' && (
                    <a
                      href={att.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 text-sm font-medium text-[#0B2D59] hover:bg-stone-50"
                    >
                      <FileText className="h-5 w-5 shrink-0" />
                      <span className="truncate">{att.originalName}</span>
                    </a>
                  )}
                  <div className="border-t border-stone-100 px-3 py-2 text-xs text-stone-500 truncate">
                    {att.originalName}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
