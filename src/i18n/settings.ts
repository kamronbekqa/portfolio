import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  uz: {
    translation: {
      nav: { home: 'Asosiy', projects: 'Loyihalar', contact: 'Aloqa' },
      hero: { title: 'Elite Raqamli Tajribalar Yaratuvchisi', subtitle: 'Biznesingizni keyingi bosqichga olib chiqamiz.' },
      cta: { explore: 'Loyiha Ko‘rish', contact: 'Bog‘lanish' }
    }
  },
  ru: {
    translation: {
      nav: { home: 'Главная', projects: 'Проекты', contact: 'Контакт' },
      hero: { title: 'Создатель Элитного Цифрового Опыта', subtitle: 'Мы выводим ваш бизнес на новый уровень.' },
      cta: { explore: 'Смотреть проекты', contact: 'Связаться' }
    }
  },
  en: {
    translation: {
      nav: { home: 'Home', projects: 'Projects', contact: 'Contact' },
      hero: { title: 'Architect of Elite Digital Experiences', subtitle: 'Taking your business to the next cinematic level.' },
      cta: { explore: 'View Projects', contact: 'Get in Touch' }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'uz',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;