import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, ExternalLink, Mail, MessageCircle, Send, Share2 } from 'lucide-react';
import { SOCIAL_CHANNELS } from '../utils/social';
import { submitContactMessage } from '../utils/api';
import { TRANSLATIONS } from '../utils/i18n';
import type { Language } from '../types/portal';
import type { PortalRoute } from './HeaderNav';

interface ContactHelplineViewProps {
  lang: Language;
  onNavigate: (route: PortalRoute) => void;
}

export function ContactHelplineView({ lang, onNavigate }: ContactHelplineViewProps) {
  const t = TRANSLATIONS[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState('Gmail / Web Form');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      await submitContactMessage({ name, email, subject, message, channel });
      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message');
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <button
        type="button"
        onClick={() => onNavigate({ view: 'home' })}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#0B2D59] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.backToHome}</span>
      </button>

      <div className="border-b border-stone-200 pb-6">
        <h1 className="text-2xl font-bold text-stone-900 sm:text-3xl">{t.contactTitle}</h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-600">{t.contactSubtitle}</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* 10 Official Social & Helpline Links */}
        <section className="lg:col-span-6">
          <h2 className="mb-4 text-lg font-bold text-[#0B2D59]">{t.directChannelsTitle}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SOCIAL_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.href}
                target={ch.kind === 'email' ? undefined : '_blank'}
                rel={ch.kind === 'email' ? undefined : 'noopener noreferrer'}
                className="flex items-center justify-between rounded border border-stone-200 bg-white p-4 hover:border-[#0B2D59] hover:bg-[#F4F0E8] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#0B2D59] text-white">
                    {ch.kind === 'email' ? (
                      <Mail className="h-4 w-4" />
                    ) : ch.kind === 'messaging' ? (
                      <MessageCircle className="h-4 w-4" />
                    ) : ch.id === 'telegram' ? (
                      <Send className="h-4 w-4" />
                    ) : (
                      <Share2 className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-stone-900 truncate">{ch.name}</div>
                    <div className="text-xs text-stone-600 truncate">{ch.handle}</div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        {/* Direct Email Contact Form */}
        <section className="rounded border border-stone-200 bg-white p-6 lg:col-span-6">
          <h2 className="text-lg font-bold text-[#0B2D59]">{t.emailFormTitle}</h2>

          {sent && (
            <div className="mt-4 flex items-center gap-2 rounded border border-[#14532D]/30 bg-emerald-50 px-4 py-3 text-sm text-[#14532D]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{t.messageSentSuccess}</span>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded border border-[#B91C1C]/30 bg-red-50 px-4 py-3 text-sm text-[#991B1B]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1 block text-xs font-semibold text-stone-800">
                  {t.contactNameLabel} *
                </label>
                <input
                  id="contact-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1 block text-xs font-semibold text-stone-800">
                  Gmail / Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-subject" className="mb-1 block text-xs font-semibold text-stone-800">
                  {t.contactSubjectLabel}
                </label>
                <input
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-channel" className="mb-1 block text-xs font-semibold text-stone-800">
                  {t.contactChannelLabel}
                </label>
                <select
                  id="contact-channel"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
                >
                  <option value="Gmail / Web Form">Gmail / Email</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="IMO">IMO</option>
                  <option value="Telegram">Telegram</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1 block text-xs font-semibold text-stone-800">
                {t.contactMessageLabel} *
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#0B2D59] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="rounded bg-[#0B2D59] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163D70] disabled:opacity-60 cursor-pointer"
            >
              {t.sendMessage}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
