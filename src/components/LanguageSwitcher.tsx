'use client';
import { useTranslation } from 'react-i18next';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <div className="flex gap-2 p-1 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
      {['uz', 'ru', 'en'].map((lang) => (
        <button
          key={lang}
          onClick={() => i18n.changeLanguage(lang)}
          className={`px-3 py-1 rounded-full text-xs uppercase transition-all ${
            i18n.language === lang ? 'bg-white text-black' : 'text-white hover:text-silver'
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
};