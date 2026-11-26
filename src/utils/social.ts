export interface SocialChannel {
  id: string;
  name: string;
  handle: string;
  href: string;
  kind: 'social' | 'messaging' | 'email';
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'fb.com/proboshidalal',
    href: 'https://www.facebook.com/proboshidalal',
    kind: 'social',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@proboshidalal',
    href: 'https://www.instagram.com/proboshidalal',
    kind: 'social',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    handle: '@proboshidalal',
    href: 'https://x.com/proboshidalal',
    kind: 'social',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Probashi Dalal Watchdog',
    href: 'https://www.linkedin.com/company/proboshidalal',
    kind: 'social',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@proboshidalal',
    href: 'https://www.tiktok.com/@proboshidalal',
    kind: 'social',
  },
  {
    id: 'threads',
    name: 'Threads',
    handle: '@proboshidalal',
    href: 'https://www.threads.net/@proboshidalal',
    kind: 'social',
  },
  {
    id: 'imo',
    name: 'IMO Helpline',
    handle: 'IMO Direct Desk',
    href: 'https://imo.im/',
    kind: 'messaging',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Helpline',
    handle: '+880 1700-000000',
    href: 'https://wa.me/8801700000000',
    kind: 'messaging',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: 't.me/proboshidalal',
    href: 'https://t.me/proboshidalal',
    kind: 'messaging',
  },
  {
    id: 'gmail',
    name: 'Gmail / Email',
    handle: 'desk@proboshidalal.com',
    href: 'mailto:desk@proboshidalal.com',
    kind: 'email',
  },
];
