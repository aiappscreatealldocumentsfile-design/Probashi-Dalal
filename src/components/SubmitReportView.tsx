import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  FileUp,
  Lock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { COUNTRIES, detectCountryFromText, getContinentInfo, getCountryByCode } from '../utils/geography';
import { detectIssueCategoryFromText, getCategoryById, ISSUE_CATEGORIES } from '../utils/categories';
import { submitAnonymousReport, type SubmitReportResponse } from '../utils/api';
import { TRANSLATIONS } from '../utils/i18n';
import type { IssueCategoryId, Language } from '../types/portal';
import type { PortalRoute } from './HeaderNav';

interface SubmitReportViewProps {
  lang: Language;
  preselectedCountry?: string;
  preselectedCategory?: IssueCategoryId;
  onNavigate: (route: PortalRoute) => void;
}

interface PendingUpload {
  id: string;
  name: string;
  mimeType: string;
  dataBase64: string;
  sizeBytes: number;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function SubmitReportView({
  lang,
  preselectedCountry,
  preselectedCategory,
  onNavigate,
}: SubmitReportViewProps) {
  const t = TRANSLATIONS[lang];

  const [title, setTitle] = useState('');
  const [countryCode, setCountryCode] = useState(preselectedCountry || 'AUTO');
  const [category, setCategory] = useState<string>(preselectedCategory || 'auto');
  const [accusedEntity, setAccusedEntity] = useState('');
  const [locationDetail, setLocationDetail] = useState('');
  const [financialLoss, setFinancialLoss] = useState('');
  const [narrative, setNarrative] = useState('');
  const [attachments, setAttachments] = useState<PendingUpload[]>([]);

  // Private AES-256 Encrypted Whistleblower Identity Vault
  const [submitterName, setSubmitterName] = useState('');
  const [submitterPhone, setSubmitterPhone] = useState('');
  const [submitterEmail, setSubmitterEmail] = useState('');
  const [submitterAddress, setSubmitterAddress] = useState('');
  const [submitterPhoto, setSubmitterPhoto] = useState<{ base64: string; mimeType: string; name: string } | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmitReportResponse | null>(null);

  const sortedCountries = useMemo(
    () => [...COUNTRIES].sort((a, b) => a.name[lang].localeCompare(b.name[lang])),
    [lang]
  );

  // Live automated country & category preview
  const resolvedPreview = useMemo(() => {
    const combined = `${title} ${locationDetail} ${narrative}`;
    const detectedCountry =
      countryCode !== 'AUTO'
        ? getCountryByCode(countryCode)
        : detectCountryFromText(combined) ?? getCountryByCode('BD');
    const detectedCat =
      category !== 'auto'
        ? getCategoryById(category)
        : getCategoryById(detectIssueCategoryFromText(combined) ?? 'visa_fraud');
    return {
      country: detectedCountry,
      continent: detectedCountry ? getContinentInfo(detectedCountry.continent) : undefined,
      category: detectedCat,
    };
  }, [countryCode, category, title, locationDetail, narrative]);

  const handleEvidenceFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setErrorMsg('');
    if (attachments.length + files.length > 5) {
      setErrorMsg(lang === 'bn' ? 'সর্বোচ্চ ৫টি ফাইল আপলোড করা যাবে।' : 'Maximum 5 evidence files allowed.');
      return;
    }

    const added: PendingUpload[] = [];
    for (const file of files) {
      if (file.size > 10 * 1024 * 1024) {
        setErrorMsg(`${file.name} exceeds 10MB limit.`);
        continue;
      }
      const dataBase64 = await readFileAsBase64(file);
      added.push({
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        name: file.name,
        mimeType: file.type || 'application/octet-stream',
        dataBase64,
        sizeBytes: file.size,
      });
    }
    setAttachments((prev) => [...prev, ...added]);
    e.target.value = '';
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Submitter photo must be under 5MB.');
      return;
    }
    const base64 = await readFileAsBase64(file);
    setSubmitterPhoto({ base64, mimeType: file.type, name: file.name });
    e.target.value = '';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await submitAnonymousReport({
        title,
        countryCode,
        category,
        accusedEntity,
        locationDetail,
        financialLoss,
        narrative,
        language: lang,
        attachments: attachments.map((a) => ({
          name: a.name,
          mimeType: a.mimeType,
          dataBase64: a.dataBase64,
        })),
        identity: {
          name: submitterName,
          phone: submitterPhone,
          email: submitterEmail,
          address: submitterAddress,
          photoBase64: submitterPhoto?.base64,
          photoMimeType: submitterPhoto?.mimeType,
        },
      });
      setReceipt(res);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    const routedCountry = getCountryByCode(receipt.countryCode);
    const routedContinent = routedCountry ? getContinentInfo(routedCountry.continent) : undefined;
    const routedCategory = getCategoryById(receipt.category);

    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded border border-[#14532D]/30 bg-white p-8">
          <div className="flex items-center gap-3 text-[#14532D]">
            <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
            <h1 className="text-2xl font-bold">{t.submitSuccessTitle}</h1>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-stone-700">{t.submitSuccessBody}</p>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-stone-200 py-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-stone-500">{t.caseNumberLabel}</dt>
              <dd className="mt-1 font-mono-tabular text-lg font-bold text-[#0B2D59]">
                {receipt.caseNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-stone-500">{t.autoRoutedLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {routedContinent?.name[lang]} / {routedCountry?.name[lang]} · {routedCategory.name[lang]}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                setTitle('');
                setNarrative('');
                setAccusedEntity('');
                setLocationDetail('');
                setFinancialLoss('');
                setAttachments([]);
                setSubmitterName('');
                setSubmitterPhone('');
                setSubmitterEmail('');
                setSubmitterAddress('');
                setSubmitterPhoto(null);
              }}
              className="rounded bg-[#0B2D59] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163D70] cursor-pointer"
            >
              {t.submitAnother}
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'home' })}
              className="rounded border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50 cursor-pointer"
            >
              {t.backToHome}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <button
        type="button"
        onClick={() => onNavigate({ view: 'home' })}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#0B2D59] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.backToHome}</span>
      </button>

      <div className="border-b border-stone-200 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#14532D]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>{t.noLoginBadge}</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-stone-900 sm:text-3xl">{t.submitTitle}</h1>
        <p className="mt-2 text-sm leading-relaxed text-stone-600">{t.submitSubtitle}</p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mt-6 flex items-center gap-2 rounded border border-[#B91C1C]/40 bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        {/* Section 1: Public Case Details */}
        <section className="rounded border border-stone-200 bg-white p-6">
          <h2 className="text-lg font-bold text-[#0B2D59]">{t.publicSectionTitle}</h2>
          <p className="mt-1 text-xs text-stone-600">{t.publicSectionNote}</p>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="report-title" className="mb-1.5 block text-sm font-semibold text-stone-800">
                {t.fieldTitle} *
              </label>
              <input
                id="report-title"
                required
                minLength={5}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="report-country" className="mb-1.5 block text-sm font-semibold text-stone-800">
                  {t.fieldCountry}
                </label>
                <select
                  id="report-country"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                >
                  <option value="AUTO">
                    {lang === 'bn'
                      ? 'স্বয়ংক্রিয় শনাক্তকরণ (রিপোর্ট থেকে দেশ খুঁজবে)'
                      : lang === 'ar'
                      ? 'اكتشاف تلقائي من نص البلاغ'
                      : 'Auto-Detect Country from Narrative'}
                  </option>
                  {sortedCountries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name[lang]} ({getContinentInfo(c.continent).name[lang]})
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-stone-500">{t.fieldCountryAutoHint}</p>
              </div>

              <div>
                <label htmlFor="report-category" className="mb-1.5 block text-sm font-semibold text-stone-800">
                  {t.fieldCategory}
                </label>
                <select
                  id="report-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                >
                  <option value="auto">
                    {lang === 'bn'
                      ? 'স্বয়ংক্রিয় খাত নির্ধারণ'
                      : lang === 'ar'
                      ? 'تصنيف تلقائي حسب النص'
                      : 'Auto-Classify Issue Category'}
                  </option>
                  {ISSUE_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Automated Routing Live Preview */}
            <div className="rounded border border-stone-200 bg-[#F4F0E8] px-4 py-2.5 text-xs text-stone-700">
              <span className="font-semibold text-[#0B2D59]">{t.autoRoutedLabel}: </span>
              <span>
                {resolvedPreview.continent?.name[lang]} / {resolvedPreview.country?.name[lang]} ·{' '}
                {resolvedPreview.category.name[lang]}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="report-accused" className="mb-1.5 block text-xs font-semibold text-stone-800">
                  {t.fieldAccused}
                </label>
                <input
                  id="report-accused"
                  value={accusedEntity}
                  onChange={(e) => setAccusedEntity(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="report-location" className="mb-1.5 block text-xs font-semibold text-stone-800">
                  {t.fieldLocation}
                </label>
                <input
                  id="report-location"
                  value={locationDetail}
                  onChange={(e) => setLocationDetail(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="report-loss" className="mb-1.5 block text-xs font-semibold text-stone-800">
                  {t.fieldLoss}
                </label>
                <input
                  id="report-loss"
                  value={financialLoss}
                  onChange={(e) => setFinancialLoss(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="report-narrative" className="mb-1.5 block text-sm font-semibold text-stone-800">
                {t.fieldNarrative} *
              </label>
              <textarea
                id="report-narrative"
                required
                minLength={15}
                rows={5}
                value={narrative}
                onChange={(e) => setNarrative(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="report-files" className="mb-1.5 block text-sm font-semibold text-stone-800">
                {t.fieldEvidence}
              </label>
              <label
                htmlFor="report-files"
                className="flex cursor-pointer items-center justify-center gap-2 rounded border border-dashed border-stone-400 bg-[#FBF9F5] px-4 py-5 text-sm text-stone-700 hover:border-[#0B2D59] hover:bg-stone-100"
              >
                <FileUp className="h-4 w-4 text-[#0B2D59]" aria-hidden="true" />
                <span>{t.fieldEvidenceHint}</span>
                <input
                  id="report-files"
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp,application/pdf,video/mp4,video/webm"
                  onChange={handleEvidenceFiles}
                  className="sr-only"
                />
              </label>
              {attachments.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs">
                  {attachments.map((att) => (
                    <li
                      key={att.id}
                      className="flex items-center justify-between rounded border border-stone-200 bg-stone-50 px-3 py-2"
                    >
                      <span className="truncate font-medium text-stone-800">
                        {att.name} ({Math.round(att.sizeBytes / 1024)} KB)
                      </span>
                      <button
                        type="button"
                        onClick={() => setAttachments((prev) => prev.filter((p) => p.id !== att.id))}
                        aria-label={`Remove ${att.name}`}
                        className="text-[#B91C1C] hover:underline cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* Section 2: Encrypted Whistleblower Identity Vault */}
        <section className="rounded border border-[#0B2D59]/30 bg-white p-6">
          <div className="flex items-center gap-2 text-[#0B2D59]">
            <Lock className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-bold">{t.privateSectionTitle}</h2>
          </div>
          <p className="mt-1 text-xs text-stone-600">{t.privateSectionNote}</p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wb-name" className="mb-1.5 block text-xs font-semibold text-stone-800">
                {t.fieldSubmitterName}
              </label>
              <input
                id="wb-name"
                value={submitterName}
                onChange={(e) => setSubmitterName(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wb-phone" className="mb-1.5 block text-xs font-semibold text-stone-800">
                {t.fieldSubmitterPhone}
              </label>
              <input
                id="wb-phone"
                value={submitterPhone}
                onChange={(e) => setSubmitterPhone(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wb-email" className="mb-1.5 block text-xs font-semibold text-stone-800">
                {t.fieldSubmitterEmail}
              </label>
              <input
                id="wb-email"
                type="email"
                value={submitterEmail}
                onChange={(e) => setSubmitterEmail(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wb-address" className="mb-1.5 block text-xs font-semibold text-stone-800">
                {t.fieldSubmitterAddress}
              </label>
              <input
                id="wb-address"
                value={submitterAddress}
                onChange={(e) => setSubmitterAddress(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="wb-photo" className="mb-1.5 block text-xs font-semibold text-stone-800">
                {t.fieldSubmitterPhoto}
              </label>
              <input
                id="wb-photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="block w-full text-xs text-stone-700 file:me-3 file:rounded file:border-0 file:bg-stone-200 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-stone-800"
              />
              {submitterPhoto && (
                <div className="mt-2 flex items-center gap-3 text-xs text-[#14532D]">
                  <span>{submitterPhoto.name}</span>
                  <button
                    type="button"
                    onClick={() => setSubmitterPhoto(null)}
                    className="text-[#B91C1C] underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#991B1B] disabled:opacity-60 cursor-pointer"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>{submitting ? t.submittingButton : t.submitButton}</span>
          </button>
        </div>
      </form>
    </main>
  );
}
