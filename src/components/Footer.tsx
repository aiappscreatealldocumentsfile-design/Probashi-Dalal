import { Mail, MessageCircle, Send, Share2 } from 'lucide-react';
import { SOCIAL_CHANNELS } from '../utils/social';
import { TRANSLATIONS } from '../utils/i18n';
import type { Language } from '../types/portal';
import type { PortalRoute } from './HeaderNav';

interface FooterProps {
  lang: Language;
  onNavigate: (route: PortalRoute) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="border-t border-stone-300 bg-[#0B2D59] text-stone-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Founder Credit */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/1795555637807_74616383.jpg"
                alt="Probashi Dalal Logo"
                referrerPolicy="no-referrer"
                className="h-12 w-12 rounded-full border border-[#F59E0B]/60 object-cover"
              />
              <div>
                <div className="text-lg font-bold text-white">proboshidalal.com</div>
                <div className="text-xs text-stone-300">{t.siteTitle}</div>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-[#F59E0B]">{t.tagline}</p>
            <p className="mt-3 text-xs leading-relaxed text-stone-300">{t.footerDisclaimer}</p>
            <p className="mt-4 text-sm font-semibold text-white">
              Founded &amp; Directed by: Al-Muntakim Hossain Mahtab
            </p>
            {lang !== 'en' && (
              <p className="mt-0.5 text-xs text-stone-300">{t.footerCredit}</p>
            )}
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
              {t.navHome}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'home' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  {t.navHome}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'archive', continent: 'asia' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  {t.navContinents}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'submit' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  {t.navSubmit}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'contact' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  {t.navContact}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'admin' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  {t.navAdmin}
                </button>
              </li>
            </ul>
          </div>

          {/* 10 Official Social, Messaging & Email Channels */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
              {t.directChannelsTitle}
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              {SOCIAL_CHANNELS.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.href}
                  target={ch.kind === 'email' ? undefined : '_blank'}
                  rel={ch.kind === 'email' ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 rounded border border-white/15 bg-white/5 px-2.5 py-2 text-stone-100 hover:border-[#F59E0B] hover:bg-white/10 transition-colors"
                >
                  {ch.kind === 'email' ? (
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  ) : ch.kind === 'messaging' ? (
                    <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  ) : ch.id === 'telegram' ? (
                    <Send className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  ) : (
                    <Share2 className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  )}
                  <span className="truncate font-medium">{ch.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} proboshidalal.com — {t.privacyGuarantee}</span>
          <span>Founded &amp; Directed by: Al-Muntakim Hossain Mahtab</span>
        </div>
      </div>
    </footer>
  );
}
