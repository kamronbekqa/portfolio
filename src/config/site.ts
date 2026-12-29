export const siteConfig = {
  name: 'Kamronbek Qayumov',
  shortName: 'Kamronbek',
  monogram: 'KQ',
  title: 'Kamronbek Qayumov — Full-Stack & Frontend Developer',
  description:
    'Developer portfolio of Kamronbek Qayumov showcasing full-stack web applications, modern React & Next.js interfaces, and Python/Django & Node.js engineering.',
  url: 'https://portfoliobekdev.netlify.app',
  githubHandle: 'kamronbekqa',
  social: {
    github: 'https://github.com/kamronbekqa',
    portfolio: 'https://portfoliobekdev.netlify.app',
  },
  // Verified public GitHub repo count as of repository audit
  publicReposCount: '64',
  supportedLocales: ['uz', 'en', 'ru'] as const,
};

export type SiteConfig = typeof siteConfig;
