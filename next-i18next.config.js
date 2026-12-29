const path = require('path');

module.exports = {
  i18n: {
    defaultLocale: 'uz',
    locales: ['uz', 'en', 'ru'],
    localeDetection: true,
  },
  ns: ['common', 'hero', 'about', 'skills', 'services', 'projects', 'experience', 'testimonials', 'technologies', 'process', 'faq', 'contact', 'footer'],
  defaultNS: 'common',
  localePath: path.resolve('./public/locales'),
  returnObjects: true,
};
