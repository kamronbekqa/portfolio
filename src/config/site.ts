export const siteConfig = {
  name: 'Premium Portfolio',
  title: 'Portfolio | Premium Developer',
  description: 'Ultra-premium developer portfolio website showcasing elite design and engineering.',
  author: 'Your Name',
  email: 'hello@example.com',
  location: 'San Francisco, CA',
  
  // Social links
  social: {
    twitter: 'https://twitter.com',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },

  // Hero section
  hero: {
    headline: 'Crafting Digital Experiences That Matter',
    subheadline: 'Full-stack developer and design enthusiast creating premium web experiences.',
  },

  // Navigation items
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],

  // Colors
  colors: {
    primary: '#00ff88',
    primaryBlue: '#00d4ff',
    primaryPurple: '#a855f7',
    black: '#000000',
    graphite: '#1a1a1a',
    silver: '#e8e8e8',
  },

  // Animations
  animations: {
    duration: 0.6,
    stagger: 0.1,
  },
};

export type SiteConfig = typeof siteConfig;
