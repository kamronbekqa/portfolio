export const siteConfig = {
  name: 'Kamronbek Qayumov',
  shortName: 'BEKDEV',
  monogram: 'KQ',
  title: 'Kamronbek Qayumov — BEKDEV | Full-Stack Developer',
  description:
    'Winter edition multi-page developer portfolio of Kamronbek Qayumov (BEKDEV): full-stack web platforms, React & Next.js interfaces, and Python/Django & Node.js engineering.',
  url: 'https://portfoliobekdev.netlify.app',
  githubHandle: 'kamronbekqa',
  telegramHandle: '@BEK_PAPK',
  social: {
    github: 'https://github.com/kamronbekqa',
    telegram: 'https://t.me/BEK_PAPK',
    instagram: null as string | null, // Unlinked until verified username is provided
    portfolio: 'https://portfoliobekdev.netlify.app',
  },
  publicReposCount: '64',
  supportedLocales: ['uz', 'en', 'ru'] as const,
};

export type Locale = (typeof siteConfig.supportedLocales)[number];
export type SiteConfig = typeof siteConfig;
